<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;

class PostController extends Controller
{
    // GET /api/posts?limit=10&page=1
    public function index(Request $r)
    {
        $limit = intval($r->query('limit', 10));
        $page = intval($r->query('page', 1));
        $posts = Post::with('user')->latest()->paginate($limit, ['*'], 'page', $page);
        return response()->json($posts);
    }

    // GET /api/posts/{id}
    public function show($id)
    {
        $post = Post::with(['user', 'comments.user'])->findOrFail($id);
        return response()->json($post);
    }

    // POST /api/posts  (auth)
    public function store(Request $r)
    {
        $r->validate(['title' => 'required|string', 'description' => 'required|string']);
        $post = Post::create(['user_id' => $r->user()->id, 'title' => $r->title, 'description' => $r->description]);
        return response()->json($post, 201);
    }

    // PUT /api/posts/{post} (auth, owner)
    public function update(Request $r, Post $post)
    {
        if ($r->user()->id !== $post->user_id) return response()->json(['message' => 'Forbidden'], 403);
        $r->validate(['title' => 'required|string', 'description' => 'required|string']);
        $post->update($r->only(['title', 'description']));
        return response()->json($post);
    }

    // DELETE /api/posts/{post} (auth, owner)
    public function destroy(Request $r, Post $post)
    {
        if ($r->user()->id !== $post->user_id) return response()->json(['message' => 'Forbidden'], 403);
        $post->delete();
        return response()->json(['message' => 'deleted']);
    }
}
