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
        // 1. Tambah status ketersediaan pada produk (ready vs pre_order)
        Schema::table('produk', function (Blueprint $table) {
            $table->string('status_ketersediaan', 50)->default('ready')->after('kuantitas');
        });

        // 2. Tambah kategori pada metode pembayaran (rekening_kampus vs payment_gateway)
        Schema::table('metode_pembayaran', function (Blueprint $table) {
            $table->string('kategori', 50)->default('rekening_kampus')->after('nama_metode');
        });

        // 3. Tambah tipe pemesanan pada pengajuan layanan (ready vs pre_order)
        Schema::table('pengajuan_layanan', function (Blueprint $table) {
            $table->string('tipe_pemesanan', 50)->default('ready')->after('jenis_pengajuan');
        });

        // 4. Tambah tipe alur pembayaran & integrasi payment gateway
        Schema::table('pembayaran', function (Blueprint $table) {
            $table->string('tipe_alur', 50)->default('rekening_kampus')->after('id_metode_pembayaran');
            $table->string('payment_gateway_url', 255)->nullable()->after('bukti_pembayaran');
            $table->string('payment_gateway_token', 255)->nullable()->after('payment_gateway_url');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('pembayaran', function (Blueprint $table) {
            $table->dropColumn(['tipe_alur', 'payment_gateway_url', 'payment_gateway_token']);
        });

        Schema::table('pengajuan_layanan', function (Blueprint $table) {
            $table->dropColumn('tipe_pemesanan');
        });

        Schema::table('metode_pembayaran', function (Blueprint $table) {
            $table->dropColumn('kategori');
        });

        Schema::table('produk', function (Blueprint $table) {
            $table->dropColumn('status_ketersediaan');
        });
    }
};
