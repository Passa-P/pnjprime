<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MasterDataSeeder extends Seeder
{
    public function run(): void
    {
        $initialData = [
            // UMUM
            [
                'category' => 'umum',
                'group_id' => 'jurusan-unit',
                'items' => ['TIK', 'P3M', 'RTPU', 'Teknik Grafika']
            ],
            [
                'category' => 'umum',
                'group_id' => 'pajak',
                'items' => ['PPN 11%', 'Bebas PPN (0%)']
            ],

            // PRODUK
            [
                'category' => 'produk',
                'group_id' => 'jenis-produk',
                'items' => [
                    'Peralatan & mesin',
                    'Elektronika & IoT',
                    'Penerbitan & Buku',
                    'Alat Pengujian',
                    'lainnya',
                    'Pakaian & Apparel'
                ]
            ],
            [
                'category' => 'produk',
                'group_id' => 'status-produk',
                'items' => ['Pre-Order', 'Ready Stok']
            ],

            // RUANGAN
            [
                'category' => 'ruangan',
                'group_id' => 'gedung-lokasi',
                'items' => [
                    'Gedung A',
                    'Gedung B',
                    'Gedung C',
                    'Gedung D',
                    'Gedung E',
                    'Gedung F',
                    'Gedung H'
                ]
            ],
            [
                'category' => 'ruangan',
                'group_id' => 'jenis-tipe-ruangan',
                'items' => [
                    'Ruang Rapat',
                    'Ruang Kelas',
                    'Laboratorium',
                    'Auditorium',
                    'Ruang Seminar',
                    'Ruang Konferensi',
                    'Ruang Workshop',
                    'Ruang Serbaguna'
                ]
            ],
            [
                'category' => 'ruangan',
                'group_id' => 'durasi-sewa',
                'items' => [
                    '1 Jam',
                    '2 jam',
                    '3 jam',
                    '4 jam',
                    '5 jam',
                    '6 jam',
                    'Full day (07.00-17.00)'
                ]
            ],
            [
                'category' => 'ruangan',
                'group_id' => 'format-penataan',
                'items' => [
                    'Theater',
                    'Classroom',
                    'U-Shape',
                    'Boardroom',
                    'Round Table',
                    'Hollow Square',
                    'Standing/Cocktail'
                ]
            ],

            // JASA
            [
                'category' => 'jasa',
                'group_id' => 'jenis-jasa',
                'items' => [
                    'Fabrikasi & Manufaktur',
                    'Jasa Desain & Digital',
                    'Konsultasi & Pendampingan',
                    'Pelatihan & Workshop',
                    'Pengujian Laboratorium',
                    'Uji Sertifikasi'
                ]
            ]
        ];

        foreach ($initialData as $group) {
            $order = 1;
            foreach ($group['items'] as $name) {
                DB::table('master_data')->updateOrInsert(
                    [
                        'category' => $group['category'],
                        'group_id' => $group['group_id'],
                        'name' => $name,
                    ],
                    [
                        'status' => 'active',
                        'sort_order' => $order++,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]
                );
            }
        }
    }
}

