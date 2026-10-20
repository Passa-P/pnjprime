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
        Schema::create('detail_jasa', function (Blueprint $table) {
    $table->id('id_detail_jasa');
    $table->unsignedBigInteger('id_pengajuan')->nullable();
    $table->unsignedBigInteger('id_jasa')->nullable();
    $table->integer('jumlah');
    $table->text('catatan')->nullable();
    $table->timestamps();

    $table->foreign('id_pengajuan')->references('id_pengajuan')->on('pengajuan_layanan')->cascadeOnDelete();
    $table->foreign('id_jasa')->references('id_jasa')->on('jasa')->nullOnDelete();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('detail_jasa');
    }
};
