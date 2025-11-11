<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class CommentFactory extends Factory
{
    protected $model = \App\Models\Comment::class;

    public function definition()
    {
        return [
            'user_id' => null, // will be set by seeder or left null
            'body' => $this->faker->sentence(),
        ];
    }
}
