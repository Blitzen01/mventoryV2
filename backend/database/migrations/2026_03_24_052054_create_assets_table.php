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
        Schema::create('assets', function (Blueprint $table) {
            $table->id(); // Matches your AUTO_INCREMENT primary key
            $table->string('asset_id', 50)->unique()->nullable(); // Your custom asset tag
            $table->unsignedBigInteger('category_id')->nullable();
            $table->string('item_name', 255);
            $table->string('brand', 100)->nullable();
            $table->string('model', 100)->nullable();
            $table->string('serial_number', 100)->nullable();
            $table->text('specs')->nullable();
            $table->integer('quantity')->default(1);
            $table->string('assigned_to', 255)->nullable();
            $table->string('status', 50)->default('In Stock');
            $table->string('condition_status', 50)->nullable();
            $table->date('purchase_date')->nullable();
            $table->date('arrival_date')->nullable();
            $table->decimal('cost', 10, 2)->nullable();
            $table->decimal('warranty_cost', 10, 2)->nullable();
            $table->text('remarks')->nullable();
            $table->timestamps(); // Replaces created_at to include updated_at
            
            // Foreign Key Relationship
            $table->foreign('category_id')->references('category_id')->on('categories')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('assets');
    }
};
