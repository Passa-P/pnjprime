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
        Schema::create('ruangan', function (Blueprint $table) {
    $table->id('id_ruangan');
    $table->string('nama_ruangan', 150);
    $table->string('jenis_ruangan', 100)->nullable();
    $table->string('lokasi', 255)->nullable();
    $table->integer('kapasitas')->nullable();
    $table->text('deskripsi')->nullable();
    $table->decimal('harga_sewa', 15, 2);
    $table->timestamps();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ruangan');
    }
};
