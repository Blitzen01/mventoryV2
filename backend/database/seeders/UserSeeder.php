<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('users')->insert([
            [
                // 'id' => 1,
                'username' => 'admin',
                'name' => 'ADMIN ACCOUNT',
                'email' => 'admin@gmail.com',
                'password' => '$2y$10$qKfllJ6.qy8RfwQYy8ZEOe0OmhmiaLMl05/zVzm4/rjrnQWVo3KHi',
                // 'created_at' => '2025-12-04 23:55:37',
                // 'updated_at' => now(),
            ],
            [
                // 'id' => 2,
                'username' => 'viewerr',
                'name' => 'Viewer Account',
                'email' => 'viewer@gmail.com',
                'password' => '$2y$10$762v8vmJLw.QQuMUtDoK6eEv9hLF/M970gI7i17tr18FYDpZSLy5C',
                // 'created_at' => '2026-01-22 00:54:58',
                // 'updated_at' => now(),
            ],
            [
                // 'id' => 3,
                'username' => 'abancia',
                'name' => 'Danilo Abancia Jr.',
                'email' => 'akosidhandhan07@gmail.com',
                'password' => '$2y$10$Dsoqre70PMaEC7VsyFRjFeJ6qQvMLhy2bscifVQWy.UuSPjR4v/i2',
                // 'created_at' => '2025-12-16 00:20:59',
                // 'updated_at' => now(),
            ],
            [
                // 'id' => 4,
                'username' => 'deguzman',
                'name' => 'Ron Justin De Guzman',
                'email' => 'ronjustin22@gmail.com',
                'password' => '$2y$10$40XUu4uDhR6sA.CntW1HJOHgOeZl9ZiziOL0NhL8n9BATTubqjePC',
                // 'created_at' => '2025-12-16 00:21:59',
                // 'updated_at' => now(),
            ],
            [
                // 'id' => 5,
                'username' => 'trinidad',
                'name' => 'Herminio Trinidad',
                'email' => 'itdept@michaela.com.ph',
                'password' => '$2y$10$WrBT95OdglRbir5i3XuCN.gHsmnLKWKcmSepaI2N/aY1mAZ2NnTEa',
                // 'created_at' => '2025-12-16 00:23:46',
                // 'updated_at' => now(),
            ],
            [
                // 'id' => 6,
                'username' => 'superadmin',
                'name' => 'Super Admin Account',
                'email' => 'super.admin@gmail.com',
                'password' => '$2y$10$SjCJmJhVXaSnhBGsT9mvTO6YZrTLvzL6kKZqvaPVb8ARurpiML.Fe',
                // 'created_at' => '2026-02-12 00:35:59',
                // 'updated_at' => now(),
            ],
            [
                // 'id' => 7,
                'username' => 'justine317',
                'name' => 'Justine Feranil',
                'email' => 'justine@gmail.com',
                'password' => '$2y$10$XiFg8IT/uIcBXwv5qUckiuDSDSodH18O7b8Fw7g/Hri9hSqB6kK62',
                // 'created_at' => '2026-01-03 00:19:26',
                // 'updated_at' => now(),
            ],
        ]);
    }
}