<?php

namespace App\Http\Controllers;

use App\Models\Comment;
use App\Models\Post;
use Illuminate\Http\Request;

class CommentController extends Controller
{
    // POST /api/posts/{postId}/comments  (auth)
    public function store(Request $r, $postId)
    {
        $r->validate(['body' => 'required|string']);
        $post = Post::findOrFail($postId);
        $comment = Comment::create([
            'post_id' => $post->id,
            'user_id' => $r->user()->id,
            'body' => $r->body
        ]);
        // load user relation for response
        $comment->load('user');
        return response()->json($comment, 201);
    }
}
