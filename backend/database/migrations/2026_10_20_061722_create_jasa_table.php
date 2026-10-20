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
        Schema::create('jasa', function (Blueprint $table) {
    $table->id('id_jasa');
    $table->unsignedBigInteger('id_jenis_jasa')->nullable();
    $table->string('nama_jasa', 150);
    $table->text('deskripsi');
    $table->text('spesifikasi')->nullable();
    $table->string('ketersediaan', 100)->nullable();
    $table->string('status', 50)->nullable();
    $table->timestamps();

    $table->foreign('id_jenis_jasa')->references('id_jenis_jasa')->on('jenis_jasa')->nullOnDelete();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('jasa');
    }
};
