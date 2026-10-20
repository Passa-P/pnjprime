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
        Schema::create('detail_ruangan', function (Blueprint $table) {
    $table->id('id_detail_ruangan');
    $table->unsignedBigInteger('id_pengajuan')->nullable();
    $table->unsignedBigInteger('id_ruangan')->nullable();
    $table->date('tanggal_mulai');
    $table->date('tanggal_selesai');
    $table->integer('jumlah');
    $table->text('keperluan')->nullable();
    $table->timestamps();

    $table->foreign('id_pengajuan')->references('id_pengajuan')->on('pengajuan_layanan')->cascadeOnDelete();
    $table->foreign('id_ruangan')->references('id_ruangan')->on('ruangan')->nullOnDelete();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('detail_ruangan');
    }
};
