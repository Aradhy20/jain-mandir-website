<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\AdminActivityLog;
use App\Models\LibraryBook;
use App\Models\LibraryCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class LibraryController extends Controller
{
    /**
     * Public listing of all 12 library categories with published counts + archive summary stats.
     */
    public function categories()
    {
        $categories = LibraryCategory::withCount([
            'books as published_books_count' => fn ($q) => $q->published(),
        ])
            ->orderBy('display_order', 'asc')
            ->get();

        $publishedQuery = LibraryBook::published();

        $totalPublished = (clone $publishedQuery)->count();
        $encyclopediaQuery = (clone $publishedQuery)
            ->whereNull('digital_catalogue_url')
            ->whereNotNull('bibliography_number');
        $bibliographyEntries = (clone $encyclopediaQuery)
            ->distinct('bibliography_number')
            ->count('bibliography_number');
        $uniqueBibliographyTitles = (clone $encyclopediaQuery)
            ->distinct('hindi_title')
            ->count('hindi_title');
        $externalDigitizedCount = (clone $publishedQuery)
            ->where('access_mode', 'external_link_only')
            ->count();
        $authorizedPdfCount = (clone $publishedQuery)
            ->where('access_mode', 'authorized_pdf')
            ->where('permission_status', 'authorized')
            ->whereNotNull('protected_pdf_path')
            ->count();

        $languages = (clone $publishedQuery)
            ->select('language')
            ->distinct()
            ->orderBy('language')
            ->pluck('language')
            ->filter()
            ->values();

        return response()->json([
            'categories' => $categories,
            'languages' => $languages,
            'summary' => [
                'total_catalog_records' => $totalPublished,
                'bibliography_entries_count' => $bibliographyEntries,
                'unique_bibliography_titles_count' => $uniqueBibliographyTitles,
                'external_digitized_count' => $externalDigitizedCount,
                'authorized_pdf_count' => $authorizedPdfCount,
            ],
        ]);
    }

    /**
     * Public & admin search + filter endpoint for Library Books.
     */
    public function index(Request $request)
    {
        $user = auth('sanctum')->user();
        $isAdmin = $user && $user->isAdmin();

        $query = LibraryBook::query();

        if (! $isAdmin) {
            $query->published();
        } else {
            if ($request->filled('status') && $request->query('status') !== 'all') {
                $query->where('status', $request->query('status'));
            }
            if ($request->filled('permission_status') && $request->query('permission_status') !== 'all') {
                $query->where('permission_status', $request->query('permission_status'));
            }
        }

        if ($request->filled('category') && $request->query('category') !== 'all') {
            $cat = trim((string) $request->query('category'));
            $query->where(function ($q) use ($cat) {
                $q->where('category', $cat)
                    ->orWhereHas('categoryRecord', fn ($cq) => $cq->where('slug', $cat));
            });
        }

        if ($request->filled('language') && $request->query('language') !== 'all') {
            $lang = trim((string) $request->query('language'));
            $query->where('language', 'like', '%' . $this->escapeLike($lang) . '%');
        }

        if ($request->filled('volume_part') && $request->query('volume_part') !== 'all') {
            $vol = trim((string) $request->query('volume_part'));
            $query->where('volume_part', 'like', '%' . $this->escapeLike($vol) . '%');
        }

        if ($request->filled('publisher') && $request->query('publisher') !== 'all') {
            $pub = trim((string) $request->query('publisher'));
            $query->where('publisher', 'like', '%' . $this->escapeLike($pub) . '%');
        }

        if ($request->filled('access_mode') && $request->query('access_mode') !== 'all') {
            $query->where('access_mode', $request->query('access_mode'));
        }

        if ($request->filled('source')) {
            $source = $request->query('source');
            if ($source === 'jainebooks') {
                $query->where('digital_catalogue_url', 'like', '%jainebooks.org%');
            } elseif ($source === 'encyclopedia') {
                $query->whereNull('digital_catalogue_url');
            }
        }

        if ($request->boolean('pdf_available')) {
            $query->where('access_mode', 'authorized_pdf')
                ->where('permission_status', 'authorized')
                ->whereNotNull('protected_pdf_path');
        }

        if ($request->boolean('online_reader')) {
            $query->where(function ($q) {
                $q->where(function ($aq) {
                    $aq->where('access_mode', 'authorized_pdf')
                        ->where('permission_status', 'authorized')
                        ->whereNotNull('protected_pdf_path');
                })->orWhere(function ($eq) {
                    $eq->where('access_mode', 'external_link_only')
                        ->whereNotNull('digital_catalogue_url');
                });
            });
        }

        if ($request->boolean('featured_only')) {
            $query->where('is_featured', true);
        }

        if ($request->filled('search')) {
            $raw = strip_tags(trim((string) $request->query('search')));
            if ($raw !== '') {
                $term = '%' . $this->escapeLike($raw) . '%';
                $numeric = ctype_digit(ltrim($raw, '#')) ? (int) ltrim($raw, '#') : null;
                $query->where(function ($q) use ($term, $numeric) {
                    $q->where('hindi_title', 'like', $term)
                        ->orWhere('english_title', 'like', $term)
                        ->orWhere('transliteration', 'like', $term)
                        ->orWhere('alternative_title', 'like', $term)
                        ->orWhere('author', 'like', $term)
                        ->orWhere('category', 'like', $term)
                        ->orWhere('publisher', 'like', $term)
                        ->orWhere('description', 'like', $term);
                    if ($numeric !== null && $numeric > 0) {
                        $q->orWhere('bibliography_number', $numeric);
                    }
                });
            }
        }

        $sort = $request->query('sort', 'bibliography');
        match ($sort) {
            'featured' => $query->orderByDesc('is_featured')->orderBy('display_order')->orderBy('id'),
            'popular' => $query->orderByDesc('view_count')->orderByDesc('is_featured')->orderBy('id'),
            'title' => $query->orderBy('english_title')->orderBy('id'),
            'newest' => $query->orderByDesc('created_at')->orderByDesc('id'),
            default => $query->orderByRaw('COALESCE(bibliography_number, 9999) asc')->orderBy('display_order')->orderBy('id'),
        };

        if ($request->has('paginate') && ! $request->boolean('paginate')) {
            return response()->json($query->limit(250)->get());
        }

        $perPage = max(1, min(100, $request->integer('per_page', 24)));

        return response()->json($query->paginate($perPage));
    }

    /**
     * Public book detail by slug (or admin lookup by ID/slug).
     */
    public function show(Request $request, string $slug)
    {
        $user = auth('sanctum')->user();
        $isAdmin = $user && $user->isAdmin();

        $book = is_numeric($slug) && $isAdmin
            ? LibraryBook::findOrFail((int) $slug)
            : LibraryBook::where('slug', $slug)->firstOrFail();

        if (! $isAdmin && $book->status !== 'published') {
            abort(404);
        }

        if (! $isAdmin && $book->status === 'published') {
            LibraryBook::whereKey($book->id)->increment('view_count');
            $book->refresh();
        }

        // Gather related published works (same edition_group, explicit related IDs, or same category)
        $normalizeWorkKey = static function (LibraryBook $item): string {
            $raw = strtolower(($item->english_title ?? '') . '|' . ($item->volume_part ?? ''));
            return preg_replace('/[^a-z0-9]/', '', $raw) ?: (string) $item->id;
        };

        $currentKey = $normalizeWorkKey($book);
        $currentPrefix = preg_replace('/-part-\d+$/', '', (string) $book->slug);

        $relatedQuery = LibraryBook::published()->where('id', '!=', $book->id);
        $related = collect();
        $seenKeys = [$currentKey => true];

        if ($book->edition_group) {
            $groupItems = (clone $relatedQuery)
                ->where('edition_group', $book->edition_group)
                ->orderBy('bibliography_number')
                ->orderBy('id')
                ->get()
                ->sortByDesc(fn (LibraryBook $item) => str_starts_with((string) $item->slug, $currentPrefix) ? 1 : 0);

            foreach ($groupItems as $item) {
                $key = $normalizeWorkKey($item);
                if (! isset($seenKeys[$key])) {
                    $seenKeys[$key] = true;
                    $related->push($item);
                    if ($related->count() >= 6) {
                        break;
                    }
                }
            }
        }

        if ($related->count() < 6) {
            $excludeIds = $related->pluck('id')->push($book->id)->all();
            $more = LibraryBook::published()
                ->whereNotIn('id', $excludeIds)
                ->where('category', $book->category)
                ->orderByDesc('is_featured')
                ->orderBy('bibliography_number')
                ->limit(18)
                ->get();

            foreach ($more as $item) {
                $key = $normalizeWorkKey($item);
                if (! isset($seenKeys[$key])) {
                    $seenKeys[$key] = true;
                    $related->push($item);
                    if ($related->count() >= 6) {
                        break;
                    }
                }
            }
        }

        return response()->json([
            'book' => $book,
            'related' => $related->values(),
        ]);
    }

    /**
     * Publicly serve admin-uploaded safe library book cover images without exposing disk layout.
     */
    public function showCover(string $filename)
    {
        $safe = basename($filename);
        if (! preg_match('/^[A-Za-z0-9._-]+$/', $safe)) {
            abort(404);
        }

        $relative = 'library/covers/' . $safe;
        if (! Storage::disk('public')->exists($relative)) {
            abort(404);
        }

        return response()->file(Storage::disk('public')->path($relative), [
            'X-Content-Type-Options' => 'nosniff',
            'Cache-Control' => 'public, max-age=86400',
        ]);
    }

    /**
     * Secure inline PDF stream — strictly gated on published + authorized + local file present.
     */
    public function streamPdf(string $slug)
    {
        $book = $this->resolveAuthorizedPdfBook($slug);
        $fullPath = $this->resolveSafeLocalPath($book->protected_pdf_path);

        return response()->file($fullPath, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'inline; filename="' . $this->safeDownloadFilename($book) . '"',
            'X-Content-Type-Options' => 'nosniff',
            'Cache-Control' => 'private, max-age=3600',
        ]);
    }

    /**
     * Secure PDF download — strictly gated on published + authorized + local file present.
     */
    public function downloadPdf(string $slug)
    {
        $book = $this->resolveAuthorizedPdfBook($slug);
        $fullPath = $this->resolveSafeLocalPath($book->protected_pdf_path);

        return response()->download($fullPath, $this->safeDownloadFilename($book), [
            'Content-Type' => 'application/pdf',
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }

    /**
     * Admin create book record with strict rights validation.
     */
    public function store(Request $request)
    {
        $validated = $this->validateBookInput($request);
        $this->enforceRightsGate($validated);

        $slug = Str::slug($validated['english_title'] ?: $validated['hindi_title']);
        if ($slug === '' || LibraryBook::where('slug', $slug)->exists()) {
            $slug = ($slug ?: 'book') . '-' . Str::lower(Str::random(6));
        }

        $validated['slug'] = $slug;
        $validated['category_id'] = $this->resolveCategoryId($validated['category']);

        if (($validated['permission_status'] ?? 'unverified') === 'authorized') {
            $validated['verified_by_admin_id'] = auth('sanctum')->id();
            $validated['permission_verified_at'] = now();
        }

        $book = LibraryBook::create($validated);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'create',
            'module' => 'library_books',
            'description' => "Created library book: {$book->english_title} ({$book->access_mode})",
            'ip_address' => $request->ip(),
        ]);

        return response()->json($book, 201);
    }

    /**
     * Admin update book record with strict rights validation.
     */
    public function update(Request $request, LibraryBook $libraryBook)
    {
        $validated = $this->validateBookInput($request, true);

        $mergedAccess = $validated['access_mode'] ?? $libraryBook->access_mode;
        $mergedPerm = $validated['permission_status'] ?? $libraryBook->permission_status;
        $mergedUrl = array_key_exists('digital_catalogue_url', $validated)
            ? $validated['digital_catalogue_url']
            : $libraryBook->digital_catalogue_url;

        $this->enforceRightsGate([
            'access_mode' => $mergedAccess,
            'permission_status' => $mergedPerm,
            'digital_catalogue_url' => $mergedUrl,
            'rights_holder' => $validated['rights_holder'] ?? $libraryBook->rights_holder,
            'license_type' => $validated['license_type'] ?? $libraryBook->license_type,
        ]);

        if (isset($validated['category'])) {
            $validated['category_id'] = $this->resolveCategoryId($validated['category']);
        }

        if (($validated['permission_status'] ?? null) === 'authorized' && $libraryBook->permission_status !== 'authorized') {
            $validated['verified_by_admin_id'] = auth('sanctum')->id();
            $validated['permission_verified_at'] = now();
        }

        $libraryBook->update($validated);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'update',
            'module' => 'library_books',
            'description' => "Updated library book #{$libraryBook->id}: {$libraryBook->english_title}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json($libraryBook->fresh());
    }

    /**
     * Admin delete or archive book record (cleans up private PDF if deleted).
     */
    public function destroy(Request $request, LibraryBook $libraryBook)
    {
        $title = $libraryBook->english_title ?: $libraryBook->hindi_title;

        if ($request->boolean('archive_only')) {
            $libraryBook->update(['status' => 'archived']);
            $action = 'archive';
        } else {
            if ($libraryBook->protected_pdf_path && Storage::disk('local')->exists($libraryBook->protected_pdf_path)) {
                Storage::disk('local')->delete($libraryBook->protected_pdf_path);
            }
            $libraryBook->delete();
            $action = 'delete';
        }

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => $action,
            'module' => 'library_books',
            'description' => ucfirst($action) . "d library book: {$title}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json(['message' => 'Library record ' . $action . 'd successfully.']);
    }

    /**
     * Admin upload safe non-SVG cover image (jpg/png/webp).
     */
    public function uploadCover(Request $request, LibraryBook $libraryBook)
    {
        $request->validate([
            'cover' => 'required|file|mimes:jpg,jpeg,png,webp|max:5120',
        ]);

        $path = Storage::disk('public')->putFile('library/covers', $request->file('cover'));
        $filename = basename($path);
        $libraryBook->update([
            'cover_image_url' => '/api/library/covers/' . $filename,
            'is_cover_placeholder' => false,
        ]);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'upload_cover',
            'module' => 'library_books',
            'description' => "Uploaded cover image for book #{$libraryBook->id}: {$libraryBook->english_title}",
            'ip_address' => $request->ip(),
        ]);

        return response()->json($libraryBook->fresh());
    }

    /**
     * Admin upload verified PDF to private disk (`storage/app/private/library_pdfs`).
     * Validates %PDF- magic header and never enables download unless rights are explicitly verified.
     */
    public function uploadPdf(Request $request, LibraryBook $libraryBook)
    {
        $request->validate([
            'pdf' => 'required|file|mimetypes:application/pdf|mimes:pdf|max:51200',
            'rights_holder' => 'nullable|string|max:255',
            'license_type' => 'nullable|string|max:255',
            'attribution' => 'nullable|string|max:255',
            'authorize_now' => 'nullable|boolean',
        ]);

        $file = $request->file('pdf');
        $header = file_get_contents($file->getRealPath(), false, null, 0, 5);
        if (! is_string($header) || ! str_starts_with($header, '%PDF-')) {
            return response()->json([
                'message' => 'Uploaded file failed PDF magic-byte signature verification.',
                'errors' => ['pdf' => ['File must be a genuine PDF document starting with %PDF-.']],
            ], 422);
        }

        if ($libraryBook->protected_pdf_path && Storage::disk('local')->exists($libraryBook->protected_pdf_path)) {
            Storage::disk('local')->delete($libraryBook->protected_pdf_path);
        }

        $storedPath = Storage::disk('local')->putFile('library_pdfs', $file);
        $authorizeNow = $request->boolean('authorize_now');

        $rightsHolder = trim(strip_tags((string) ($request->input('rights_holder') ?: $libraryBook->rights_holder)));
        $licenseType = trim(strip_tags((string) ($request->input('license_type') ?: $libraryBook->license_type)));
        $attribution = trim(strip_tags((string) ($request->input('attribution') ?: $libraryBook->attribution)));

        if ($authorizeNow && ($rightsHolder === '' || $licenseType === '')) {
            // Quarantine PDF in private storage without enabling public access
            $authorizeNow = false;
        }

        $updates = [
            'protected_pdf_path' => $storedPath,
            'pdf_file_size' => $file->getSize(),
            'pdf_original_filename' => basename((string) $file->getClientOriginalName()),
            'rights_holder' => $rightsHolder ?: $libraryBook->rights_holder,
            'license_type' => $licenseType ?: $libraryBook->license_type,
            'attribution' => $attribution ?: $libraryBook->attribution,
        ];

        if ($authorizeNow) {
            $updates['permission_status'] = 'authorized';
            $updates['access_mode'] = 'authorized_pdf';
            $updates['verification_status'] = 'verified_authorized_pdf';
            $updates['verified_by_admin_id'] = auth('sanctum')->id();
            $updates['permission_verified_at'] = now();
        } else {
            $updates['permission_status'] = 'pending_review';
            $updates['access_mode'] = 'metadata_only';
        }

        $libraryBook->update($updates);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'upload_pdf',
            'module' => 'library_books',
            'description' => "Uploaded private PDF for #{$libraryBook->id} (authorized=" . ($authorizeNow ? 'yes' : 'pending') . ')',
            'ip_address' => $request->ip(),
        ]);

        return response()->json($libraryBook->fresh());
    }

    /**
     * Admin-only preview of a book's private PDF regardless of draft status.
     */
    public function previewPdf(LibraryBook $libraryBook)
    {
        if (! $libraryBook->protected_pdf_path || ! Storage::disk('local')->exists($libraryBook->protected_pdf_path)) {
            abort(404, 'No private PDF uploaded for this record.');
        }

        $fullPath = $this->resolveSafeLocalPath($libraryBook->protected_pdf_path);

        return response()->file($fullPath, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'inline; filename="' . $this->safeDownloadFilename($libraryBook) . '"',
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }

    /**
     * Admin bulk bibliography CSV import.
     * Enforces safe rights defaults: never marks bulk CSV imports as local `authorized_pdf`.
     */
    public function importCsv(Request $request)
    {
        $request->validate([
            'csv' => 'required|file|mimes:csv,txt|max:4096',
        ]);

        $handle = fopen($request->file('csv')->getRealPath(), 'rb');
        if (! $handle) {
            return response()->json(['message' => 'Could not read CSV file.'], 422);
        }

        $headers = fgetcsv($handle);
        if (! is_array($headers) || empty($headers)) {
            fclose($handle);
            return response()->json(['message' => 'CSV header row is missing.'], 422);
        }

        $normalizedHeaders = array_map(fn ($h) => Str::snake(trim((string) preg_replace('/^\xEF\xBB\xBF/', '', (string) $h))), $headers);

        $created = 0;
        $updated = 0;
        $skipped = 0;

        while (($row = fgetcsv($handle)) !== false) {
            if (count($row) !== count($normalizedHeaders)) {
                $skipped++;
                continue;
            }
            $data = array_combine($normalizedHeaders, $row);
            $hindi = trim(strip_tags((string) ($data['hindi_title'] ?? '')));
            $english = trim(strip_tags((string) ($data['english_title'] ?? '')));

            if ($hindi === '' && $english === '') {
                $skipped++;
                continue;
            }

            $titleForSlug = $english !== '' ? $english : $hindi;
            $slug = trim((string) ($data['slug'] ?? ''));
            if ($slug === '') {
                $slug = Str::slug($titleForSlug) ?: ('import-' . Str::lower(Str::random(6)));
            }

            $category = trim(strip_tags((string) ($data['category'] ?? 'Other Publications')));
            $categoryRecord = LibraryCategory::where('name', $category)->first();
            if (! $categoryRecord) {
                $category = 'Other Publications';
                $categoryRecord = LibraryCategory::where('name', $category)->first();
            }

            $externalUrl = trim((string) ($data['digital_catalogue_url'] ?? ''));
            $hasValidExternalUrl = $externalUrl !== ''
                && filter_var($externalUrl, FILTER_VALIDATE_URL)
                && in_array(parse_url($externalUrl, PHP_URL_SCHEME), ['http', 'https'], true);

            // Never allow CSV bulk import to auto-authorize local PDFs
            $accessMode = $hasValidExternalUrl ? 'external_link_only' : 'metadata_only';
            $permissionStatus = $hasValidExternalUrl ? 'external_repository' : 'metadata_only';

            $existing = LibraryBook::where('slug', $slug)->first();
            $payload = [
                'category_id' => $categoryRecord?->id,
                'bibliography_number' => is_numeric($data['bibliography_number'] ?? null) ? (int) $data['bibliography_number'] : null,
                'hindi_title' => $hindi ?: $english,
                'english_title' => $english ?: $hindi,
                'transliteration' => trim(strip_tags((string) ($data['transliteration'] ?? ''))) ?: null,
                'author' => trim(strip_tags((string) ($data['author'] ?? 'Pujya Ganini Pramukh Shri Gyanmati Mataji'))),
                'category' => $category,
                'language' => trim(strip_tags((string) ($data['language'] ?? 'Hindi'))),
                'volume_part' => trim(strip_tags((string) ($data['volume_part'] ?? ''))) ?: null,
                'pages_count' => is_numeric($data['pages_count'] ?? null) ? (int) $data['pages_count'] : null,
                'publisher' => trim(strip_tags((string) ($data['publisher'] ?? 'Veer Gyanoday Granthmala / DJICR Hastinapur'))),
                'description' => trim(strip_tags((string) ($data['description'] ?? ''))) ?: null,
                'bibliography_source_url' => trim((string) ($data['bibliography_source_url'] ?? '')) ?: 'https://encyclopediaofjainism.com/pujya-gyanmati-mataji-granth-suchi/',
                'digital_catalogue_url' => $hasValidExternalUrl ? $externalUrl : null,
                'access_mode' => $existing && $existing->access_mode === 'authorized_pdf' ? 'authorized_pdf' : $accessMode,
                'permission_status' => $existing && $existing->permission_status === 'authorized' ? 'authorized' : $permissionStatus,
                'rights_holder' => trim(strip_tags((string) ($data['rights_holder'] ?? 'Digambar Jain Institute of Cosmographic Research (Hastinapur)'))),
                'license_type' => trim(strip_tags((string) ($data['license_type'] ?? 'Bibliographic Metadata Record'))),
                'attribution' => trim(strip_tags((string) ($data['attribution'] ?? 'Admin CSV Bibliography Import'))),
                'status' => 'published',
            ];

            if ($existing) {
                $existing->update($payload);
                $updated++;
            } else {
                $payload['slug'] = $slug;
                $payload['is_cover_placeholder'] = true;
                LibraryBook::create($payload);
                $created++;
            }
        }

        fclose($handle);

        AdminActivityLog::create([
            'user_id' => auth('sanctum')->id(),
            'action' => 'import_csv',
            'module' => 'library_books',
            'description' => "CSV bibliography import: {$created} created, {$updated} updated, {$skipped} skipped.",
            'ip_address' => $request->ip(),
        ]);

        return response()->json([
            'created' => $created,
            'updated' => $updated,
            'skipped' => $skipped,
        ]);
    }

    private function resolveAuthorizedPdfBook(string $slug): LibraryBook
    {
        $book = LibraryBook::where('slug', $slug)->firstOrFail();

        if ($book->status !== 'published') {
            abort(404);
        }

        if ($book->access_mode !== 'authorized_pdf' || $book->permission_status !== 'authorized') {
            abort(403, 'Unauthorized: local PDF reading and download are restricted to verified authorized publications.');
        }

        if (! $book->protected_pdf_path || ! Storage::disk('local')->exists($book->protected_pdf_path)) {
            abort(404, 'Authorized PDF file is missing on server.');
        }

        return $book;
    }

    private function resolveSafeLocalPath(string $relativePath): string
    {
        $root = realpath(Storage::disk('local')->path(''));
        $full = realpath(Storage::disk('local')->path($relativePath));

        if (! $root || ! $full || ! str_starts_with($full, $root . DIRECTORY_SEPARATOR)) {
            abort(403, 'Invalid private file path.');
        }

        return $full;
    }

    private function safeDownloadFilename(LibraryBook $book): string
    {
        $base = Str::slug($book->english_title ?: $book->slug);
        return ($base !== '' ? $base : 'gyanmati-mataji-grantha') . '.pdf';
    }

    private function resolveCategoryId(string $categoryName): ?int
    {
        return LibraryCategory::where('name', $categoryName)->value('id')
            ?? LibraryCategory::where('name', 'Other Publications')->value('id');
    }

    private function escapeLike(string $value): string
    {
        return str_replace(['\\', '%', '_'], ['\\\\', '\\%', '\\_'], $value);
    }

    private function validateBookInput(Request $request, bool $isUpdate = false): array
    {
        $req = $isUpdate ? 'sometimes' : 'required';

        $validated = $request->validate([
            'bibliography_number' => 'nullable|integer|min:1|max:5000',
            'hindi_title' => "{$req}|string|min:1|max:255",
            'english_title' => "{$req}|string|min:1|max:255",
            'transliteration' => 'nullable|string|max:255',
            'alternative_title' => 'nullable|string|max:255',
            'author' => 'nullable|string|max:255',
            'category' => [$req, 'string', Rule::exists('library_categories', 'name')],
            'language' => 'nullable|string|max:100',
            'volume_part' => 'nullable|string|max:100',
            'pages_count' => 'nullable|integer|min:1|max:20000',
            'publisher' => 'nullable|string|max:255',
            'publication_year' => 'nullable|integer|min:1950|max:2100',
            'isbn_or_code' => 'nullable|string|max:100',
            'description' => 'nullable|string|max:10000',
            'bibliography_source_url' => 'nullable|url|max:2048',
            'digital_catalogue_url' => 'nullable|url|max:2048',
            'cover_image_url' => [
                'nullable',
                'string',
                'max:2048',
                function ($attribute, $value, $fail) {
                    if ($value === null || $value === '') {
                        return;
                    }
                    if (str_starts_with($value, '/')) {
                        return;
                    }
                    if (! filter_var($value, FILTER_VALIDATE_URL) || ! in_array(parse_url($value, PHP_URL_SCHEME), ['http', 'https'], true)) {
                        $fail('Cover image URL must use https://, http://, or a local / path.');
                    }
                },
            ],
            'is_cover_placeholder' => 'nullable|boolean',
            'access_mode' => ['nullable', Rule::in(LibraryBook::ACCESS_MODES)],
            'permission_status' => ['nullable', Rule::in(LibraryBook::PERMISSION_STATUSES)],
            'rights_holder' => 'nullable|string|max:255',
            'license_type' => 'nullable|string|max:255',
            'attribution' => 'nullable|string|max:255',
            'edition_group' => 'nullable|string|max:120',
            'related_book_ids' => 'nullable|array',
            'related_book_ids.*' => 'integer|exists:library_books,id',
            'status' => ['nullable', Rule::in(LibraryBook::STATUSES)],
            'is_featured' => 'nullable|boolean',
            'display_order' => 'nullable|integer',
        ]);

        foreach ([
            'hindi_title', 'english_title', 'transliteration', 'alternative_title',
            'author', 'language', 'volume_part', 'publisher', 'description',
            'rights_holder', 'license_type', 'attribution',
        ] as $textField) {
            if (array_key_exists($textField, $validated) && is_string($validated[$textField])) {
                $validated[$textField] = strip_tags(trim($validated[$textField]));
            }
        }

        return $validated;
    }

    private function enforceRightsGate(array $data): void
    {
        $accessMode = $data['access_mode'] ?? 'metadata_only';
        $permissionStatus = $data['permission_status'] ?? 'unverified';

        if ($accessMode === 'authorized_pdf') {
            if ($permissionStatus !== 'authorized' || empty($data['rights_holder']) || empty($data['license_type'])) {
                abort(response()->json([
                    'message' => 'Rights verification required before enabling authorized_pdf access mode.',
                    'errors' => [
                        'access_mode' => ['Authorized PDF mode requires permission_status=authorized, rights_holder, and license_type.'],
                    ],
                ], 422));
            }
        }

        if ($accessMode === 'external_link_only' && empty($data['digital_catalogue_url'])) {
            abort(response()->json([
                'message' => 'External reading link requires digital_catalogue_url.',
                'errors' => [
                    'digital_catalogue_url' => ['A verified external URL is required for external_link_only mode.'],
                ],
            ], 422));
        }
    }
}
