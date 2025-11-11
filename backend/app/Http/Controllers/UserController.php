<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller
{
    // GET /api/users?q=&sort_by=name|email&order=asc|desc&page=1&page_size=5
    public function index(Request $r)
    {
        $q = $r->query('q');
        $sortBy = in_array($r->query('sort_by'), ['name', 'email']) ? $r->query('sort_by') : 'name';
        $order = $r->query('order', 'asc') === 'desc' ? 'desc' : 'asc';
        $pageSize = $r->query('page_size', 5) === 'All' ? User::count() : intval($r->query('page_size', 5));

        $query = User::select('id', 'name', 'email', 'website');

        if ($q) {
            $query->where(function ($qq) use ($q) {
                $qq->where('name', 'like', "%$q%")
                    ->orWhere('email', 'like', "%$q%")
                    ->orWhere('website', 'like', "%$q%");
            });
        }

        $users = $query->orderBy($sortBy, $order)->paginate($pageSize);
        return response()->json($users);
    }

    // GET /api/users/{id}?page=1&page_size=10
    public function show(Request $r, $id)
    {
        $user = User::findOrFail($id);
        $pageSize = intval($r->query('page_size', 10));
        $page = intval($r->query('page', 1));
        $posts = $user->posts()->latest()->paginate($pageSize, ['*'], 'page', $page);
        return response()->json(['user' => $user, 'posts' => $posts]);
    }
}
