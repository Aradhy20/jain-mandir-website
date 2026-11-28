import React from 'react';
import { useDocumentMeta } from '../utils/seo';
import HeroSlider from '../components/Home/HeroSlider';
import DivineUpdates from '../components/Home/DivineUpdates';
import Blessing from '../components/Home/Blessing';
import AboutSection from '../components/Home/AboutSection';
import BhajanOfTheDay from '../components/Home/BhajanOfTheDay';
import CosmicWonders from '../components/Home/CosmicWonders';
import PravachanSection from '../components/Home/PravachanSection';
import ExploreJambudweep from '../components/Home/ExploreJambudweep';
import ExploreAndLearn from '../components/Home/ExploreAndLearn';
import HistoricalTimeline from '../components/Home/HistoricalTimeline';
import ServicesGrid from '../components/Home/ServicesGrid';
import PilgrimInfo from '../components/Home/PilgrimInfo';
import SpiritualKnowledge from '../components/Home/SpiritualKnowledge';
import TrustMembers from '../components/Home/TrustMembers';
import Gallery from '../components/Home/Gallery';
import NewsBlogs from '../components/Home/NewsBlogs';

export default function Home() {
  useDocumentMeta({
    title: 'Shri Digambar Jain Atishaya Kshetra, Jambudweep Hastinapur — Official Portal',
    description: 'Official portal of Jambudweep Hastinapur: explore the 101-ft Mount Sumeru, Kamal Mandir, Virtual Tour, Jain Digital Knowledge Library, and Pravachans of Ganini Gyanmati Mataji.',
    canonicalUrl: 'https://jambudweephastinapur.com/',
    ogImage: 'https://jambudweephastinapur.com/use-assets/16.jpg',
  });

  return (
    <>
      {/* 1. Enhanced Sequential Video Hero */}
      <HeroSlider />

      {/* 2. New Divine Updates & Announcements Notice */}
      <DivineUpdates />

      {/* 3. Original Blessing Section - Ganinipramukh Gyanmati Mataji */}
      <Blessing />

      {/* 4. Original About Section - Global Research Hub */}
      <AboutSection />

      {/* 5. New Bhajan of the Day - Featured Devotion with Safe YouTube Embed */}
      <BhajanOfTheDay />

      {/* 6. Original Cosmic Wonders of Jambudweep */}
      <CosmicWonders />

      {/* 7. New Divine Pravachan & Spiritual Teachings */}
      <PravachanSection />

      {/* 8. New Explore Jambudweep Architecture & Landmarks */}
      <ExploreJambudweep />

      {/* 8b. Explore & Learn: Virtual Tour + Jain Digital Knowledge Library */}
      <ExploreAndLearn />

      {/* 9. New Historical Milestones Timeline */}
      <HistoricalTimeline />

      {/* 10. Original Spiritual Services Grid */}
      <ServicesGrid />

      {/* 11. New Pilgrim Information & Verified Visitor Guidelines */}
      <PilgrimInfo />

      {/* 12. New Spiritual Knowledge & Tirthankara Heritage */}
      <SpiritualKnowledge />

      {/* 13. Original DJICR Trust Leadership */}
      <TrustMembers />

      {/* 14. Original Visual Chronicles & Gallery */}
      <Gallery />

      {/* 15. Original Articles, Blogs & News */}
      <NewsBlogs />
    </>
  );
}
