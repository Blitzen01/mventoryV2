<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\UserDetail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    // ✅ GET ALL USERS (WITH FILTER)
    public function index(Request $request)
    {
        $query = User::with(['detail' => function ($q) {
            $q->withTrashed(); // para makita archived
        }]);

        if ($request->status === 'archived') {
            $query->whereHas('detail', function ($q) {
                $q->whereNotNull('deleted_at');
            });
        } else {
            $query->whereHas('detail', function ($q) {
                $q->whereNull('deleted_at');
            });
        }

        return response()->json($query->get());
    }
    

    // ✅ CREATE USER + DETAIL
    public function store(Request $request)
    {
        $request->validate([
            'email' => 'required|email|unique:users,email',
            'password' => 'required|min:6',
            'username' => 'required|unique:user_details,username',
        ]);

        $user = User::create([
            'name' => $request->first_name . ' ' . $request->last_name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        $user->detail()->create([
            'role_id' => $request->role_id,
            'username' => $request->username,
            'first_name' => $request->first_name,
            'last_name' => $request->last_name,
            'phone' => $request->phone,
            'address' => $request->address,
            'role' => $request->role,
        ]);

        return response()->json(['message' => 'User created successfully']);
    }

    // ✅ GET SINGLE USER
    public function show($id)
    {
        $user = User::with(['detail' => function ($q) {
            $q->withTrashed();
        }])->findOrFail($id);

        return response()->json($user);
    }

    // ✅ UPDATE USER
    public function update(Request $request, $id)
    {
        $user = User::findOrFail($id);

        $user->update([
            'email' => $request->email,
        ]);

        if ($user->detail) {
            $user->detail->update([
                'first_name' => $request->first_name,
                'last_name' => $request->last_name,
                'phone' => $request->phone,
                'address' => $request->address,
                'role' => $request->role,
            ]);
        }

        return response()->json(['message' => 'User updated']);
    }

    // ✅ ARCHIVE USER (Soft delete detail)
    public function archive($id)
    {
        $user = User::with('detail')->findOrFail($id);

        if ($user->detail && !$user->detail->deleted_at) {
            $user->detail->delete();
        }

        return response()->json(['message' => 'User archived']);
    }

    // ✅ RESTORE USER
    public function restore($id)
    {
        $user = User::with(['detail' => function ($q) {
            $q->withTrashed();
        }])->findOrFail($id);

        if ($user->detail && $user->detail->deleted_at) {
            $user->detail->restore();
        }

        return response()->json(['message' => 'User restored']);
    }

    // ✅ DELETE USER (PERMANENT)
    public function destroy($id)
    {
        $user = User::findOrFail($id);
        $user->delete();

        return response()->json(['message' => 'User deleted']);
    }
}