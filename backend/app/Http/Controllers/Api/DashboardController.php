<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Jasa;
use App\Models\Pembayaran;
use App\Models\PengajuanLayanan;
use App\Models\PengajuanProdukUnggulan;
use App\Models\Produk;
use App\Models\Ruangan;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    /**
     * UC-20: Mengambil Ringkasan Statistik Eksekutif (Direktur, Pimpinan RTPU, Admin RTPU, Super Admin)
     */
    public function summary()
    {
        // Total akumulasi pendapatan dari pembayaran yang sudah terverifikasi/lunas
        $totalPendapatan = (float) Pembayaran::where(function ($q) {
            $q->where('status_verifikasi', 'lunas')
              ->orWhere('status_verifikasi', 'Disetujui')
              ->orWhere('status_verifikasi', 'diverifikasi');
        })->sum('jumlah_bayar');

        // Total transaksi permohonan layanan
        $totalPengajuan = PengajuanLayanan::count();
        $pengajuanMenunggu = PengajuanLayanan::where(function ($q) {
            $q->whereNull('status_pengajuan')
              ->orWhere('status_pengajuan', 'menunggu_verifikasi')
              ->orWhere('status_pengajuan', 'Menunggu Verifikasi');
        })->count();

        // Total transaksi yang disetujui
        $pengajuanDisetujui = PengajuanLayanan::where(function ($q) {
            $q->where('status_pengajuan', 'disetujui')
              ->orWhere('status_pengajuan', 'Disetujui');
        })->count();

        // Master Katalog
        $totalProduk  = Produk::count();
        $totalRuangan = Ruangan::count();
        $totalJasa    = Jasa::count();

        // Riset & Inovasi P3M
        $totalRiset = PengajuanProdukUnggulan::count();
        $risetDisetujui = PengajuanProdukUnggulan::where('status_verifikasi', 'Disetujui')->count();

        // Customer & Pengguna
        $totalCustomer = User::whereHas('role', function ($q) {
            $q->where('nama_role', 'Customer');
        })->count();

        return response()->json([
            'success' => true,
            'message' => 'Ringkasan statistik dashboard berhasil diambil.',
            'data'    => [
                'keuangan' => [
                    'total_pendapatan'     => $totalPendapatan,
                    'total_pendapatan_fmt' => 'Rp ' . number_format($totalPendapatan, 0, ',', '.'),
                ],
                'pengajuan_layanan' => [
                    'total'                => $totalPengajuan,
                    'menunggu_verifikasi'  => $pengajuanMenunggu,
                    'disetujui'            => $pengajuanDisetujui,
                ],
                'katalog' => [
                    'total_produk'         => $totalProduk,
                    'total_ruangan'        => $totalRuangan,
                    'total_jasa'           => $totalJasa,
                ],
                'produk_unggulan_p3m' => [
                    'total'                => $totalRiset,
                    'disetujui'            => $risetDisetujui,
                ],
                'customer' => [
                    'total_terdaftar'      => $totalCustomer,
                ],
            ],
        ]);
    }

    /**
     * UC-20: Mengambil Laporan Statistik Berkala & Tren Pendapatan
     */
    public function laporanLayanan(Request $request)
    {
        $tahun = (int) $request->query('tahun', date('Y'));

        // Rekap tren pendapatan per bulan dalam tahun yang dipilih
        $trenBulanan = [];
        for ($bulan = 1; $bulan <= 12; $bulan++) {
            $namaBulan = date('F', mktime(0, 0, 0, $bulan, 10));

            $pendapatanBulan = (float) Pembayaran::whereYear('tanggal_bayar', $tahun)
                ->whereMonth('tanggal_bayar', $bulan)
                ->where(function ($q) {
                    $q->where('status_verifikasi', 'lunas')
                      ->orWhere('status_verifikasi', 'Disetujui')
                      ->orWhere('status_verifikasi', 'diverifikasi');
                })
                ->sum('jumlah_bayar');

            $jumlahTransaksi = PengajuanLayanan::whereYear('tanggal_pengajuan', $tahun)
                ->whereMonth('tanggal_pengajuan', $bulan)
                ->count();

            $trenBulanan[] = [
                'bulan_angka' => $bulan,
                'nama_bulan'  => $namaBulan,
                'pendapatan'  => $pendapatanBulan,
                'transaksi'   => $jumlahTransaksi,
            ];
        }

        // Breakdown jenis pengajuan layanan
        $breakdownJenis = PengajuanLayanan::select('jenis_pengajuan', DB::raw('count(*) as total'))
            ->groupBy('jenis_pengajuan')
            ->get();

        // Breakdown status pengajuan
        $breakdownStatus = PengajuanLayanan::select('status_pengajuan', DB::raw('count(*) as total'))
            ->groupBy('status_pengajuan')
            ->get();

        return response()->json([
            'success' => true,
            'message' => "Laporan layanan tahun {$tahun} berhasil diambil.",
            'data'    => [
                'tahun'            => $tahun,
                'tren_bulanan'     => $trenBulanan,
                'breakdown_jenis'  => $breakdownJenis,
                'breakdown_status' => $breakdownStatus,
            ],
        ]);
    }

    /**
     * Mengambil Aktivitas Transaksi dan Permohonan Terbaru
     */
    public function recentActivities()
    {
        $pengajuanTerbaru = PengajuanLayanan::with('user:id_user,nama_user,email')
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        $risetTerbaru = PengajuanProdukUnggulan::with('user:id_user,nama_user,email')
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        return response()->json([
            'success' => true,
            'data'    => [
                'pengajuan_layanan_terbaru' => $pengajuanTerbaru,
                'riset_unggulan_terbaru'    => $risetTerbaru,
            ],
        ]);
    }

    /**
     * Mengambil Ringkasan Lengkap Dashboard Khusus Super Admin
     * GET /api/admin/dashboard
     */
    public function superAdminDashboard()
    {
        try {
            $totalUsers = User::count();
            $activeUsers = User::whereIn('status', ['aktif', 'active'])->count();
            $inactiveUsers = User::whereIn('status', ['nonaktif', 'inactive'])->count();
            $newUsersMonth = User::whereMonth('created_at', now()->month)
                ->whereYear('created_at', now()->year)
                ->count();
            $totalRoles = Role::count();

            // Role distribution chart
            $roleColors = [
                'Customer'        => '#0F9D96',
                'Admin Pengelola' => '#0284C7',
                'Admin RTPU'      => '#3FC7C1',
                'Admin P3M'       => '#F4D44D',
                'Pimpinan RTPU'   => '#F9A825',
                'Super Admin'     => '#546E7A',
                'Direktur'        => '#7E57C2',
            ];

            $rolesWithCounts = Role::withCount('users')->get();
            $roleDistribution = [];
            foreach ($rolesWithCounts as $r) {
                if ($r->users_count > 0 || $totalUsers === 0) {
                    $percentage = $totalUsers > 0 ? round(($r->users_count / $totalUsers) * 100) : 0;
                    $roleDistribution[] = [
                        'label'      => $r->nama_role,
                        'count'      => $r->users_count,
                        'percentage' => $percentage,
                        'color'      => $roleColors[$r->nama_role] ?? '#A855F7',
                    ];
                }
            }

            // Pastikan total percentage adalah 100% jika ada data
            if (!empty($roleDistribution) && $totalUsers > 0) {
                $sumPerc = array_sum(array_column($roleDistribution, 'percentage'));
                if ($sumPerc !== 100 && count($roleDistribution) > 0) {
                    $diff = 100 - $sumPerc;
                    $roleDistribution[0]['percentage'] += $diff;
                }
            }

            // Pengguna Terbaru (Recent Users)
            $recentUsers = User::with('role:id_role,nama_role')
                ->orderBy('created_at', 'desc')
                ->limit(5)
                ->get()
                ->map(function ($u) {
                    $status = in_array(strtolower($u->status ?? ''), ['aktif', 'active']) ? 'active' : 'inactive';
                    return [
                        'id'         => sprintf('PNJ-%04d', $u->id_user),
                        'raw_id'     => $u->id_user,
                        'name'       => $u->nama_user,
                        'email'      => $u->email,
                        'role'       => $u->role->nama_role ?? 'Pengguna',
                        'status'     => $status,
                        'date'       => $u->created_at ? $u->created_at->format('d M Y') : '-',
                        'created_at' => $u->created_at,
                    ];
                });

            // Aktivitas Terbaru (Recent Activities)
            $recentActivities = [];
            if (ActivityLog::count() > 0) {
                $recentActivities = ActivityLog::orderBy('created_at', 'desc')
                    ->limit(5)
                    ->get()
                    ->map(function ($log) {
                        $iconMap = [
                            'green' => ['icon' => 'CheckCircle', 'bg' => '#ECFDF5', 'color' => '#059669'],
                            'red'   => ['icon' => 'Clock', 'bg' => '#FEF2F2', 'color' => '#EF4444'],
                            'blue'  => ['icon' => 'UserPlus', 'bg' => '#EFF6FF', 'color' => '#2563EB'],
                        ];
                        $style = $iconMap[$log->status_type] ?? $iconMap['blue'];

                        return [
                            'id'          => 'log-' . $log->id,
                            'title'       => $log->action,
                            'description' => $log->target ? "{$log->user_name}: {$log->target}" : "Oleh {$log->user_name}",
                            'time'        => $log->created_at ? $log->created_at->diffForHumans() : 'Baru saja',
                            'timestamp'   => $log->created_at ? $log->created_at->timestamp : 0,
                            'icon'        => $style['icon'],
                            'iconBg'      => $style['bg'],
                            'iconColor'   => $style['color'],
                        ];
                    })
                    ->values()
                    ->all();
            } else {
                $activities = [];

                // 1. Aktivitas pendaftaran user terbaru
                $latestUsers = User::with('role')->latest()->limit(5)->get();
                foreach ($latestUsers as $u) {
                    $roleName = $u->role->nama_role ?? 'Pengguna';
                    $activities[] = [
                        'id'          => 'user-' . $u->id_user,
                        'title'       => 'Pengguna Baru Terdaftar',
                        'description' => "'{$u->nama_user}' terdaftar dengan role {$roleName}.",
                        'time'        => $u->created_at ? $u->created_at->diffForHumans() : 'Baru saja',
                        'timestamp'   => $u->created_at ? $u->created_at->timestamp : 0,
                        'icon'        => 'UserPlus',
                        'iconBg'      => '#EFF6FF',
                        'iconColor'   => '#2563EB',
                    ];
                }

                // 2. Aktivitas pengajuan layanan terbaru
                $latestPengajuan = PengajuanLayanan::with('user')->latest()->limit(5)->get();
                foreach ($latestPengajuan as $p) {
                    $userName = $p->user->nama_user ?? 'Customer';
                    $statusText = $p->status_pengajuan ?: 'menunggu verifikasi';
                    $activities[] = [
                        'id'          => 'pengajuan-' . $p->id_pengajuan,
                        'title'       => 'Pengajuan Layanan Baru',
                        'description' => "'{$userName}' mengajukan permohonan layanan ({$statusText}).",
                        'time'        => $p->created_at ? $p->created_at->diffForHumans() : 'Baru saja',
                        'timestamp'   => $p->created_at ? $p->created_at->timestamp : 0,
                        'icon'        => 'Package',
                        'iconBg'      => '#F0FDF4',
                        'iconColor'   => '#16A34A',
                    ];
                }

                usort($activities, fn($a, $b) => $b['timestamp'] <=> $a['timestamp']);
                $recentActivities = array_slice($activities, 0, 5);
            }

            return response()->json([
                'success' => true,
                'data'    => [
                    'stats' => [
                        'total_users'     => $totalUsers,
                        'new_users_month' => $newUsersMonth,
                        'active_users'    => $activeUsers,
                        'inactive_users'  => $inactiveUsers,
                        'total_roles'     => $totalRoles,
                    ],
                    'role_distribution' => $roleDistribution,
                    'recent_users'      => $recentUsers,
                    'recent_activities' => $recentActivities,
                ],
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal memuat dashboard Super Admin: ' . $e->getMessage(),
            ], 500);
        }
    }
}
