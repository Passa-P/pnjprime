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
        Schema::create('fitur', function (Blueprint $table) {
    $table->id('id_fitur');
    $table->unsignedBigInteger('id_modul')->nullable();
    $table->string('nama_fitur', 100);
    $table->string('kode_fitur', 50);
    $table->string('status', 50)->nullable();
    $table->timestamps();

    $table->foreign('id_modul')->references('id_modul')->on('modul')->cascadeOnDelete();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('fitur');
    }
};
