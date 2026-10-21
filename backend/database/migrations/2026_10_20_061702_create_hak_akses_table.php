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
        Schema::create('hak_akses', function (Blueprint $table) {
    $table->unsignedBigInteger('id_role');
    $table->unsignedBigInteger('id_fitur');
    $table->boolean('hak_tambah')->default(false);
    $table->boolean('hak_ubah')->default(false);
    $table->boolean('hak_hapus')->default(false);
    $table->timestamps();

    $table->primary(['id_role', 'id_fitur']);
    $table->foreign('id_role')->references('id_role')->on('role')->cascadeOnDelete();
    $table->foreign('id_fitur')->references('id_fitur')->on('fitur')->cascadeOnDelete();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('hak_akses');
    }
};
