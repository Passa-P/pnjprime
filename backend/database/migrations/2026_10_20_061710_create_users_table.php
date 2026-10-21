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
    Schema::create('user', function (Blueprint $table) {

        $table->id('id_user'); 
        
        $table->unsignedBigInteger('id_role')->nullable(); 
        
        $table->string('nama_user', 150);
        $table->string('email', 150)->unique();
        $table->string('password');
        $table->string('no_telp', 20)->nullable(); 
        $table->text('alamat')->nullable();
        $table->string('no_ktp', 50)->unique()->nullable();
        $table->string('no_npwp', 50)->unique()->nullable();
        $table->string('foto_ktp', 255)->nullable();
        $table->string('foto_npwp', 255)->nullable();
        $table->string('status', 50)->nullable();
        
        $table->timestamps();

        $table->foreign('id_role')
              ->references('id_role')
              ->on('role')
              ->nullOnDelete();
    });
}

public function down(): void
{
    Schema::dropIfExists('user');
}
};
