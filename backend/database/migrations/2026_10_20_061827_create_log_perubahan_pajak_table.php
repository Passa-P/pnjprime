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
        Schema::create('log_perubahan_pajak', function (Blueprint $table) {
    $table->id('id_log_pajak');
    $table->unsignedBigInteger('id_pajak')->nullable();
    $table->unsignedBigInteger('id_user')->nullable();
    $table->string('aksi', 100);
    $table->text('nilai_lama')->nullable();
    $table->text('nilai_baru')->nullable();
    $table->timestamp('tanggal_perubahan')->useCurrent();
    $table->timestamps();

    $table->foreign('id_pajak')->references('id_pajak')->on('pajak')->cascadeOnDelete();
    $table->foreign('id_user')->references('id_user')->on('user')->nullOnDelete();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('log_perubahan_pajak');
    }
};
