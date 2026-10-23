<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Jasa;
use App\Models\Pembayaran;
use App\Models\PengajuanLayanan;
use App\Models\PengajuanProdukUnggulan;
use App\Models\Produk;
use App\Models\Ruangan;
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
}
