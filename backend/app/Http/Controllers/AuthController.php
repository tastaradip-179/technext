<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class AuthController extends Controller
{
    public function register(Request $r)
    {
        $data = $r->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users',
            'password' => 'required|string|min:6|confirmed',
            'username' => 'nullable|string|unique:users,username',
        ]);

        $data['password'] = Hash::make($data['password']);
        $user = User::create($data);
        $token = $user->createToken('api-token')->plainTextToken;

        return response()->json(['user' => $user, 'token' => $token]);
    }

    public function login(Request $r)
    {
        $r->validate([
            'login' => 'required|string',
            'password' => 'required|string'
        ]);

        $field = filter_var($r->input('login'), FILTER_VALIDATE_EMAIL) ? 'email' : 'username';
        $user = User::where($field, $r->input('login'))->first();

        if (!$user || !Hash::check($r->password, $user->password)) {
            return response()->json(['message' => 'Invalid credentials'], 401);
        }

        $token = $user->createToken('api-token')->plainTextToken;
        return response()->json(['user' => $user, 'token' => $token]);
    }

    public function logout(Request $r)
    {
        if ($r->user()) {
            $r->user()->currentAccessToken()->delete();
        }
        return response()->json(['message' => 'Logged out']);
    }
}
