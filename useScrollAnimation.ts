import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeading from '../components/SectionHeading';

type Category = 'all' | 'campus' | 'events' | 'sports';

interface GalleryImage {
  src: string;
  alt: string;
  category: Category;
}

const images: GalleryImage[] = [
  { src: '/images/hero-campus.jpg', alt: 'Aerial view of RPS campus', category: 'campus' },
  { src: '/images/classroom.jpg', alt: 'Students engaged in classroom learning', category: 'campus' },
  { src: '/images/lab.jpg', alt: 'Science laboratory experiment', category: 'campus' },
  { src: '/images/annual-day.jpg', alt: 'Annual Day cultural performance', category: 'events' },
  { src: '/images/sports.jpg', alt: 'Students on the sports field', category: 'sports' },
  { src: '/images/library.jpg', alt: 'School library', category: 'campus' },
  { src: '/images/computer-lab.jpg', alt: 'Computer lab session', category: 'campus' },
  { src: '/images/playground.jpg', alt: 'Children playing on the playground', category: 'sports' },
  { src: '/images/assembly.jpg', alt: 'School assembly in the auditorium', category: 'events' },
  { src: '/images/art-room.jpg', alt: 'Art and craft activities', category: 'events' },
  { src: '/images/achievements.jpg', alt: 'Awards and achievements', category: 'events' },
  { src: '/images/campus-entrance.jpg', alt: 'School campus entrance', category: 'campus' },
];

const filters: { label: string; value: Category }[] = [
  { label: 'All Photos', value: 'all' },
  { label: 'Campus', value: 'campus' },
  { label: 'Events', value: 'events' },
  { label: 'Sports', value: 'sports' },
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<Category>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeFilter === 'all' ? images : images.filter(img => img.category === activeFilter);

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);
  const goNext = () => {
    if (lightboxIndex !== null) setLightboxIndex((lightboxIndex + 1) % filtered.length);
  };
  const goPrev = () => {
    if (lightboxIndex !== null) setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  };

  return (
    <main>
      <PageHero
        title="Gallery"
        subtitle="A glimpse into life at RPS"
        breadcrumbs={[{ label: 'Gallery' }]}
        bgImage="/images/assembly.jpg"
      />

      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeading
            subtitle="Photo Gallery"
            title="Moments That Matter"
            description="From everyday learning to grand celebrations, explore the vibrant life at RPS Public School through our lens."
          />

          {/* Filters */}
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {filters.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setActiveFilter(f.value)}
                  className={`px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${
                    activeFilter === f.value
                      ? 'bg-navy text-cream shadow-md'
                      : 'bg-white text-slate border border-cream-dark hover:border-navy/30 hover:text-navy'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((img, i) => (
                <motion.div
                  key={img.src}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  className={`group relative rounded-xl overflow-hidden cursor-pointer ${
                    i === 0 || i === 5 ? 'md:col-span-2 md:row-span-2' : ''
                  }`}
                  onClick={() => openLightbox(i)}
                >
                  <div className="aspect-square w-full h-full">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute inset-0 bg-navy-dark/0 group-hover:bg-navy-dark/50 transition-all duration-400 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col items-center gap-2">
                      <ZoomIn size={28} className="text-cream" />
                      <span className="text-cream text-xs font-medium tracking-wide">{img.alt}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-navy-dark/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-cream/80 hover:text-cream transition-colors z-10"
            >
              <X size={28} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute left-4 md:left-8 text-cream/60 hover:text-cream transition-colors z-10"
            >
              <ChevronLeft size={40} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute right-4 md:right-8 text-cream/60 hover:text-cream transition-colors z-10"
            >
              <ChevronRight size={40} />
            </button>
            <motion.img
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].alt}
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-cream/70 text-sm">
              {filtered[lightboxIndex].alt} • {lightboxIndex + 1} / {filtered.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
