<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Faq;
use App\Models\AdminActivityLog;
use Illuminate\Http\Request;

class FaqController extends Controller
{
    public function index(Request $request)
    {
        $query = Faq::query();

        $user = auth('sanctum')->user();
        if (! ($user && $user->isAdmin())) {
            $query->where('is_published', true);
        }

        if ($request->filled('category')) {
            $query->where('category', $request->category);
        }

        return $query->orderBy('display_order', 'asc')->get();
    }

    public function show(Faq $faq)
    {
        return response()->json($faq);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'question' => 'required|string|min:3|max:500',
            'answer' => 'required|string|max:5000',
            'category' => 'nullable|string|max:100',
            'display_order' => 'nullable|integer',
            'is_published' => 'nullable|boolean',
        ]);

        $faq = Faq::create($validated);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'create',
            'module' => 'faqs',
            'description' => "Added FAQ: {$faq->question}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json($faq, 201);
    }

    public function update(Request $request, Faq $faq)
    {
        $validated = $request->validate([
            'question' => 'required|string|min:3|max:500',
            'answer' => 'required|string|max:5000',
            'category' => 'nullable|string|max:100',
            'display_order' => 'nullable|integer',
            'is_published' => 'nullable|boolean',
        ]);

        $faq->update($validated);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'update',
            'module' => 'faqs',
            'description' => "Updated FAQ: {$faq->question}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json($faq);
    }

    public function destroy(Request $request, Faq $faq)
    {
        $q = $faq->question;
        $faq->delete();

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'delete',
            'module' => 'faqs',
            'description' => "Deleted FAQ: {$q}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json(['message' => 'FAQ deleted successfully']);
    }
}
