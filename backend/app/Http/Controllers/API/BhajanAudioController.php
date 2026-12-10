<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\AdminActivityLog;
use App\Models\BhajanAudio;
use Illuminate\Http\Request;

class BhajanAudioController extends Controller
{
    public function index()
    {
        $user = auth('sanctum')->user();
        $isAdmin = $user && $user->isAdmin();

        $query = BhajanAudio::query();
        if (! $isAdmin) {
            $query->published();
        }

        // Newest bhajans first per client requirement
        return $query->orderBy('created_at', 'desc')
                     ->orderBy('sort_order', 'asc')
                     ->get();
    }

    public function show(BhajanAudio $bhajanAudio)
    {
        return response()->json($bhajanAudio);
    }

    public function store(Request $request)
    {
        $validated = $this->validateAudio($request);
        $audio = BhajanAudio::create($validated);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'create',
            'module' => 'bhajan_audios',
            'description' => "Created bhajan audio: {$audio->title}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json($audio, 201);
    }

    public function update(Request $request, BhajanAudio $bhajanAudio)
    {
        $validated = $this->validateAudio($request);
        $bhajanAudio->update($validated);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'update',
            'module' => 'bhajan_audios',
            'description' => "Updated bhajan audio: {$bhajanAudio->title}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json($bhajanAudio);
    }

    public function destroy(Request $request, BhajanAudio $bhajanAudio)
    {
        $title = $bhajanAudio->title;
        $bhajanAudio->delete();

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'delete',
            'module' => 'bhajan_audios',
            'description' => "Deleted bhajan audio: {$title}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json(['message' => 'Bhajan audio deleted successfully']);
    }

    public function uploadAudio(Request $request)
    {
        $request->validate([
            'audio' => 'required|file|mimes:mp3,wav,ogg,m4a,aac|max:30720',
        ]);

        $path = $request->file('audio')->store('bhajans', 'public');
        return response()->json([
            'audio_url' => '/storage/' . $path,
        ]);
    }

    private function validateAudio(Request $request): array
    {
        $safeUrlRule = function ($attribute, $value, $fail) {
            if ($value === null || $value === '') {
                return;
            }
            if (str_starts_with($value, '/')) {
                return;
            }
            if (! filter_var($value, FILTER_VALIDATE_URL) || ! in_array(parse_url($value, PHP_URL_SCHEME), ['http', 'https'], true)) {
                $fail("The {$attribute} must be a valid https:// URL or local / path.");
            }
        };

        $validated = $request->validate([
            'title' => 'required|string|min:2|max:255',
            'title_hi' => 'nullable|string|max:255',
            'artist' => 'nullable|string|max:255',
            'category' => 'nullable|string|max:100',
            'audio_url' => ['required', 'string', 'max:1000', $safeUrlRule],
            'cover_image_url' => ['nullable', 'string', 'max:1000', $safeUrlRule],
            'duration' => 'nullable|string|max:30',
            'lyrics' => 'nullable|string|max:20000',
            'lyrics_hi' => 'nullable|string|max:20000',
            'is_published' => 'nullable|boolean',
            'sort_order' => 'nullable|integer',
        ]);

        foreach (['title', 'title_hi', 'artist', 'category', 'duration', 'lyrics', 'lyrics_hi'] as $field) {
            if (isset($validated[$field]) && is_string($validated[$field])) {
                $validated[$field] = strip_tags(trim($validated[$field]));
            }
        }

        return $validated;
    }
}
