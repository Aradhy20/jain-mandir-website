import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import News from './pages/News';
import Events from './pages/Events';
import Contact from './pages/Contact';
import Jambudweep from './pages/Jambudweep';
import GalleryPage from './pages/GalleryPage';
import Donations from './pages/Donations';
import Leaders from './pages/Leaders';
import GyanmatiMatajiBiography from './pages/GyanmatiMatajiBiography';

// New Public Spiritual Heritage Pages
import BhajansVideos from './pages/BhajansVideos';
import JainLibrary from './pages/JainLibrary';
import LibraryBookDetail from './pages/LibraryBookDetail';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfUse from './pages/TermsOfUse';
import VirtualTour from './pages/VirtualTour';
import ManageLibrary from './admin/pages/ManageLibrary';
import HistoricalTimelinePage from './pages/HistoricalTimelinePage';

// Admin CMS Components
import AdminLayout from './admin/components/AdminLayout';
import AdminLogin from './admin/pages/AdminLogin';
import AdminDashboard from './admin/pages/AdminDashboard';
import ManageBlogs from './admin/pages/ManageBlogs';
import ManageGallery from './admin/pages/ManageGallery';
import ManageEvents from './admin/pages/ManageEvents';
import ManageNews from './admin/pages/ManageNews';
import ManageVideos from './admin/pages/ManageVideos';
import ManageAnnouncements from './admin/pages/ManageAnnouncements';
import ManageHomepage from './admin/pages/ManageHomepage';
import ManageLandmarks from './admin/pages/ManageLandmarks';
import ManageTimeline from './admin/pages/ManageTimeline';
import ManageFaqs from './admin/pages/ManageFaqs';
import ManageUsers from './admin/pages/ManageUsers';
import ProtectedRoute from './admin/components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Website Routes */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="leaders" element={<Leaders />} />
          <Route path="leaders/gyanmati-mataji" element={<GyanmatiMatajiBiography />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="events" element={<Events />} />
          <Route path="jambudweep" element={<Jambudweep />} />
          <Route path="donations" element={<Donations />} />
          <Route path="contact" element={<Contact />} />
          <Route path="news" element={<News />} />
          
          {/* New Spiritual and Heritage Routes */}
          <Route path="bhajans" element={<BhajansVideos />} />
          <Route path="videos" element={<BhajansVideos />} />
          <Route path="history" element={<HistoricalTimelinePage />} />
          <Route path="virtual-tour" element={<VirtualTour />} />
          <Route path="jain-library" element={<JainLibrary />} />
          <Route path="jain-library/:slug" element={<LibraryBookDetail />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms" element={<TermsOfUse />} />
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
          <Route path="users" element={<ManageUsers />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
