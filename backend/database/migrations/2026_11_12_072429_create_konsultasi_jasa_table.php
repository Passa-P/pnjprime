<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('konsultasi_jasa', function (Blueprint $table) {
            $table->id();
            $table->foreignId('id_jasa')->constrained('jasa', 'id_jasa')->onDelete('cascade');
            $table->foreignId('id_user')->nullable()->constrained('users', 'id_user')->onDelete('set null');
            
            // Section 1
            $table->string('institution_name');
            $table->string('institution_type');
            $table->string('pic_name');
            $table->string('pic_position');
            $table->string('email');
            $table->string('whatsapp');
            
            // Section 2
            $table->string('project_title');
            $table->string('service_type');
            $table->string('usage_purpose');
            $table->string('project_location');
            $table->text('project_description');
            
            // Section 3
            $table->string('has_design');
            $table->string('material')->nullable();
            $table->string('design_file')->nullable();
            $table->string('reference_link')->nullable();
            $table->string('length')->nullable();
            $table->string('width')->nullable();
            $table->string('height')->nullable();
            $table->string('dimension_unit')->default('cm');
            
            // Section 4
            $table->date('deadline');
            $table->string('urgency');
            $table->string('budget');
            
            // Section 5
            $table->string('consultation_method');
            
            $table->string('status')->default('pending'); // pending, diproses, selesai
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('konsultasi_jasa');
    }
};