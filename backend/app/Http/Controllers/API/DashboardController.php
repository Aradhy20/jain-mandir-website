<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\AdminActivityLog;
use App\Models\Announcement;
use App\Models\Blog;
use App\Models\DevotionalVideo;
use App\Models\Event;
use App\Models\Faq;
use App\Models\GalleryItem;
use App\Models\HistoricalTimeline;
use App\Models\JambudweepLandmark;
use App\Models\LibraryBook;
use App\Models\NewsItem;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function stats(Request $request)
    {
        $stats = [
            'total_videos' => DevotionalVideo::count(),
            'total_bhajans' => DevotionalVideo::whereIn('category', ['Jain Bhajan', 'Bhajan by Gyanmati Mataji', 'Jain Stavan'])->count(),
            'total_pravachans' => DevotionalVideo::whereIn('category', ['Pravachan', 'Spiritual Discourse'])->count(),
            'total_announcements' => Announcement::count(),
            'active_announcements' => Announcement::published()->count(),
            'total_events' => Event::count(),
            'total_gallery' => GalleryItem::count(),
            'total_news' => NewsItem::count(),
            'total_blogs' => Blog::count(),
            'total_timeline' => HistoricalTimeline::count(),
            'total_landmarks' => JambudweepLandmark::count(),
            'total_tour_landmarks' => JambudweepLandmark::where('tour_enabled', true)->count(),
            'total_faqs' => Faq::count(),
            'total_library_books' => LibraryBook::count(),
            'total_published_books' => LibraryBook::published()->count(),
            'total_external_ebooks' => LibraryBook::where('access_mode', 'external_link_only')->count(),
            'total_authorized_pdfs' => LibraryBook::published()
                ->where('access_mode', 'authorized_pdf')
                ->where('permission_status', 'authorized')
                ->whereNotNull('protected_pdf_path')
                ->count(),
        ];

        $recentVideos = DevotionalVideo::orderBy('created_at', 'desc')->take(5)->get();
        $recentAnnouncements = Announcement::orderBy('created_at', 'desc')->take(5)->get();
        $recentLogs = AdminActivityLog::with('user:id,name,email')->orderBy('created_at', 'desc')->take(10)->get();

        return response()->json([
            'stats' => $stats,
            'recent_videos' => $recentVideos,
            'recent_announcements' => $recentAnnouncements,
            'recent_logs' => $recentLogs,
        ]);
    }

    public function activityLogs(Request $request)
    {
        $logs = AdminActivityLog::with('user:id,name,email')
            ->orderBy('created_at', 'desc')
            ->paginate($request->integer('per_page', 25));

        return response()->json($logs);
    }
}
