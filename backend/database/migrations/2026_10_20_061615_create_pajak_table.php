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
        Schema::create('pajak', function (Blueprint $table) {
    $table->id('id_pajak');
    $table->string('nama_pajak', 100);
    $table->decimal('persentase_pajak', 5, 2);
    $table->decimal('batas_nominal', 15, 2)->nullable();
    $table->string('dasar_regulasi', 255)->nullable();
    $table->date('tanggal_berlaku')->nullable();
    $table->date('tanggal_berakhir')->nullable();
    $table->string('status_aktif', 50)->nullable();
    $table->timestamps();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pajak');
    }
};
