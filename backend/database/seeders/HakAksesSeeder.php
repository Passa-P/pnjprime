<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class HakAksesSeeder extends Seeder
{
    public function run(): void
    {
        // Ambil id per role
        $roles = DB::table('role')->pluck('id_role', 'nama_role');

        $superAdmin     = $roles['Super Admin'];
        $adminRTPU      = $roles['Admin RTPU'];
        $adminP3M       = $roles['Admin P3M'];
        $adminPengelola = $roles['Admin Pengelola'] ?? null;
        $pimpinanRTPU   = $roles['Pimpinan RTPU'];
        $direktur       = $roles['Direktur'];
        $customer       = $roles['Customer'];

        // Ambil semua fitur
        $fiturs = DB::table('fitur')->pluck('id_fitur', 'kode_fitur');

        $hakAkses = [];

        /**
         * ─────────────────────────────────────────────────────
         * SUPER ADMIN — UC-18: Mengelola User
         * Akses penuh ke Manajemen Pengguna + Dashboard
         * ─────────────────────────────────────────────────────
         */
        $superAdminFiturs = [
            'DASHBOARD_VIEW' => [false, false, false],
            'USER_VIEW'      => [false, false, false],
            'USER_CREATE'    => [true,  false, false],
            'USER_EDIT'      => [false, true,  false],
            'USER_DELETE'    => [false, false, true],
        ];
        foreach ($superAdminFiturs as $kode => $hak) {
            if (isset($fiturs[$kode])) {
                $hakAkses[] = self::buildRow($superAdmin, $fiturs[$kode], $hak);
            }
        }

        /**
         * ─────────────────────────────────────────────────────
         * ADMIN RTPU — UC-13,14,15,16,17,20
         * Kelola Jasa, Ruangan, Produk + Verifikasi Layanan & Pembayaran
         * ─────────────────────────────────────────────────────
         */
        $adminRTPUFiturs = [
            'DASHBOARD_VIEW'  => [false, false, false],
            // Jasa
            'JASA_VIEW'       => [false, false, false],
            'JASA_CREATE'     => [true,  false, false],
            'JASA_EDIT'       => [false, true,  false],
            'JASA_DELETE'     => [false, false, true],
            // Ruangan
            'RUANGAN_VIEW'    => [false, false, false],
            'RUANGAN_CREATE'  => [true,  false, false],
            'RUANGAN_EDIT'    => [false, true,  false],
            'RUANGAN_DELETE'  => [false, false, true],
            // Produk
            'PRODUK_VIEW'     => [false, false, false],
            'PRODUK_CREATE'   => [true,  false, false],
            'PRODUK_EDIT'     => [false, true,  false],
            'PRODUK_DELETE'   => [false, false, true],
            // Pengajuan Layanan (verifikasi)
            'LAYANAN_VIEW'    => [false, false, false],
            'LAYANAN_VERIFY'  => [false, true,  false],
            // Pembayaran (kelola & verifikasi)
            'BAYAR_VIEW'      => [false, false, false],
            'BAYAR_VERIFY'    => [false, true,  false],
        ];
        foreach ($adminRTPUFiturs as $kode => $hak) {
            if (isset($fiturs[$kode])) {
                $hakAkses[] = self::buildRow($adminRTPU, $fiturs[$kode], $hak);
            }
        }

        /**
         * ─────────────────────────────────────────────────────
         * ADMIN P3M & ADMIN PENGELOLA (7 JURUSAN)
         * Kelola Produk, Ruangan, Jasa sendiri + Ajukan Produk Unggulan
         * ─────────────────────────────────────────────────────
         */
        $pengelolaFiturs = [
            'DASHBOARD_VIEW'   => [false, false, false],
            // Jasa
            'JASA_VIEW'        => [false, false, false],
            'JASA_CREATE'      => [true,  false, false],
            'JASA_EDIT'        => [false, true,  false],
            'JASA_DELETE'      => [false, false, true],
            // Ruangan
            'RUANGAN_VIEW'     => [false, false, false],
            'RUANGAN_CREATE'   => [true,  false, false],
            'RUANGAN_EDIT'     => [false, true,  false],
            'RUANGAN_DELETE'   => [false, false, true],
            // Produk
            'PRODUK_VIEW'      => [false, false, false],
            'PRODUK_CREATE'    => [true,  false, false],
            'PRODUK_EDIT'      => [false, true,  false],
            'PRODUK_DELETE'    => [false, false, true],
            // Produk Unggulan
            'PROD_UNG_VIEW'    => [false, false, false],
            'PROD_UNG_CREATE'  => [true,  false, false],
        ];

        // Terapkan ke Admin P3M
        foreach ($pengelolaFiturs as $kode => $hak) {
            if (isset($fiturs[$kode])) {
                $hakAkses[] = self::buildRow($adminP3M, $fiturs[$kode], $hak);
            }
        }

        // Terapkan izin identik ke Admin Pengelola (7 Jurusan)
        if ($adminPengelola) {
            foreach ($pengelolaFiturs as $kode => $hak) {
                if (isset($fiturs[$kode])) {
                    $hakAkses[] = self::buildRow($adminPengelola, $fiturs[$kode], $hak);
                }
            }
        }

        /**
         * ─────────────────────────────────────────────────────
         * PIMPINAN RTPU — UC-19
         * Verifikasi Produk Unggulan & Verifikasi Katalog Pengelola
         * ─────────────────────────────────────────────────────
         */
        $pimpinanFiturs = [
            'DASHBOARD_VIEW'    => [false, false, false],
            'JASA_VIEW'         => [false, false, false],
            'RUANGAN_VIEW'      => [false, false, false],
            'PRODUK_VIEW'       => [false, false, false],
            'PROD_UNG_VIEW'     => [false, false, false],
            'PROD_UNG_VERIFY'   => [false, true,  false],
        ];
        foreach ($pimpinanFiturs as $kode => $hak) {
            if (isset($fiturs[$kode])) {
                $hakAkses[] = self::buildRow($pimpinanRTPU, $fiturs[$kode], $hak);
            }
        }

        /**
         * ─────────────────────────────────────────────────────
         * DIREKTUR — UC-01 (Login saja, lihat Dashboard)
         * ─────────────────────────────────────────────────────
         */
        if (isset($fiturs['DASHBOARD_VIEW'])) {
            $hakAkses[] = self::buildRow($direktur, $fiturs['DASHBOARD_VIEW'], [false, false, false]);
        }

        /**
         * ─────────────────────────────────────────────────────
         * CUSTOMER — UC-02~08
         * Registrasi, Ajukan Layanan, Bayar, Lihat Status & Riwayat
         * ─────────────────────────────────────────────────────
         */
        $customerFiturs = [
            'DASHBOARD_VIEW'  => [false, false, false],
            // Lihat katalog layanan
            'PRODUK_VIEW'     => [false, false, false],
            'RUANGAN_VIEW'    => [false, false, false],
            'JASA_VIEW'       => [false, false, false],
            // Pengajuan layanan (buat & lihat milik sendiri)
            'LAYANAN_VIEW'    => [false, false, false],
            'LAYANAN_CREATE'  => [true,  false, false],
            // Pembayaran (buat & lihat milik sendiri)
            'BAYAR_VIEW'      => [false, false, false],
            'BAYAR_CREATE'    => [true,  false, false],
        ];
        foreach ($customerFiturs as $kode => $hak) {
            if (isset($fiturs[$kode])) {
                $hakAkses[] = self::buildRow($customer, $fiturs[$kode], $hak);
            }
        }

        DB::table('hak_akses')->insertOrIgnore($hakAkses);
    }

    private static function buildRow(int $idRole, int $idFitur, array $hak): array
    {
        return [
            'id_role'    => $idRole,
            'id_fitur'   => $idFitur,
            'hak_tambah' => $hak[0],
            'hak_ubah'   => $hak[1],
            'hak_hapus'  => $hak[2],
        ];
    }
}
