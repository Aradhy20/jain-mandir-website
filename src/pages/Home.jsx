import React from 'react';
import { useDocumentMeta } from '../utils/seo';
import HeroSlider from '../components/Home/HeroSlider';
import DivineUpdates from '../components/Home/DivineUpdates';
import ConcentricCosmosExplorer from '../components/Home/ConcentricCosmosExplorer';
import EventPopupModal from '../components/Home/EventPopupModal';
import Blessing from '../components/Home/Blessing';
import AboutSection from '../components/Home/AboutSection';
import DevotionalExperienceSection from '../components/Home/DevotionalExperienceSection';
import CosmicWonders from '../components/Home/CosmicWonders';
import PravachanSection from '../components/Home/PravachanSection';
import ExploreJambudweep from '../components/Home/ExploreJambudweep';
import ExploreAndLearn from '../components/Home/ExploreAndLearn';
import HistoricalTimeline from '../components/Home/HistoricalTimeline';
import ServicesGrid from '../components/Home/ServicesGrid';
import PilgrimInfo from '../components/Home/PilgrimInfo';
import SpiritualKnowledge from '../components/Home/SpiritualKnowledge';
import CuriosityQuiz from '../components/Home/CuriosityQuiz';
import TrustMembers from '../components/Home/TrustMembers';
import Gallery from '../components/Home/Gallery';
import InstagramShowcase from '../components/Home/InstagramShowcase';

export default function Home() {
  useDocumentMeta({
    title: 'Jambudweep Hastinapur — Jain Cosmology & Heritage',
    description: 'Explore the 250-ft Jambudweep model, 101-ft Mount Sumeru, Kamal Mandir, and Ganini Gyanmati Mataji’s legacy in Hastinapur.',
    canonicalUrl: 'https://jambudweephastinapur.com/',
    ogImage: 'https://jambudweephastinapur.com/assets/images/jambudweep-sumeru-parvat-wide.webp',
  });

  return (
    <>
      <EventPopupModal />
      {/* 1. Enhanced Sequential Video Hero */}
      <HeroSlider />

      {/* 2. New Divine Updates & Announcements Notice */}
      <DivineUpdates />

      {/* 2b. Concentric Jambudvipa Mandala & Curiosity Explorer */}
      <ConcentricCosmosExplorer />

      {/* 3. Original Blessing Section - Ganinipramukh Gyanmati Mataji */}
      <Blessing />

      {/* 4. Original About Section - Global Research Hub */}
      <AboutSection />

      {/* 5. Experience Jain Devotion - Featured Video & Devotional Pathways */}
      <DevotionalExperienceSection />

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

      {/* 12b. Interactive Curiosity & Cosmology Quiz */}
      <CuriosityQuiz />

      {/* 13. Original DJICR Trust Leadership */}
      <TrustMembers />

      {/* 14. Original Visual Chronicles & Gallery */}
      <Gallery />

      {/* 15. Official Instagram Social Connect */}
      <InstagramShowcase />
    </>
  );
}
