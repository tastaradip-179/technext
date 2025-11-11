<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ProfileController extends Controller
{
    // GET /api/profile
    public function show(Request $r)
    {
        return response()->json($r->user());
    }

    // GET /api/profile/posts
    public function posts(Request $r)
    {
        $limit = intval($r->query('limit', 10));
        $page = intval($r->query('page', 1));
        $posts = $r->user()->posts()->latest()->paginate($limit, ['*'], 'page', $page);
        return response()->json($posts);
    }

    // PUT /api/profile
    public function update(Request $r)
    {
        $data = $r->validate([
            'name' => 'required|string',
            'email' => 'required|email'
            // add more fields if needed
        ]);
        $user = $r->user();
        $user->update($data);
        return response()->json($user);
    }
}
