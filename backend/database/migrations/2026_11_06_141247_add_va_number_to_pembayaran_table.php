<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
    {
        // 👇 CEK DULU, KALO KOLOM BELUM ADA BARU TAMBAHIN
        if (!Schema::hasColumn('pembayaran', 'va_number')) {
            Schema::table('pembayaran', function (Blueprint $table) {
                $table->string('va_number')->nullable()->after('status_verifikasi');
            });
        }
    }

    public function down()
    {
        Schema::table('pembayaran', function (Blueprint $table) {
            $table->dropColumn('va_number');
        });
    }
};
