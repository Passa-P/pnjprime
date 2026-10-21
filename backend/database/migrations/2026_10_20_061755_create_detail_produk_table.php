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
        Schema::create('detail_produk', function (Blueprint $table) {
    $table->id('id_detail_produk');
    $table->unsignedBigInteger('id_pengajuan')->nullable();
    $table->unsignedBigInteger('id_produk')->nullable();
    $table->integer('jumlah');
    $table->decimal('harga_saat_pesan', 15, 2);

    $table->timestamps();

    $table->foreign('id_pengajuan')->references('id_pengajuan')->on('pengajuan_layanan')->cascadeOnDelete();
    $table->foreign('id_produk')->references('id_produk')->on('produk')->nullOnDelete();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('detail_produk');
    }
};
