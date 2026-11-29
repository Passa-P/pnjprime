<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('pengajuan_layanan', function (Blueprint $table) {
            $table->text('alamat_pengiriman')->nullable();
            $table->string('kode_pos', 10)->nullable();
            $table->string('id_provinsi', 13)->nullable();
            $table->string('nama_provinsi', 100)->nullable();
            $table->string('id_kota', 13)->nullable();
            $table->string('nama_kota', 100)->nullable();
            $table->string('id_kecamatan', 13)->nullable();
            $table->string('nama_kecamatan', 100)->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('pengajuan_layanan', function (Blueprint $table) {
            $table->dropColumn([
                'alamat_pengiriman', 'kode_pos',
                'id_provinsi', 'nama_provinsi',
                'id_kota', 'nama_kota',
                'id_kecamatan', 'nama_kecamatan',
            ]);
        });
    }
};
