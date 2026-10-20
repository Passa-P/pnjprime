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
       Schema::create('media', function (Blueprint $table) {
    $table->id('id_media');
    $table->unsignedBigInteger('id_produk')->nullable();
    $table->unsignedBigInteger('id_ruangan')->nullable();
    $table->unsignedBigInteger('id_jasa')->nullable();
    $table->string('nama_file', 255);
    $table->string('tipe_file', 50)->nullable();
    $table->string('url_file', 255);
    $table->decimal('ukuran_file', 10, 2)->nullable();
    $table->string('status', 50)->nullable();
    $table->timestamps();

    $table->foreign('id_produk')->references('id_produk')->on('produk')->cascadeOnDelete();
    $table->foreign('id_ruangan')->references('id_ruangan')->on('ruangan')->cascadeOnDelete();
    $table->foreign('id_jasa')->references('id_jasa')->on('jasa')->cascadeOnDelete();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('media');
    }
};
