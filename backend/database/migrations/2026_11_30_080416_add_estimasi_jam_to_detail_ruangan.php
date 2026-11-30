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
        Schema::table('detail_ruangan', function (Blueprint $table) {
            $table->time('estimasi_datang')->nullable();
            $table->time('estimasi_selesai')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('detail_ruangan', function (Blueprint $table) {
            $table->dropColumn(['estimasi_datang', 'estimasi_selesai']);
        });
    }
};
