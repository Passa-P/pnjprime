<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $roles = DB::table('role')->pluck('id_role', 'nama_role');

        $users = [
            // Super Admin — UC-18: Mengelola User
            [
                'id_role'    => $roles['Super Admin'],
                'nama_user'  => 'Super Admin',
                'email'      => 'superadmin@pnjprime.com',
                'password'   => Hash::make('superadmin123'),
                'no_telp'    => '081111111111',
                'alamat'     => 'Politeknik Negeri Jakarta, Depok',
                'status'     => 'aktif',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            // Admin RTPU — UC-13,14,15,16,17,20
            [
                'id_role'    => $roles['Admin RTPU'],
                'nama_user'  => 'Admin RTPU',
                'email'      => 'adminrtpu@pnjprime.com',
                'password'   => Hash::make('adminrtpu123'),
                'no_telp'    => '082222222222',
                'alamat'     => 'Politeknik Negeri Jakarta, Depok',
                'status'     => 'aktif',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            // Admin P3M — UC-09,10,11,12
            [
                'id_role'    => $roles['Admin P3M'],
                'nama_user'  => 'Admin P3M',
                'email'      => 'adminp3m@pnjprime.com',
                'password'   => Hash::make('adminp3m123'),
                'no_telp'    => '083333333333',
                'alamat'     => 'Politeknik Negeri Jakarta, Depok',
                'status'     => 'aktif',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            // Pimpinan RTPU — UC-19
            [
                'id_role'    => $roles['Pimpinan RTPU'],
                'nama_user'  => 'Pimpinan RTPU',
                'email'      => 'pimpinanrtpu@pnjprime.com',
                'password'   => Hash::make('pimpinan123'),
                'no_telp'    => '084444444444',
                'alamat'     => 'Politeknik Negeri Jakarta, Depok',
                'status'     => 'aktif',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            // Direktur — UC-01: Login & Dashboard
            [
                'id_role'    => $roles['Direktur'],
                'nama_user'  => 'Direktur',
                'email'      => 'direktur@pnjprime.com',
                'password'   => Hash::make('direktur123'),
                'no_telp'    => '085555555555',
                'alamat'     => 'Politeknik Negeri Jakarta, Depok',
                'status'     => 'aktif',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            // Customer — UC-02~08 (contoh akun demo)
            [
                'id_role'    => $roles['Customer'],
                'nama_user'  => 'Customer Demo',
                'email'      => 'customer@demo.com',
                'password'   => Hash::make('customer123'),
                'no_telp'    => '086666666666',
                'alamat'     => 'Jakarta Selatan',
                'status'     => 'aktif',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ];

        DB::table('user')->insertOrIgnore($users);
    }
}
