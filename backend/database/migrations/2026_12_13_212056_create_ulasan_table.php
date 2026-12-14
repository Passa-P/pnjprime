<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('ulasan', function (Blueprint $table) {
            $table->id('id_ulasan');
            $table->unsignedBigInteger('id_user');
            $table->unsignedBigInteger('id_pengajuan')->unique(); // satu pesanan satu ulasan
            $table->unsignedBigInteger('id_produk')->nullable();
            $table->unsignedBigInteger('id_ruangan')->nullable();
            $table->unsignedBigInteger('id_jasa')->nullable();
            $table->unsignedTinyInteger('rating');
            $table->text('komentar')->nullable();
            $table->timestamps();

            $table->foreign('id_user')->references('id_user')->on('user')->cascadeOnDelete();
            $table->foreign('id_pengajuan')->references('id_pengajuan')->on('pengajuan_layanan')->cascadeOnDelete();
            $table->foreign('id_produk')->references('id_produk')->on('produk')->cascadeOnDelete();
            $table->foreign('id_ruangan')->references('id_ruangan')->on('ruangan')->cascadeOnDelete();
            $table->foreign('id_jasa')->references('id_jasa')->on('jasa')->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ulasan');
    }
};
