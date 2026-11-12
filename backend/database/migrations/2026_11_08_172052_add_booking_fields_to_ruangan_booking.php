<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('detail_ruangan', function (Blueprint $table) {
            $table->unsignedInteger('jumlah_peserta')->nullable();
            $table->text('permintaan_tambahan')->nullable();
            $table->string('kode_marketing', 50)->nullable();
            $table->string('tipe_pemesan', 20)->nullable();   // company | individual
            $table->string('no_ktp', 32)->nullable();          // snapshot saat booking
            $table->string('no_npwp', 32)->nullable();         // snapshot saat booking
        });

        // SESUAIKAN kalau nama tabelnya bukan 'pengajuan_layanan'
        Schema::table('pengajuan_layanan', function (Blueprint $table) {
            $table->string('nomor_booking', 30)->nullable()->unique();
        });
    }

    public function down(): void
    {
        Schema::table('detail_ruangan', function (Blueprint $table) {
            $table->dropColumn([
                'jumlah_peserta', 'permintaan_tambahan', 'kode_marketing',
                'tipe_pemesan', 'no_ktp', 'no_npwp',
            ]);
        });

        Schema::table('pengajuan_layanan', function (Blueprint $table) {
            $table->dropUnique(['nomor_booking']);
            $table->dropColumn('nomor_booking');
        });
    }
};