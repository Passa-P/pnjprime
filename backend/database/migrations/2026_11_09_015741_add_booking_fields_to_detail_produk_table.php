<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('detail_produk', function (Blueprint $table) {
            $table->date('tanggal_mulai')->nullable();
            $table->string('waktu_mulai', 8)->nullable();
            $table->string('waktu_selesai', 8)->nullable();
            $table->text('keperluan')->nullable();
            $table->text('permintaan_tambahan')->nullable();
            $table->string('kode_marketing', 50)->nullable();
            $table->string('tipe_pemesan', 20)->nullable();   // company | individual
            $table->string('no_ktp', 32)->nullable();          // snapshot saat booking
            $table->string('no_npwp', 32)->nullable();         // snapshot saat booking
        });
    }

    public function down(): void
    {
        Schema::table('detail_produk', function (Blueprint $table) {
            $table->dropColumn([
                'tanggal_mulai', 'waktu_mulai', 'waktu_selesai', 'keperluan',
                'permintaan_tambahan', 'kode_marketing', 'tipe_pemesan',
                'no_ktp', 'no_npwp',
            ]);
        });
    }
};