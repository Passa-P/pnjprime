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
                'jurusan'    => null,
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
                'jurusan'    => null,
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
                'jurusan'    => null,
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
                'jurusan'    => null,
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
                'jurusan'    => null,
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
                'jurusan'    => null,
                'nama_user'  => 'Customer Demo',
                'email'      => 'customer@demo.com',
                'password'   => Hash::make('customer123'),
                'no_telp'    => '086666666666',
                'alamat'     => 'Jakarta Selatan',
                'status'     => 'aktif',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            // 7 Admin Pengelola Jurusan (Fungsi serupa Admin P3M)
            [
                'id_role'    => $roles['Admin Pengelola'] ?? null,
                'jurusan'    => 'Teknik Mesin',
                'nama_user'  => 'Admin Pengelola Teknik Mesin',
                'email'      => 'admin.mesin@pnjprime.com',
                'password'   => Hash::make('pengelola123'),
                'no_telp'    => '087111111111',
                'alamat'     => 'Jurusan Teknik Mesin PNJ',
                'status'     => 'aktif',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'id_role'    => $roles['Admin Pengelola'] ?? null,
                'jurusan'    => 'Teknik Elektro',
                'nama_user'  => 'Admin Pengelola Teknik Elektro',
                'email'      => 'admin.elektro@pnjprime.com',
                'password'   => Hash::make('pengelola123'),
                'no_telp'    => '087222222222',
                'alamat'     => 'Jurusan Teknik Elektro PNJ',
                'status'     => 'aktif',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'id_role'    => $roles['Admin Pengelola'] ?? null,
                'jurusan'    => 'Teknik Sipil',
                'nama_user'  => 'Admin Pengelola Teknik Sipil',
                'email'      => 'admin.sipil@pnjprime.com',
                'password'   => Hash::make('pengelola123'),
                'no_telp'    => '087333333333',
                'alamat'     => 'Jurusan Teknik Sipil PNJ',
                'status'     => 'aktif',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'id_role'    => $roles['Admin Pengelola'] ?? null,
                'jurusan'    => 'Teknik Informatika dan Komputer',
                'nama_user'  => 'Admin Pengelola TIK',
                'email'      => 'admin.tik@pnjprime.com',
                'password'   => Hash::make('pengelola123'),
                'no_telp'    => '087444444444',
                'alamat'     => 'Jurusan TIK PNJ',
                'status'     => 'aktif',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'id_role'    => $roles['Admin Pengelola'] ?? null,
                'jurusan'    => 'Teknik Grafika dan Penerbitan',
                'nama_user'  => 'Admin Pengelola TGP',
                'email'      => 'admin.tgp@pnjprime.com',
                'password'   => Hash::make('pengelola123'),
                'no_telp'    => '087555555555',
                'alamat'     => 'Jurusan TGP PNJ',
                'status'     => 'aktif',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'id_role'    => $roles['Admin Pengelola'] ?? null,
                'jurusan'    => 'Akuntansi',
                'nama_user'  => 'Admin Pengelola Akuntansi',
                'email'      => 'admin.akuntansi@pnjprime.com',
                'password'   => Hash::make('pengelola123'),
                'no_telp'    => '087666666666',
                'alamat'     => 'Jurusan Akuntansi PNJ',
                'status'     => 'aktif',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'id_role'    => $roles['Admin Pengelola'] ?? null,
                'jurusan'    => 'Administrasi Niaga',
                'nama_user'  => 'Admin Pengelola Administrasi Niaga',
                'email'      => 'admin.niaga@pnjprime.com',
                'password'   => Hash::make('pengelola123'),
                'no_telp'    => '087777777777',
                'alamat'     => 'Jurusan Administrasi Niaga PNJ',
                'status'     => 'aktif',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ];

        DB::table('user')->insertOrIgnore($users);
    }
}
