<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('pembayaran', function (Blueprint $table) {
            // Menyimpan batas waktu bayar (24 jam dari dibuat)
            $table->dateTime('waktu_kadaluarsa')->nullable()->after('jumlah_bayar');
        });
    }

    public function down(): void
    {
        Schema::table('pembayaran', function (Blueprint $table) {
            $table->dropColumn('waktu_kadaluarsa');
        });
    }
};