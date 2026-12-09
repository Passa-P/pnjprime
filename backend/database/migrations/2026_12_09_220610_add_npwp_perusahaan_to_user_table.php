<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('user', function (Blueprint $table) {
            $table->string('no_npwp_perusahaan', 32)->nullable()->after('no_npwp');
            $table->string('file_npwp_perusahaan')->nullable()->after('file_npwp');
        });
    }

    public function down(): void
    {
        Schema::table('user', function (Blueprint $table) {
            $table->dropColumn(['no_npwp_perusahaan', 'file_npwp_perusahaan']);
        });
    }
};
