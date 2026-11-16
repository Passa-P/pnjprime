<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // 👇 PAKE 'user' (TUNGGAL)
        Schema::table('user', function (Blueprint $table) {
            $table->string('file_ktp')->nullable()->after('no_ktp');
            $table->string('file_npwp')->nullable()->after('no_npwp');
        });
    }

    public function down(): void
    {
        Schema::table('user', function (Blueprint $table) {
            $table->dropColumn(['file_ktp', 'file_npwp']);
        });
    }
};