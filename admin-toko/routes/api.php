<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CategoryController;

Route::get('/categories', [CategoryController::class, 'index']);
// ✅ Route publik untuk user frontend
Route::get('/public/products', [ProductController::class, 'publicIndex']);

// ============================
// 🔐 AUTH ROUTES
// ============================
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// ============================
// 🛍️ PROTECTED ROUTES (HARUS LOGIN)
// ============================
Route::middleware('auth:sanctum')->group(function () {
    Route::apiResource('products', ProductController::class);
});
