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
        Schema::create('pengajuan_layanan', function (Blueprint $table) {
    $table->id('id_pengajuan');
    $table->unsignedBigInteger('id_user')->nullable();
    $table->unsignedBigInteger('id_pajak')->nullable();
    $table->date('tanggal_pengajuan');
    $table->string('jenis_pengajuan', 100);
    $table->string('status_pengajuan', 50)->nullable();
    $table->text('keterangan')->nullable();
    $table->date('tanggal_verifikasi')->nullable();
    $table->text('catatan_verifikasi')->nullable();
    $table->decimal('nominal_pajak', 15, 2)->nullable();
    $table->decimal('persentase_pajak', 5, 2)->nullable();
    $table->timestamps();

    $table->foreign('id_user')->references('id_user')->on('user')->cascadeOnDelete();
    $table->foreign('id_pajak')->references('id_pajak')->on('pajak')->nullOnDelete();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pengajuan_layanan');
    }
};
