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
        Schema::table('jasa', function (Blueprint $table) {
            $table->decimal('harga_jasa', 15, 2)->nullable()->after('spesifikasi');
        });
    }

    public function down(): void
    {
        Schema::table('jasa', function (Blueprint $table) {
            $table->dropColumn('harga_jasa');
        });
    }
};
