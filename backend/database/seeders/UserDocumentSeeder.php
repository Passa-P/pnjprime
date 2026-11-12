<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;

class UserDocumentSeeder extends Seeder
{
    public function run(): void
    {
        // Update user dengan id 6 (Customer Demo)
        $user = User::find(6);
        if ($user) {
            $user->update([
                'no_ktp'   => '3174012345670001',
                'foto_ktp' => 'dokumen/ktp-dummy.jpg', // 👈 Ubah ke foto_ktp
                'no_npwp'  => '09.123.456.7-012.000',
                'foto_npwp'=> 'dokumen/npwp-dummy.jpg', // 👈 Ubah ke foto_npwp
            ]);
        }
    }
}