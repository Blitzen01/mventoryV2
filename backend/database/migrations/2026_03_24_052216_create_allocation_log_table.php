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
        Schema::create('allocation_log', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('asset_id');
            $table->string('previous_assignee', 255)->nullable();
            $table->string('new_assignee', 255)->nullable();
            $table->string('allocated_by', 255)->nullable();
            $table->date('allocation_date')->nullable();
            $table->timestamp('created_at')->useCurrent();
            
            // Matches your CASCADE constraint
            $table->foreign('asset_id')->references('id')->on('assets')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('allocation_log');
    }
};
