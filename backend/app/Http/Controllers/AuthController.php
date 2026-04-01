<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $credentials = $request->only('username', 'password');


        // ✅ This automatically checks hashed password
        if (Auth::attempt($credentials)) {

            $user = Auth::user()->user_details; // eager load details

            return response()->json([
                'status' => 'success',
                'user' => $user
            ]);
        }

        return response()->json([
            'status' => 'error',
            'message' => 'Invalid username or password'
        ], 401);
    }
}