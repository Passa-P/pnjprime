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
        // 1. Tambah jurusan ke tabel user (untuk Admin Pengelola 7 Jurusan)
        Schema::table('user', function (Blueprint $table) {
            $table->string('jurusan', 100)->nullable()->after('id_role');
        });

        // 2. Tambah kepemilikan dan verifikasi ke tabel produk
        Schema::table('produk', function (Blueprint $table) {
            $table->unsignedBigInteger('id_user')->nullable()->after('id_produk');
            $table->string('status_verifikasi', 50)->default('disetujui')->after('harga_produk');
            $table->date('tanggal_verifikasi')->nullable()->after('status_verifikasi');
            $table->text('catatan_verifikasi')->nullable()->after('tanggal_verifikasi');

            $table->foreign('id_user')->references('id_user')->on('user')->nullOnDelete();
        });

        // 3. Tambah kepemilikan dan verifikasi ke tabel ruangan
        Schema::table('ruangan', function (Blueprint $table) {
            $table->unsignedBigInteger('id_user')->nullable()->after('id_ruangan');
            $table->string('status_verifikasi', 50)->default('disetujui')->after('harga_sewa');
            $table->date('tanggal_verifikasi')->nullable()->after('status_verifikasi');
            $table->text('catatan_verifikasi')->nullable()->after('tanggal_verifikasi');

            $table->foreign('id_user')->references('id_user')->on('user')->nullOnDelete();
        });

        // 4. Tambah kepemilikan dan verifikasi ke tabel jasa
        Schema::table('jasa', function (Blueprint $table) {
            $table->unsignedBigInteger('id_user')->nullable()->after('id_jasa');
            $table->string('status_verifikasi', 50)->default('disetujui')->after('status');
            $table->date('tanggal_verifikasi')->nullable()->after('status_verifikasi');
            $table->text('catatan_verifikasi')->nullable()->after('tanggal_verifikasi');

            $table->foreign('id_user')->references('id_user')->on('user')->nullOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('jasa', function (Blueprint $table) {
            $table->dropForeign(['id_user']);
            $table->dropColumn(['id_user', 'status_verifikasi', 'tanggal_verifikasi', 'catatan_verifikasi']);
        });

        Schema::table('ruangan', function (Blueprint $table) {
            $table->dropForeign(['id_user']);
            $table->dropColumn(['id_user', 'status_verifikasi', 'tanggal_verifikasi', 'catatan_verifikasi']);
        });

        Schema::table('produk', function (Blueprint $table) {
            $table->dropForeign(['id_user']);
            $table->dropColumn(['id_user', 'status_verifikasi', 'tanggal_verifikasi', 'catatan_verifikasi']);
        });

        Schema::table('user', function (Blueprint $table) {
            $table->dropColumn('jurusan');
        });
    }
};
