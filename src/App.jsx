import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import ProtectedRoute from './admin/components/ProtectedRoute';
import { LanguageProvider } from './context/LanguageContext';
import { AnnouncementProvider } from './context/AnnouncementContext';

const About = lazy(() => import('./pages/About'));
const News = lazy(() => import('./pages/News'));
const Events = lazy(() => import('./pages/Events'));
const Contact = lazy(() => import('./pages/Contact'));
const Jambudweep = lazy(() => import('./pages/Jambudweep'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const Donations = lazy(() => import('./pages/Donations'));
const Leaders = lazy(() => import('./pages/Leaders'));
const GyanmatiMatajiBiography = lazy(() => import('./pages/GyanmatiMatajiBiography'));
const PilgrimGuide = lazy(() => import('./pages/PilgrimGuide'));

// Public Spiritual Heritage Pages
const BhajansVideos = lazy(() => import('./pages/BhajansVideos'));
const JainLibrary = lazy(() => import('./pages/JainLibrary'));
const LibraryBookDetail = lazy(() => import('./pages/LibraryBookDetail'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfUse = lazy(() => import('./pages/TermsOfUse'));
const VirtualTour = lazy(() => import('./pages/VirtualTour'));
const HistoricalTimelinePage = lazy(() => import('./pages/HistoricalTimelinePage'));
const LearningCentre = lazy(() => import('./pages/LearningCentre'));
const ArticleDetail = lazy(() => import('./pages/ArticleDetail'));
const TempleDetail = lazy(() => import('./pages/TempleDetail'));
const SisterSites = lazy(() => import('./pages/SisterSites'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Admin CMS Components
const AdminLayout = lazy(() => import('./admin/components/AdminLayout'));
const AdminLogin = lazy(() => import('./admin/pages/AdminLogin'));
const AdminDashboard = lazy(() => import('./admin/pages/AdminDashboard'));
const ManageLibrary = lazy(() => import('./admin/pages/ManageLibrary'));
const ManageBlogs = lazy(() => import('./admin/pages/ManageBlogs'));
const ManageGallery = lazy(() => import('./admin/pages/ManageGallery'));
const ManageEvents = lazy(() => import('./admin/pages/ManageEvents'));
const ManageNews = lazy(() => import('./admin/pages/ManageNews'));
const ManageVideos = lazy(() => import('./admin/pages/ManageVideos'));
const ManageAnnouncements = lazy(() => import('./admin/pages/ManageAnnouncements'));
const ManageHomepage = lazy(() => import('./admin/pages/ManageHomepage'));
const ManageLandmarks = lazy(() => import('./admin/pages/ManageLandmarks'));
const ManageTimeline = lazy(() => import('./admin/pages/ManageTimeline'));
const ManageFaqs = lazy(() => import('./admin/pages/ManageFaqs'));
const ManageUsers = lazy(() => import('./admin/pages/ManageUsers'));
const ManageSisterSites = lazy(() => import('./admin/pages/ManageSisterSites'));
const ManageEnquiries = lazy(() => import('./admin/pages/ManageEnquiries'));

const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center text-sm text-text-muted">
    Loading...
  </div>
);

function App() {
  const publicRoutes = (
    <>
      <Route index element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="about-jambudweep" element={<About />} />
      <Route path="jambudweep-parichay" element={<About />} />
      <Route path="leaders" element={<Leaders />} />
      <Route path="adhyatmik-margdarshak" element={<Leaders />} />
      <Route path="leaders/gyanmati-mataji" element={<GyanmatiMatajiBiography />} />
      <Route path="gyanmati-mataji" element={<GyanmatiMatajiBiography />} />
      <Route path="gallery" element={<GalleryPage />} />
      <Route path="events" element={<Events />} />
      <Route path="dharmik-karyakram" element={<Events />} />
      <Route path="jambudweep" element={<Jambudweep />} />
      <Route path="donations" element={<Donations />} />
      <Route path="seva-daan" element={<Donations />} />
      <Route path="contact" element={<Contact />} />
      <Route path="sampark" element={<Contact />} />
      <Route path="news" element={<News />} />
      <Route path="samachar" element={<News />} />

      {/* Spiritual and Heritage Routes */}
      <Route path="pilgrim-guide" element={<PilgrimGuide />} />
      <Route path="plan-your-visit" element={<PilgrimGuide />} />
      <Route path="hastinapur-yatra" element={<PilgrimGuide />} />
      <Route path="bhajans" element={<BhajansVideos />} />
      <Route path="videos" element={<BhajansVideos />} />
      <Route path="history" element={<HistoricalTimelinePage />} />
      <Route path="history-of-hastinapur" element={<HistoricalTimelinePage />} />
      <Route path="hastinapur-ka-itihas" element={<HistoricalTimelinePage />} />
      <Route path="virtual-tour" element={<VirtualTour />} />
      <Route path="virtual-darshan" element={<VirtualTour />} />
      <Route path="heritage/:slug" element={<TempleDetail />} />
      <Route path="jain-virasat/:slug" element={<TempleDetail />} />
      <Route path="temples/:slug" element={<TempleDetail />} />
      <Route path="sister-sites" element={<SisterSites />} />
      <Route path="sahayogi-tirth" element={<SisterSites />} />
      <Route path="learn" element={<LearningCentre />} />
      <Route path="learn-jainism" element={<LearningCentre />} />
      <Route path="jain-dharma-seekhen" element={<LearningCentre />} />
      <Route path="learn/:slug" element={<ArticleDetail />} />
      <Route path="learn-jainism/:slug" element={<ArticleDetail />} />
      <Route path="jain-dharma-seekhen/:slug" element={<ArticleDetail />} />
      <Route path="jain-library" element={<JainLibrary />} />
      <Route path="jain-granth-sangrah" element={<JainLibrary />} />
      <Route path="jain-library/:slug" element={<LibraryBookDetail />} />
      <Route path="jain-granth-sangrah/:slug" element={<LibraryBookDetail />} />
      <Route path="privacy-policy" element={<PrivacyPolicy />} />
      <Route path="terms" element={<TermsOfUse />} />
    </>
  );

  return (
    <BrowserRouter>
      <LanguageProvider>
        <AnnouncementProvider>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Root Public Website Routes (Preserved) */}
              <Route path="/" element={<Layout />}>
                {publicRoutes}
                <Route path="*" element={<NotFound />} />
              </Route>

              {/* English (/en/) Public Website Routes */}
              <Route path="/en" element={<Layout />}>
                {publicRoutes}
                <Route path="*" element={<NotFound />} />
              </Route>

              {/* Hindi (/hi/) Public Website Routes */}
              <Route path="/hi" element={<Layout />}>
                {publicRoutes}
                <Route path="*" element={<NotFound />} />
              </Route>

        {/* Admin Dashboard Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="videos" element={<ManageVideos />} />
          <Route path="announcements" element={<ManageAnnouncements />} />
          <Route path="homepage" element={<ManageHomepage />} />
          <Route path="landmarks" element={<ManageLandmarks />} />
          <Route path="library" element={<ManageLibrary />} />
          <Route path="timeline" element={<ManageTimeline />} />
          <Route path="faqs" element={<ManageFaqs />} />
          <Route path="blogs" element={<ManageBlogs />} />
          <Route path="gallery" element={<ManageGallery />} />
          <Route path="events" element={<ManageEvents />} />
          <Route path="news" element={<ManageNews />} />
          <Route path="sister-sites" element={<ManageSisterSites />} />
          <Route path="enquiries" element={<ManageEnquiries />} />
          <Route path="users" element={<ManageUsers />} />
        </Route>
      </Routes>
      </Suspense>
      </AnnouncementProvider>
    </LanguageProvider>
  </BrowserRouter>
  );
}

export default App;
