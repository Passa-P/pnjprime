<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class JurusanUnitSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Lengkapi master jurusan/unit (tidak menduplikasi yang sudah ada)
        $master = [
            'TIK', 'P3M', 'RTPU', 'Teknik Grafika', 'Akuntansi',
            'Teknik Elektro', 'Administrasi Niaga', 'Teknik Sipil', 'Teknik Mesin',
        ];

        // Jaga sequence id supaya tidak bentrok dengan id manual (mis. 50)
        DB::statement("SELECT setval(pg_get_serial_sequence('master_data','id'), (SELECT COALESCE(MAX(id),1) FROM master_data))");

        $sort = (int) DB::table('master_data')->where('group_id', 'jurusan-unit')->max('sort_order');

        foreach ($master as $nama) {
            $ada = DB::table('master_data')
                ->where('group_id', 'jurusan-unit')
                ->where('name', $nama)
                ->exists();

            if (!$ada) {
                DB::table('master_data')->insert([
                    'category'   => 'umum',
                    'group_id'   => 'jurusan-unit',
                    'name'       => $nama,
                    'sort_order' => ++$sort,
                    'status'     => 'active',
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }

        // 2. Samakan nama jurusan di user dengan master
        $alias = [
            'Teknik Informatika dan Komputer' => 'TIK',
            'Teknik Grafika dan Penerbitan'   => 'Teknik Grafika',
        ];
        foreach ($alias as $lama => $baru) {
            DB::table('user')->where('jurusan', $lama)->update(['jurusan' => $baru]);
        }

        // 3. Isi asal_unit produk yang kosong dari jurusan pembuatnya
        DB::statement('
            UPDATE produk p
            SET asal_unit = u.jurusan
            FROM "user" u
            WHERE p.id_user = u.id_user
              AND p.asal_unit IS NULL
              AND u.jurusan IS NOT NULL
        ');
    }
}