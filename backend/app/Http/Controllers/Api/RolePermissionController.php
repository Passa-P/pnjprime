<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Fitur;
use App\Models\HakAkses;
use App\Models\Modul;
use App\Models\Role;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RolePermissionController extends Controller
{
    /**
     * Mengambil daftar role, modul & fitur, serta matriks hak akses saat ini.
     * GET /api/admin/roles-permissions
     */
    public function index()
    {
        try {
            $roleOrder = [
                'Super Admin'     => 1,
                'Admin RTPU'      => 2,
                'Admin P3M'       => 3,
                'Admin Pengelola' => 4,
                'Pimpinan RTPU'   => 5,
                'Direktur'        => 6,
                'Customer'        => 7,
            ];

            $roles = Role::withCount(['users', 'hakAkses'])
                ->get()
                ->unique('nama_role')
                ->sortBy(fn($r) => $roleOrder[$r->nama_role] ?? 99)
                ->values();

            $moduls = Modul::with(['fiturs' => function ($q) {
                $q->orderBy('id_fitur', 'asc');
            }])->get();

            // Format modul & fitur sesuai yang diharapkan oleh AccessConfigTable
            $formattedModules = $moduls->map(function ($modul) {
                return [
                    'id_modul' => $modul->id_modul,
                    'category' => strtoupper($modul->nama_modul),
                    'features' => $modul->fiturs->map(function ($f) {
                        return [
                            'id'    => (string)$f->id_fitur,
                            'id_fitur' => $f->id_fitur,
                            'name'  => $f->nama_fitur,
                            'kode'  => $f->kode_fitur,
                            'badge' => str_contains($f->nama_fitur, 'Sendiri') ? 'Data Sendiri' : null,
                        ];
                    })->values(),
                ];
            });

            // Ambil semua entri hak akses saat ini dikelompokkan berdasarkan id_role
            $hakAksesList = HakAkses::all();
            $permissionsMatrix = [];

            // Inisialisasi setiap role dengan array kosong
            foreach ($roles as $r) {
                $permissionsMatrix[(string)$r->id_role] = [];
            }

            foreach ($hakAksesList as $ha) {
                $roleKey = (string)$ha->id_role;
                if (!isset($permissionsMatrix[$roleKey])) {
                    $permissionsMatrix[$roleKey] = [];
                }
                $permissionsMatrix[$roleKey][] = (string)$ha->id_fitur;
            }

            // Default deskripsi role
            $roleDescriptions = [
                'Super Admin'     => 'Akses penuh ke seluruh sistem dan konfigurasi.',
                'Admin RTPU'      => 'Pengelolaan operasional harian unit RTPU.',
                'Admin P3M'       => 'Pengelolaan pengajuan katalog dan verifikasi produk unggulan.',
                'Admin Pengelola' => 'Pengelolaan produk, ruangan, dan jasa tingkat jurusan.',
                'Pimpinan RTPU'   => 'Persetujuan layanan dan monitoring aktivitas unit.',
                'Direktur'        => 'Melihat laporan strategis dan verifikasi tingkat tinggi.',
                'Customer'        => 'Pengguna umum untuk pendaftaran dan pemesanan layanan.',
            ];

            $formattedRoles = $roles->map(function ($r) use ($roleDescriptions, $permissionsMatrix) {
                $permCount = count($permissionsMatrix[(string)$r->id_role] ?? []);
                $isSuperAdmin = strtolower($r->nama_role) === 'super admin';

                return [
                    'id'              => (string)$r->id_role,
                    'id_role'         => $r->id_role,
                    'roleCode'        => sprintf('ROLE-%03d', $r->id_role),
                    'roleName'        => $r->nama_role,
                    'nama_role'       => $r->nama_role,
                    'description'     => $r->deskripsi ?: ($roleDescriptions[$r->nama_role] ?? 'Level akses pengguna sistem.'),
                    'userCount'       => $r->users_count,
                    'permissionCount' => $isSuperAdmin ? 'Full Access' : $permCount,
                    'status'          => 'active',
                    'updatedAt'       => $r->updated_at ? $r->updated_at->translatedFormat('d M Y') : '-',
                ];
            });

            return response()->json([
                'success' => true,
                'message' => 'Data role dan konfigurasi hak akses berhasil dimuat.',
                'data'    => [
                    'roles'       => $formattedRoles,
                    'modules'     => $formattedModules,
                    'permissions' => $permissionsMatrix,
                ],
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal memuat konfigurasi hak akses.',
                'error'   => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Menyimpan matriks konfigurasi hak akses seluruh role.
     * POST /api/admin/roles/permissions-matrix
     */
    public function updatePermissionsMatrix(Request $request)
    {
        $validated = $request->validate([
            'permissions' => 'required|array',
        ]);

        try {
            DB::beginTransaction();

            $allFiturs = Fitur::all()->keyBy('id_fitur');

            foreach ($validated['permissions'] as $roleId => $featureIds) {
                // Pastikan role valid
                $role = Role::find($roleId);
                if (!$role) continue;

                // Hapus semua hak akses lama untuk role ini
                HakAkses::where('id_role', $roleId)->delete();

                if (!is_array($featureIds) || empty($featureIds)) {
                    continue;
                }

                $records = [];
                $now = now();

                foreach ($featureIds as $fiturId) {
                    $fitur = $allFiturs->get($fiturId);
                    if (!$fitur) continue;

                    $kode = strtoupper($fitur->kode_fitur);
                    $tambah = str_ends_with($kode, '_CREATE');
                    $ubah   = str_ends_with($kode, '_EDIT') || str_ends_with($kode, '_VERIFY');
                    $hapus  = str_ends_with($kode, '_DELETE');

                    $records[] = [
                        'id_role'    => (int)$roleId,
                        'id_fitur'   => (int)$fiturId,
                        'hak_tambah' => $tambah,
                        'hak_ubah'   => $ubah,
                        'hak_hapus'  => $hapus,
                        'created_at' => $now,
                        'updated_at' => $now,
                    ];
                }

                if (!empty($records)) {
                    DB::table('hak_akses')->insert($records);
                }
            }

            DB::commit();

            ActivityLog::record(
                auth()->id(),
                'Konfigurasi Hak Akses',
                'Matriks hak akses role berhasil diperbarui',
                null,
                'green'
            );

            return response()->json([
                'success' => true,
                'message' => 'Konfigurasi hak akses berhasil disimpan dan segera berlaku.',
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Gagal menyimpan konfigurasi hak akses.',
                'error'   => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Menambah Role Baru.
     * POST /api/admin/roles
     */
    public function storeRole(Request $request)
    {
        $validated = $request->validate([
            'nama_role'      => 'required|string|max:100|unique:role,nama_role',
            'deskripsi'      => 'nullable|string|max:500',
            'source_role_id' => 'nullable|exists:role,id_role',
        ]);

        try {
            DB::beginTransaction();

            $role = Role::create([
                'nama_role' => $validated['nama_role'],
                'deskripsi' => $validated['deskripsi'] ?? null,
            ]);

            // Jika ada referensi role sumber, salin hak aksesnya
            if (!empty($validated['source_role_id'])) {
                $sourceHakAkses = HakAkses::where('id_role', $validated['source_role_id'])->get();
                $now = now();

                $newHakAkses = $sourceHakAkses->map(function ($ha) use ($role, $now) {
                    return [
                        'id_role'    => $role->id_role,
                        'id_fitur'   => $ha->id_fitur,
                        'hak_tambah' => $ha->hak_tambah,
                        'hak_ubah'   => $ha->hak_ubah,
                        'hak_hapus'  => $ha->hak_hapus,
                        'created_at' => $now,
                        'updated_at' => $now,
                    ];
                })->toArray();

                if (!empty($newHakAkses)) {
                    DB::table('hak_akses')->insert($newHakAkses);
                }
            }

            DB::commit();

            ActivityLog::record(
                auth()->id(),
                'Konfigurasi Hak Akses',
                'Matriks hak akses role berhasil diperbarui',
                null,
                'green'
            );

            return response()->json([
                'success' => true,
                'message' => "Role '{$role->nama_role}' berhasil dibuat.",
                'data'    => $role,
            ], 201);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Gagal membuat role baru.',
                'error'   => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Memperbarui Nama Role.
     * PUT /api/admin/roles/{id}
     */
    public function updateRole(Request $request, $id)
    {
        $role = Role::find($id);

        if (!$role) {
            return response()->json([
                'success' => false,
                'message' => 'Role tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'nama_role' => "required|string|max:100|unique:role,nama_role,{$id},id_role",
            'deskripsi' => 'nullable|string|max:500',
        ]);

        $role->nama_role = $validated['nama_role'];
        if (array_key_exists('deskripsi', $validated)) {
            $role->deskripsi = $validated['deskripsi'];
        }
        $role->save();

        return response()->json([
            'success' => true,
            'message' => 'Role berhasil diperbarui.',
            'data'    => $role,
        ]);
    }

    /**
     * Menghapus Role.
     * DELETE /api/admin/roles/{id}
     */
    public function destroyRole($id)
    {
        $role = Role::find($id);

        if (!$role) {
            return response()->json([
                'success' => false,
                'message' => 'Role tidak ditemukan.',
            ], 404);
        }

        // Mencegah menghapus role Super Admin
        if (strtolower($role->nama_role) === 'super admin') {
            return response()->json([
                'success' => false,
                'message' => 'Role Super Admin tidak dapat dihapus.',
            ], 422);
        }

        // Mencegah menghapus jika masih ada pengguna dengan role ini
        if ($role->users()->count() > 0) {
            return response()->json([
                'success' => false,
                'message' => "Tidak dapat menghapus role ini karena masih memiliki {$role->users()->count()} pengguna aktif.",
            ], 422);
        }

        $role->delete();

        return response()->json([
            'success' => true,
            'message' => 'Role berhasil dihapus.',
        ]);
    }
}

