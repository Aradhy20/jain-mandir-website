<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Facades\Storage;

class LibraryBook extends Model
{
    use HasFactory;

    public const ACCESS_MODES = [
        'authorized_pdf',
        'external_link_only',
        'metadata_only',
    ];

    public const PERMISSION_STATUSES = [
        'authorized',
        'external_repository',
        'metadata_only',
        'pending_review',
        'restricted',
        'unverified',
    ];

    public const STATUSES = [
        'published',
        'draft',
        'archived',
    ];

    protected $fillable = [
        'category_id',
        'slug',
        'bibliography_number',
        'hindi_title',
        'english_title',
        'transliteration',
        'alternative_title',
        'author',
        'category',
        'language',
        'volume_part',
        'pages_count',
        'publisher',
        'publication_year',
        'isbn_or_code',
        'description',
        'bibliography_source_url',
        'digital_catalogue_url',
        'cover_image_url',
        'is_cover_placeholder',
        'access_mode',
        'permission_status',
        'rights_holder',
        'license_type',
        'attribution',
        'verification_status',
        'verified_by_admin_id',
        'permission_verified_at',
        'protected_pdf_path',
        'pdf_file_size',
        'pdf_original_filename',
        'edition_group',
        'related_book_ids',
        'status',
        'is_featured',
        'display_order',
        'view_count',
    ];

    /**
     * Never expose private filesystem paths or internal file names in public JSON responses.
     */
    protected $hidden = [
        'protected_pdf_path',
        'pdf_original_filename',
    ];

    protected $appends = [
        'can_read_online',
        'can_download',
        'has_pdf',
    ];

    protected function casts(): array
    {
        return [
            'bibliography_number' => 'integer',
            'pages_count' => 'integer',
            'publication_year' => 'integer',
            'is_cover_placeholder' => 'boolean',
            'permission_verified_at' => 'datetime',
            'pdf_file_size' => 'integer',
            'related_book_ids' => 'array',
            'is_featured' => 'boolean',
            'display_order' => 'integer',
            'view_count' => 'integer',
        ];
    }

    public function categoryRecord(): BelongsTo
    {
        return $this->belongsTo(LibraryCategory::class, 'category_id');
    }

    public function verifiedByAdmin(): BelongsTo
    {
        return $this->belongsTo(User::class, 'verified_by_admin_id');
    }

    public function scopePublished($query)
    {
        return $query->where('status', 'published');
    }

    /**
     * Only published records with verified admin authorization and an existing private PDF file
     * may expose online reading and download endpoints.
     */
    public function hasAuthorizedPdfFile(): bool
    {
        if ($this->access_mode !== 'authorized_pdf') {
            return false;
        }

        if ($this->permission_status !== 'authorized') {
            return false;
        }

        if (empty($this->protected_pdf_path)) {
            return false;
        }

        return Storage::disk('local')->exists($this->protected_pdf_path);
    }

    public function getHasPdfAttribute(): bool
    {
        return $this->status === 'published' && $this->hasAuthorizedPdfFile();
    }

    public function getCanReadOnlineAttribute(): bool
    {
        return $this->status === 'published' && $this->hasAuthorizedPdfFile();
    }

    public function getCanDownloadAttribute(): bool
    {
        return $this->status === 'published' && $this->hasAuthorizedPdfFile();
    }
}
