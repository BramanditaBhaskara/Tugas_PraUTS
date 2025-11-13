<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource (with filter & pagination).
     */
    public function index(Request $request)
    {
        // Ambil query parameters
        $search = $request->query('search');
        $category = $request->query('category');

        // Mulai query
        $query = Product::with('category');

        // Filter berdasarkan kategori (jika ada)
        if (!empty($category)) {
            $query->where('category_id', $category);
        }

        // Filter berdasarkan pencarian nama (jika ada)
        if (!empty($search)) {
            $query->where('name', 'like', "%{$search}%");
        }

        // Pagination
        $products = $query->orderBy('created_at', 'desc')->paginate(10);

        return ProductResource::collection($products);
    }
    
    public function publicIndex(Request $request)
    {
        $query = Product::with('category');

        // Optional filter/search untuk frontend user
        if ($request->has('search') && $request->search != '') {
            $query->where('name', 'like', '%' . $request->search . '%');
        }

        if ($request->has('category') && $request->category != '') {
            $query->where('category_id', $request->category);
        }

        $products = $query->paginate(8);

        return ProductResource::collection($products);
    }



    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // ✅ Validasi agar mendukung file upload
        $request->validate([
            'name' => 'required|string|max:150',
            'description' => 'nullable|string',
            'category_id' => 'required|exists:categories,category_id',
            'price' => 'required|numeric',
            'stock' => 'required|integer',
            'img' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        // ✅ Simpan file gambar ke storage
        $imagePath = null;
        if ($request->hasFile('img')) {
            $imagePath = $request->file('img')->store('products', 'public');
        }

        // Create product
        $product = Product::create([
            'name' => $request->name,
            'description' => $request->description,
            'category_id' => $request->category_id,
            'price' => $request->price,
            'stock' => $request->stock,
            'img' => $imagePath,
            'slug' => Str::slug($request->name),
        ]);

        return new ProductResource($product);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $product = Product::with('category')->findOrFail($id);
        return new ProductResource($product);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $product = Product::findOrFail($id);

        // ✅ Validasi sama seperti store()
        $request->validate([
            'name' => 'required|string|max:150',
            'description' => 'nullable|string',
            'category_id' => 'required|exists:categories,category_id',
            'price' => 'required|numeric',
            'stock' => 'required|integer',
            'img' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        // ✅ Cek apakah ada file baru
        $imagePath = $product->img;
        if ($request->hasFile('img')) {
            $imagePath = $request->file('img')->store('products', 'public');
            $product->img = $imagePath;
        }

        // Update product
        $product->update([
            'name' => $request->name,
            'description' => $request->description,
            'category_id' => $request->category_id,
            'price' => $request->price,
            'stock' => $request->stock,
            'img' => $imagePath,
            'slug' => Str::slug($request->name),
        ]);

        return new ProductResource($product);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $product = Product::find($id);

        if ($product) {
            $product->delete();
            return response()->json(['message' => 'Product deleted successfully']);
        }

        return response()->json(['message' => 'Product not found'], 404);
    }
}
