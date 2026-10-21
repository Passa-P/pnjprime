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
        Schema::create('pengajuan_produk_unggulan', function (Blueprint $table) {
    $table->id('id_pengajuan_produk_unggulan');
    $table->unsignedBigInteger('id_user')->nullable();
    $table->string('nama_produk', 150);
    $table->text('deskripsi')->nullable();
    $table->string('dokumen_pendukung', 255);
    $table->date('tanggal_pengajuan');
    $table->string('status_verifikasi', 50)->nullable();
    $table->date('tanggal_verifikasi')->nullable();
    $table->text('catatan_verifikasi')->nullable();
    $table->timestamps();

    $table->foreign('id_user')->references('id_user')->on('user')->cascadeOnDelete();
});
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pengajuan_produk_unggulan');
    }
};
