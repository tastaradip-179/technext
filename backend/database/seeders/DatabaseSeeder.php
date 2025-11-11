<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Post;
use App\Models\Comment;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run()
    {
        // Admin user
        $admin = User::create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
            'username' => 'admin',
            'password' => Hash::make('password'),
            'website' => 'https://example.com'
        ]);

        // create some users, posts, comments (simple)
        User::factory(12)->create()->each(function ($user) {
            Post::factory(rand(1, 4))->create(['user_id' => $user->id])->each(function ($post) {
                // comments by random users (0..3)
                Comment::factory(rand(0, 3))->create(['post_id' => $post->id]);
            });
        });

        // ensure admin has a post
        Post::factory(3)->create(['user_id' => $admin->id])->each(function ($post) {
            Comment::factory(2)->create(['post_id' => $post->id]);
        });
    }
}
