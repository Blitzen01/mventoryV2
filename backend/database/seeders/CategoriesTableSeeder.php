<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class CategoriesTableSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('categories')->insert([
            [
                'category_id' => 1,
                'category_name' => 'Peripherals',
                'description' => 'External or internal auxiliary hardware devices that connect to a computer to expand its functions.',
                'created_at' => '2025-12-05 10:55:12',
            ],
            [
                'category_id' => 6,
                'category_name' => '(POS) Hardware',
                'description' => 'Devices used specifically in retail or transactional environments.',
                'created_at' => '2025-12-05 13:15:30',
            ],
            [
                'category_id' => 7,
                'category_name' => 'Consumables',
                'description' => 'Items that are used up or replaced periodically.',
                'created_at' => '2025-12-05 13:15:57',
            ],
            [
                'category_id' => 8,
                'category_name' => 'Cables & Connectors',
                'description' => 'Wires and connectors that connect devices to computers, power, or networks.',
                'created_at' => '2025-12-05 13:16:25',
            ],
            [
                'category_id' => 9,
                'category_name' => 'Adapters & Converters',
                'description' => 'Devices that allow compatibility between different types of connections.',
                'created_at' => '2025-12-05 13:16:51',
            ],
            [
                'category_id' => 10,
                'category_name' => 'Storage Devices',
                'description' => 'Hardware used to store digital data, either temporarily or permanently.',
                'created_at' => '2025-12-05 13:17:32',
            ],
            [
                'category_id' => 11,
                'category_name' => 'Networking Devices',
                'description' => 'Equipment that enables communication and connectivity between computers, devices, and networks.',
                'created_at' => '2025-12-05 13:17:47',
            ],
            [
                'category_id' => 12,
                'category_name' => 'Audio/Visual Devices',
                'description' => 'Devices used to capture, output, or enhance sound and visual media.',
                'created_at' => '2025-12-05 13:18:04',
            ],
            [
                'category_id' => 13,
                'category_name' => 'Computer Parts',
                'description' => 'The basic parts of a desktop computer are the computer case, monitor, keyboard, mouse, and power cord.',
                'created_at' => '2026-01-20 09:00:44',
            ],
            [
                'category_id' => 14,
                'category_name' => 'Computer Sets',
                'description' => 'Computer and all its component software and hardware, peripherals, etc.',
                'created_at' => '2026-01-20 09:00:44',
            ],
            [
                'category_id' => 15,
                'category_name' => 'Security',
                'description' => 'They are classified as fixed assets for accounting purposes. Based on technology and design, they are categorized into types like IP/network or analog, and shapes like dome, bullet, or PTZ.',
                'created_at' => '2026-01-24 05:04:19',
            ],
        ]);
    }
}