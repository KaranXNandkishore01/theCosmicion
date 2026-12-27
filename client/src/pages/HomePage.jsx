import { useEffect, useState } from 'react';
import api from '../api/axios';
import Hero from '../components/Hero';
import GallerySection from '../components/GallerySection';
import ArtworkModal from '../components/ArtworkModal';
import CommissionBuilder from '../components/CommissionBuilder';
import AboutSection from '../components/AboutSection';
import ProcessSection from '../components/ProcessSection';
import TestimonialsSection from '../components/TestimonialsSection';
import FaqSection from '../components/FaqSection';
import ContactFooter from '../components/ContactFooter';

export default function HomePage() {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  useEffect(() => {
    api
      .get('/artworks')
      .then((res) => setArtworks(res.data))
      .catch((err) => console.error('Failed to load artworks:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main>
      <Hero />
      <GallerySection
        artworks={artworks}
        loading={loading}
        onSelectArtwork={setSelectedArtwork}
      />
      <CommissionBuilder />
      <AboutSection />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactFooter />
      {selectedArtwork && (
        <ArtworkModal artwork={selectedArtwork} onClose={() => setSelectedArtwork(null)} />
      )}
    </main>
  );
}
