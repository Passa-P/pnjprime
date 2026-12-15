<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\JenisJasa;
use App\Models\MasterData;
use App\Models\Pajak;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class MasterDataController extends Controller
{
    /**
     * Group titles mapping
     */
    protected array $groupTitles = [
        'jurusan-unit'        => 'Jurusan/Unit',
        'pajak'               => 'Pajak',
        'biaya-tambahan'      => 'Biaya Tambahan',
        'jenis-produk'        => 'Jenis Produk',
        'status-produk'       => 'Status Produk',
        'gedung-lokasi'       => 'Gedung/Lokasi',
        'jenis-tipe-ruangan'  => 'Jenis/Tipe Ruangan',
        'durasi-sewa'         => 'Durasi Sewa',
        'format-penataan'     => 'Format Penataan',
        'jenis-jasa'          => 'Jenis Jasa',
    ];

    /**
     * Categories definition
     */
    protected array $categories = [
        'umum'    => ['label' => 'Umum', 'groups' => ['jurusan-unit', 'pajak', 'biaya-tambahan']],
        'produk'  => ['label' => 'Produk', 'groups' => ['jenis-produk', 'status-produk']],
        'ruangan' => ['label' => 'Ruangan', 'groups' => ['gedung-lokasi', 'jenis-tipe-ruangan', 'durasi-sewa', 'format-penataan']],
        'jasa'    => ['label' => 'Jasa', 'groups' => ['jenis-jasa']],
    ];

    /**
     * GET /api/admin/master-data
     */
    public function index(Request $request)
    {
        try {
            $allData = MasterData::orderBy('sort_order', 'asc')
                ->orderBy('id', 'asc')
                ->get();

            $grouped = [];
            $categoriesResponse = [];

            foreach ($this->categories as $catKey => $catInfo) {
                $grouped[$catKey] = [];
                $categoryTotal = 0;

                foreach ($catInfo['groups'] as $groupId) {
                    $items = $allData->where('category', $catKey)
                        ->where('group_id', $groupId)
                        ->values()
                        ->map(function ($item) {
                            return [
                                'id'         => (string)$item->id,
                                'raw_id'     => $item->id,
                                'name'       => $item->name,
                                'status'     => $item->status,
                                'persentase' => $item->persentase,
                                'nilai'       => $item->nilai,          
                                'jenis_nilai' => $item->jenis_nilai,
                                'category'   => $item->category,
                                'group_id'   => $item->group_id,
                                'sort_order' => $item->sort_order,
                            ];
                        });

                    $categoryTotal += $items->count();

                    $grouped[$catKey][] = [
                        'id'    => $groupId,
                        'title' => $this->groupTitles[$groupId] ?? ucwords(str_replace('-', ' ', $groupId)),
                        'items' => $items,
                    ];
                }

                $categoriesResponse[] = [
                    'key'        => $catKey,
                    'label'      => $catInfo['label'],
                    'badgeCount' => $categoryTotal,
                ];
            }

            return response()->json([
                'success' => true,
                'data' => [
                    'categories' => $categoriesResponse,
                    'groups'     => $grouped,
                ],
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal mengambil data master: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * POST /api/admin/master-data
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'category' => 'required|string|in:umum,produk,ruangan,jasa',
            'group_id' => 'required|string|max:50',
            'name'     => 'required|string|max:255',
            'status'   => 'nullable|string|in:active,inactive',
            'persentase' => 'nullable|numeric|min:0|max:100|required_if:group_id,pajak',
            'jenis_nilai' => 'nullable|string|in:nominal,persen|required_if:group_id,biaya-tambahan',   
            'nilai'       => 'nullable|numeric|min:0|required_if:group_id,biaya-tambahan', 
        ], [
            'name.required' => 'Nama data wajib diisi.',
            'persentase.required_if' => 'Persentase pajak wajib diisi.',
            'persentase.max' => 'Persentase maksimal 100.',
            'category.in'   => 'Kategori tidak valid.',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => $validator->errors()->first(),
                'errors'  => $validator->errors(),
            ], 422);
        }

        try {
            DB::beginTransaction();

            $maxOrder = MasterData::where('category', $request->category)
                ->where('group_id', $request->group_id)
                ->max('sort_order') ?? 0;

            $item = MasterData::create([
                'category'   => $request->category,
                'group_id'   => $request->group_id,
                'name'       => trim($request->name),
                'status'     => $request->status ?? 'active',
                'persentase' => $request->group_id === 'pajak' ? $request->persentase : null,
                'jenis_nilai' => $request->group_id === 'biaya-tambahan' ? $request->jenis_nilai : null,  
                'nilai'       => $request->group_id === 'biaya-tambahan' ? $request->nilai : null, 
                'sort_order' => $maxOrder + 1,
            ]);

            // Sinkronisasi tabel relasi jika group_id adalah pajak atau jenis-jasa
            $this->syncExternalTable($item, 'create');

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Data master berhasil ditambahkan.',
                'data'    => [
                    'id'         => (string)$item->id,
                    'raw_id'     => $item->id,
                    'name'       => $item->name,
                    'status'     => $item->status,
                    'persentase' => $item->persentase,
                    'nilai'       => $item->nilai,
                    'jenis_nilai' => $item->jenis_nilai,
                    'category'   => $item->category,
                    'group_id'   => $item->group_id,
                    'sort_order' => $item->sort_order,
                ],
            ], 201);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Gagal menambahkan data master: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * PUT /api/admin/master-data/{id}
     */
    public function update(Request $request, $id)
    {
        $item = MasterData::find($id);
        if (!$item) {
            return response()->json([
                'success' => false,
                'message' => 'Data master tidak ditemukan.',
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'name'       => 'required|string|max:255',
            'status'     => 'nullable|string|in:active,inactive',
            'persentase' => $item->group_id === 'pajak'
                ? 'required|numeric|min:0|max:100'
                : 'nullable',
            'jenis_nilai' => $item->group_id === 'biaya-tambahan' ? 'required|in:nominal,persen' : 'nullable',
            'nilai'       => $item->group_id === 'biaya-tambahan' ? 'required|numeric|min:0' : 'nullable',  
        ], [
            'name.required'       => 'Nama data wajib diisi.',
            'persentase.required' => 'Persentase pajak wajib diisi.',
            'persentase.max'      => 'Persentase maksimal 100.',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => $validator->errors()->first(),
                'errors'  => $validator->errors(),
            ], 422);
        }

        try {
            DB::beginTransaction();

            $oldName = $item->name;
            $item->name = trim($request->name);
            if ($request->has('status')) {
                $item->status = $request->status;
            }
            if ($item->group_id === 'pajak') {
                $item->persentase = $request->persentase;
            }
            if ($item->group_id === 'biaya-tambahan') {
                $item->jenis_nilai = $request->jenis_nilai;
                $item->nilai = $request->nilai;
            }
            $item->save();

            // Sinkronisasi update
            $this->syncExternalTable($item, 'update', $oldName);

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Data master berhasil diperbarui.',
                'data'    => [
                    'id'         => (string)$item->id,
                    'raw_id'     => $item->id,
                    'name'       => $item->name,
                    'status'     => $item->status,
                    'persentase' => $item->persentase,
                    'nilai'       => $item->nilai,
                    'jenis_nilai' => $item->jenis_nilai,
                    'category'   => $item->category,
                    'group_id'   => $item->group_id,
                    'sort_order' => $item->sort_order,
                ],
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Gagal memperbarui data master: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * PATCH /api/admin/master-data/{id}/toggle-status
     */
    public function toggleStatus($id)
    {
        $item = MasterData::find($id);
        if (!$item) {
            return response()->json([
                'success' => false,
                'message' => 'Data master tidak ditemukan.',
            ], 404);
        }

        try {
            $item->status = $item->status === 'active' ? 'inactive' : 'active';
            $item->save();

            $this->syncExternalTable($item, 'toggle');

            return response()->json([
                'success' => true,
                'message' => "Status data master berhasil diubah menjadi {$item->status}.",
                'data'    => [
                    'id'     => (string)$item->id,
                    'status' => $item->status,
                ],
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal mengubah status: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * DELETE /api/admin/master-data/{id}
     */
    public function destroy($id)
    {
        $item = MasterData::find($id);
        if (!$item) {
            return response()->json([
                'success' => false,
                'message' => 'Data master tidak ditemukan.',
            ], 404);
        }

        try {
            DB::beginTransaction();

            $this->syncExternalTable($item, 'delete');
            $item->delete();

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Data master berhasil dihapus.',
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Gagal menghapus data master: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Helper sinkronisasi ke tabel relasi spesifik
     */
    protected function syncExternalTable(MasterData $item, string $action, ?string $oldName = null): void
    {
        if ($item->group_id === 'pajak') {
            if ($action === 'create') {
                $persentase = (float) ($item->persentase ?? 0);

                Pajak::firstOrCreate(
                    ['nama_pajak' => $item->name],
                    [
                        'persentase_pajak' => $persentase,
                        'status_aktif'     => $item->status === 'active' ? 'Aktif' : 'Nonaktif',
                        'tanggal_berlaku'  => now(),
                    ]
                );
            } elseif ($action === 'update') {
                $pajak = Pajak::where('nama_pajak', $oldName ?: $item->name)->first();
                if ($pajak) {
                    $persentase = $item->persentase !== null
                        ? (float) $item->persentase
                        : $pajak->persentase_pajak;

                    $pajak->update([
                        'nama_pajak'       => $item->name,
                        'persentase_pajak' => $persentase,
                        'status_aktif'     => $item->status === 'active' ? 'Aktif' : 'Nonaktif',
                    ]);
                }
            } elseif ($action === 'toggle') {
                $pajak = Pajak::where('nama_pajak', $item->name)->first();
                if ($pajak) {
                    $pajak->update([
                        'status_aktif' => $item->status === 'active' ? 'Aktif' : 'Nonaktif',
                    ]);
                }
            } elseif ($action === 'delete') {
                Pajak::where('nama_pajak', $item->name)->delete();
            }
        } elseif ($item->group_id === 'jenis-jasa') {
            if ($action === 'create') {
                JenisJasa::firstOrCreate(['nama_jenis_jasa' => $item->name]);
            } elseif ($action === 'update') {
                $jenis = JenisJasa::where('nama_jenis_jasa', $oldName ?: $item->name)->first();
                if ($jenis) {
                    $jenis->update(['nama_jenis_jasa' => $item->name]);
                }
            } elseif ($action === 'delete') {
                JenisJasa::where('nama_jenis_jasa', $item->name)->delete();
            }
        }
    }
}

