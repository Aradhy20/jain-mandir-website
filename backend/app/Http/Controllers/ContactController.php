<?php

namespace App\Http\Controllers;

use App\Models\AdminActivityLog;
use App\Models\ContactSubmission;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    public function submit(Request $request)
    {
        // Honeypot spam guard: bots often fill hidden 'website' field
        if ($request->filled('website')) {
            return response()->json(['message' => 'Submission successful'], 201);
        }

        $validated = $request->validate([
            'name' => 'required|string|min:2|max:100',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|min:7|max:20',
            'visitors_count' => 'nullable|integer|min:1|max:500',
            'visit_date' => 'nullable|date|after_or_equal:today',
            'visit_purpose' => 'nullable|string|max:120',
            'message' => 'required|string|min:5|max:5000',
        ]);

        $validated['name'] = strip_tags(trim($validated['name']));
        $validated['message'] = strip_tags(trim($validated['message']));
        if (isset($validated['phone'])) {
            $validated['phone'] = strip_tags(trim($validated['phone']));
        }
        if (isset($validated['visit_purpose'])) {
            $validated['visit_purpose'] = strip_tags(trim($validated['visit_purpose']));
        }
        $validated['status'] = 'new';

        $submission = ContactSubmission::create($validated);

        // Best-effort notification to official office email when mail driver is configured
        try {
            if (config('mail.default') && config('mail.default') !== 'log' && config('mail.default') !== 'array') {
                $body = "New Pilgrim Enquiry (#{$submission->id})\n"
                    . "Name: {$submission->name}\n"
                    . "Email: {$submission->email}\n"
                    . "Phone: " . ($submission->phone ?? 'N/A') . "\n"
                    . "Visitors: " . ($submission->visitors_count ?? 'N/A') . "\n"
                    . "Expected Date: " . ($submission->visit_date ?? 'N/A') . "\n"
                    . "Purpose: " . ($submission->visit_purpose ?? 'General Enquiry') . "\n\n"
                    . "Message:\n{$submission->message}";

                Mail::raw($body, function ($mail) use ($submission) {
                    $mail->to('jambudweeptirth@gmail.com')
                        ->replyTo($submission->email, $submission->name)
                        ->subject("Jambudweep Enquiry from {$submission->name}");
                });
            }
        } catch (\Throwable $e) {
            Log::warning('Enquiry email notification skipped: ' . $e->getMessage());
        }

        return response()->json([
            'message' => 'Submission successful',
            'id' => $submission->id,
        ], 201);
    }

    public function index(Request $request)
    {
        $query = ContactSubmission::query();

        if ($request->filled('status') && $request->query('status') !== 'all') {
            $query->where('status', $request->query('status'));
        }

        if ($request->filled('search')) {
            $term = '%' . str_replace(['%', '_'], ['\\%', '\\_'], $request->query('search')) . '%';
            $query->where(function ($q) use ($term) {
                $q->where('name', 'like', $term)
                  ->orWhere('email', 'like', $term)
                  ->orWhere('phone', 'like', $term)
                  ->orWhere('visit_purpose', 'like', $term)
                  ->orWhere('message', 'like', $term);
            });
        }

        return response()->json($query->orderBy('created_at', 'desc')->get());
    }

    public function updateStatus(Request $request, ContactSubmission $contactSubmission)
    {
        $validated = $request->validate([
            'status' => 'required|string|in:new,in_review,responded,archived',
            'admin_notes' => 'nullable|string|max:2000',
        ]);

        if (isset($validated['admin_notes'])) {
            $validated['admin_notes'] = strip_tags(trim($validated['admin_notes']));
        }

        $contactSubmission->update($validated);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'update',
            'module' => 'enquiries',
            'description' => "Updated enquiry #{$contactSubmission->id} ({$contactSubmission->name}) status to {$validated['status']}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json($contactSubmission);
    }

    public function destroy(Request $request, ContactSubmission $contactSubmission)
    {
        $name = $contactSubmission->name;
        $contactSubmission->delete();

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'delete',
            'module' => 'enquiries',
            'description' => "Deleted enquiry from {$name}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json(['message' => 'Enquiry deleted successfully']);
    }

    public function status()
    {
        try {
            DB::connection()->getPdo();
            $dbHealthy = true;
        } catch (\Throwable $e) {
            $dbHealthy = false;
        }

        return response()->json([
            'status' => $dbHealthy ? 'healthy' : 'degraded',
            'service' => 'Jambudweep API',
            'timestamp' => now()->toIso8601String(),
        ], $dbHealthy ? 200 : 503);
    }
}
