<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    private array $tabel = ['produk', 'ruangan', 'jasa'];

    public function up(): void
    {
        foreach ($this->tabel as $nama) {
            Schema::table($nama, function (Blueprint $table) {
                $table->unsignedBigInteger('id_pajak')->nullable();
                $table->foreign('id_pajak')->references('id_pajak')->on('pajak')->restrictOnDelete();
            });
        }
    }

    public function down(): void
    {
        foreach ($this->tabel as $nama) {
            Schema::table($nama, function (Blueprint $table) {
                $table->dropForeign(['id_pajak']);
                $table->dropColumn('id_pajak');
            });
        }
    }
};
