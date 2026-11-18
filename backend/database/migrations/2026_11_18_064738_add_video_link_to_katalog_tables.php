<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        foreach (['produk', 'ruangan', 'jasa'] as $tabel) {
            Schema::table($tabel, function (Blueprint $table) {
                $table->string('video_link', 255)->nullable();
            });
        }
    }

    public function down(): void
    {
        foreach (['produk', 'ruangan', 'jasa'] as $tabel) {
            Schema::table($tabel, function (Blueprint $table) {
                $table->dropColumn('video_link');
            });
        }
    }
};