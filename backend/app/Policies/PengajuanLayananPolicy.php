<?php

namespace App\Policies;

use App\Models\PengajuanLayanan;
use App\Models\User;

class PengajuanLayananPolicy
{
    /**
     * Pemilik pengajuan, Admin RTPU, dan Super Admin boleh melihat pengajuan beserta tagihannya.
     */
    public function view(User $user, PengajuanLayanan $pengajuan): bool
    {
        return $this->pemilik($user, $pengajuan)
            || $user->hasRole(['Admin RTPU', 'Super Admin']);
    }

    /**
     * Hanya pemilik pengajuan yang boleh mengirim konfirmasi pembayaran.
     */
    public function bayar(User $user, PengajuanLayanan $pengajuan): bool
    {
        return $this->pemilik($user, $pengajuan);
    }

    private function pemilik(User $user, PengajuanLayanan $pengajuan): bool
    {
        return (int) $user->id_user === (int) $pengajuan->id_user;
    }
}
