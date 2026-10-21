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
        Schema::create('produk', function (Blueprint $table) {
    $table->id('id_produk');
    $table->string('nama_produk', 150);
    $table->string('jenis_produk', 100)->nullable();
    $table->text('deskripsi')->nullable();
    $table->text('spesifikasi')->nullable();
    $table->integer('kuantitas')->default(0);
    $table->decimal('harga_produk', 15, 2);
    $table->timestamps();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('produk');
    }
};
