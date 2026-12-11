<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\API\BlogController;
use App\Http\Controllers\API\GalleryController;
use App\Http\Controllers\API\EventController;
use App\Http\Controllers\API\NewsController;
use App\Http\Controllers\API\DevotionalVideoController;
use App\Http\Controllers\API\YouTubeChannelController;
use App\Http\Controllers\API\AnnouncementController;
use App\Http\Controllers\API\HistoricalTimelineController;
use App\Http\Controllers\API\JambudweepLandmarkController;
use App\Http\Controllers\API\FaqController;
use App\Http\Controllers\API\HomepageSectionController;
use App\Http\Controllers\API\DashboardController;
use App\Http\Controllers\API\LibraryController;
use App\Http\Controllers\API\UserManagementController;
use App\Http\Controllers\API\BhajanAudioController;
use App\Http\Controllers\API\SisterSiteController;
use App\Http\Controllers\ContactController;

// Auth Routes with brute force rate limiting
Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:5,1');

// Protected Admin Routes (Requires both Sanctum Token AND Administrator Role)
Route::middleware(['auth:sanctum', 'admin'])->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // Admin Dashboard Stats & Logs
    Route::get('/admin/stats', [DashboardController::class, 'stats']);
    Route::get('/admin/activity-logs', [DashboardController::class, 'activityLogs']);

    // Admin CRUD Routes
    Route::apiResource('blogs', BlogController::class)->except(['index', 'show']);
    Route::apiResource('gallery', GalleryController::class)->except(['index', 'show'])->parameters(['gallery' => 'galleryItem']);
    Route::apiResource('events', EventController::class)->except(['index', 'show']);
    Route::apiResource('news', NewsController::class)->except(['index', 'show'])->parameters(['news' => 'newsItem']);
    Route::apiResource('videos', DevotionalVideoController::class)->except(['index', 'show']);
    Route::post('/videos/lookup-metadata', [DevotionalVideoController::class, 'lookupMetadata']);
    Route::post('/videos/{video}/bhajan-of-the-day', [DevotionalVideoController::class, 'setBhajanOfTheDay']);
    Route::post('/videos/{video}/toggle-status', [DevotionalVideoController::class, 'toggleStatus']);
    Route::post('/videos/{video}/toggle-homepage', [DevotionalVideoController::class, 'toggleHomepage']);
    Route::post('/videos/{video}/toggle-featured', [DevotionalVideoController::class, 'toggleFeatured']);
    Route::post('/videos/{video}/toggle-verified', [DevotionalVideoController::class, 'toggleVerified']);

    // Admin YouTube Channel Integration Routes
    Route::get('/admin/youtube-channel', [YouTubeChannelController::class, 'adminShow']);
    Route::put('/admin/youtube-channel', [YouTubeChannelController::class, 'adminUpdate']);
    Route::post('/admin/youtube-channel/refresh', [YouTubeChannelController::class, 'adminRefresh']);
    Route::post('/admin/youtube-channel/import', [YouTubeChannelController::class, 'adminImportVideo']);
    Route::apiResource('announcements', AnnouncementController::class)->except(['index', 'show']);
    Route::post('/announcements/upload-poster', [AnnouncementController::class, 'uploadPoster']);
    Route::apiResource('timeline', HistoricalTimelineController::class)->except(['index', 'show']);
    Route::apiResource('landmarks', JambudweepLandmarkController::class)->except(['index', 'show']);
    Route::apiResource('faqs', FaqController::class)->except(['index', 'show']);
    Route::apiResource('homepage-sections', HomepageSectionController::class)->only(['index', 'show', 'update'])->parameters(['homepage-sections' => 'homepageSection']);
    Route::post('/homepage-sections/{homepageSection}/toggle', [HomepageSectionController::class, 'toggleVisibility']);

    // Admin Bhajan Audios & Sister Sites
    Route::apiResource('bhajan-audios', BhajanAudioController::class)->except(['index', 'show']);
    Route::post('/bhajan-audios/upload', [BhajanAudioController::class, 'uploadAudio']);
    Route::apiResource('sister-sites', SisterSiteController::class)->except(['index', 'show']);

    // Admin Jain Digital Knowledge Library Routes
    Route::get('/admin/library/books', [LibraryController::class, 'index']);
    Route::post('/library/books', [LibraryController::class, 'store']);
    Route::put('/library/books/{libraryBook}', [LibraryController::class, 'update']);
    Route::delete('/library/books/{libraryBook}', [LibraryController::class, 'destroy']);
    Route::post('/library/books/{libraryBook}/upload-cover', [LibraryController::class, 'uploadCover']);
    Route::post('/library/books/{libraryBook}/upload-pdf', [LibraryController::class, 'uploadPdf']);
    Route::get('/library/books/{libraryBook}/preview-pdf', [LibraryController::class, 'previewPdf']);
    Route::post('/library/import-csv', [LibraryController::class, 'importCsv']);

    // Visitor Enquiries CMS Routes
    Route::get('/admin/enquiries', [ContactController::class, 'index']);
    Route::patch('/admin/enquiries/{contactSubmission}', [ContactController::class, 'updateStatus']);
    Route::delete('/admin/enquiries/{contactSubmission}', [ContactController::class, 'destroy']);
    // Super Admin User Management & System Control Routes
    Route::middleware('super_admin')->group(function () {
        Route::get('/admin/users', [UserManagementController::class, 'index']);
        Route::post('/admin/users', [UserManagementController::class, 'store']);
        Route::put('/admin/users/{user}', [UserManagementController::class, 'update']);
        Route::post('/admin/users/{user}/toggle-access', [UserManagementController::class, 'toggleAccess']);
        Route::post('/admin/users/{user}/revoke-sessions', [UserManagementController::class, 'revokeSessions']);
        Route::delete('/admin/users/{user}', [UserManagementController::class, 'destroy']);
        Route::get('/admin/system/health', [UserManagementController::class, 'systemHealth']);
        Route::post('/admin/system/clear-cache', [UserManagementController::class, 'clearCache']);
    });
});

// Public Content Routes
Route::get('/blogs', [BlogController::class, 'index']);
Route::get('/blogs/{blog}', [BlogController::class, 'show']);
Route::get('/gallery', [GalleryController::class, 'index']);
Route::get('/gallery/{galleryItem}', [GalleryController::class, 'show']);
Route::get('/events', [EventController::class, 'index']);
Route::get('/events/{event}', [EventController::class, 'show']);
Route::get('/news', [NewsController::class, 'index']);
Route::get('/news/{newsItem}', [NewsController::class, 'show']);

// Public Devotional Video & Bhajan Routes
Route::get('/videos', [DevotionalVideoController::class, 'index']);
Route::get('/videos/featured-bhajan', [DevotionalVideoController::class, 'featuredBhajan']);
Route::get('/videos/featured-devotion', [DevotionalVideoController::class, 'featuredBhajan']);
Route::get('/videos/pravachans', [DevotionalVideoController::class, 'pravachans']);
Route::get('/videos/{video}', [DevotionalVideoController::class, 'show']);
Route::get('/youtube-channel', [YouTubeChannelController::class, 'publicShow']);

// Public Announcements & Heritage Routes
Route::get('/announcements', [AnnouncementController::class, 'index']);
Route::get('/bhajan-audios', [BhajanAudioController::class, 'index']);
Route::get('/bhajan-audios/{bhajanAudio}', [BhajanAudioController::class, 'show']);
Route::get('/sister-sites', [SisterSiteController::class, 'index']);
Route::get('/sister-sites/{idOrSlug}', [SisterSiteController::class, 'show']);
Route::get('/timeline', [HistoricalTimelineController::class, 'index']);
Route::get('/landmarks', [JambudweepLandmarkController::class, 'index']);
Route::get('/landmarks/{idOrSlug}', [JambudweepLandmarkController::class, 'show']);
Route::get('/faqs', [FaqController::class, 'index']);
Route::get('/homepage-sections', [HomepageSectionController::class, 'index']);

// Public Jain Digital Knowledge Library Routes
Route::get('/library/categories', [LibraryController::class, 'categories']);
Route::get('/library/covers/{filename}', [LibraryController::class, 'showCover']);
Route::get('/library/books', [LibraryController::class, 'index']);
Route::get('/library/books/{slug}/pdf', [LibraryController::class, 'streamPdf']);
Route::get('/library/books/{slug}/download', [LibraryController::class, 'downloadPdf']);
Route::get('/library/books/{slug}', [LibraryController::class, 'show']);

// Public Utility Routes
Route::post('/contact', [ContactController::class, 'submit'])->middleware('throttle:3,1');
Route::get('/status', [ContactController::class, 'status']);
