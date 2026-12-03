<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('master_data', function (Blueprint $table) {
            $table->decimal('persentase', 5, 2)->nullable()->after('status');
        });

        // Backfill: salin persentase dari tabel pajak (dicocokkan lewat nama)
        DB::table('master_data')->where('group_id', 'pajak')->get()->each(function ($row) {
            $persen = DB::table('pajak')->where('nama_pajak', $row->name)->value('persentase_pajak');
            if ($persen !== null) {
                DB::table('master_data')->where('id', $row->id)->update(['persentase' => $persen]);
            }
        });
    }

    public function down(): void
    {
        Schema::table('master_data', function (Blueprint $table) {
            $table->dropColumn('persentase');
        });
    }
};