<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('pengajuan_layanan', function (Blueprint $table) {
            $table->decimal('biaya_pengiriman', 15, 2)->default(0);
            $table->json('biaya_tambahan')->nullable();      // [{label, nominal}]
            $table->timestamp('invoice_dikirim_at')->nullable();
            $table->string('file_kontrak')->nullable();
            $table->string('nama_file_kontrak')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('pengajuan_layanan', function (Blueprint $table) {
            $table->dropColumn([
                'biaya_pengiriman',
                'biaya_tambahan',
                'invoice_dikirim_at',
                'file_kontrak',
                'nama_file_kontrak',
            ]);
        });
    }
};