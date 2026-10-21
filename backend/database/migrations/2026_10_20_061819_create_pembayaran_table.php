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
        Schema::create('pembayaran', function (Blueprint $table) {
    $table->id('id_pembayaran');
    $table->unsignedBigInteger('id_pengajuan')->nullable();
    $table->unsignedBigInteger('id_metode_pembayaran')->nullable();
    $table->decimal('jumlah_bayar', 15, 2);
    $table->date('tanggal_bayar')->nullable();
    $table->string('bukti_pembayaran', 255)->nullable();
    $table->string('status_verifikasi', 50)->nullable();
    $table->date('tanggal_veifikasi')->nullable();
    $table->timestamps();

    $table->foreign('id_pengajuan')->references('id_pengajuan')->on('pengajuan_layanan')->cascadeOnDelete();
    $table->foreign('id_metode_pembayaran')->references('id_metode_pembayaran')->on('metode_pembayaran')->nullOnDelete();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pembayaran');
    }
};
