<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('user_details', function (Blueprint $table) {
            $table->id();

            // Foreign key to users table
            $table->foreignId('user_id')->constrained()->onDelete('cascade');

            $table->string('role_id', 15);
            $table->string('username')->unique();

            $table->string('first_name', 100);
            $table->string('last_name', 100);

            $table->string('phone', 20);
            $table->string('address', 500)->nullable();

            $table->string('role', 30);
            $table->string('status', 20)->default('active');

            $table->string('profile_image')->nullable();

            $table->boolean('is_active')->default(true);
            $table->boolean('is_login')->default(false);

            $table->dateTime('last_login')->nullable();
            $table->dateTime('last_activity')->useCurrent();

            $table->softDeletes(); // deleted_at
            $table->timestamps();  // created_at, updated_at
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('user_details');
    }
};