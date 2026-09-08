"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { cinematicEase, fadeUp, inView, stagger } from "@/lib/motion";
import { galleryAlbums, type GalleryAlbum } from "@/lib/gallery-data";

// Only show albums that actually have photos
const albums = galleryAlbums.filter((a) => a.photos.length > 0);

// Build an SEO-friendly alt/label: "Re-Roofs – Sutton Coldfield, Birmingham"
function albumLabel(a: GalleryAlbum) {
  return a.location ? `${a.title} – ${a.location}` : a.title;
}

export function Gallery() {
  const [openAlbum, setOpenAlbum] = useState<GalleryAlbum | null>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section id="gallery" className="relative isolate overflow-hidden py-32 md:py-40">
      <div className="absolute inset-0 -z-10" style={{ background: "linear-gradient(180deg, rgba(22,52,80,1) 0%, rgba(15,40,62,1) 100%)" }} />

      <motion.div variants={stagger(0.08)} {...inView} className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.p variants={fadeUp} className="eyebrow">Our work</motion.p>
        <motion.h2
          variants={fadeUp}
          className="display mt-6 max-w-2xl text-balance text-4xl leading-[1.04] sm:text-5xl md:text-[56px]"
        >
          Jobs completed across
          <br />
          <span className="text-accent/80">Birmingham & beyond.</span>
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-5 max-w-xl text-steel">
          Browse our recent work by service. Tap any album to see the full set of photos from that job.
        </motion.p>

        {/* Album grid — one card per service type */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {albums.map((album, i) => (
            <motion.button
              key={album.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: cinematicEase, delay: i * 0.05 }}
              onClick={() => setOpenAlbum(album)}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-blue-light/[0.14] bg-white/[0.03] text-left shadow-elev transition-[box-shadow,border-color] duration-500 hover:border-blue-light/[0.30] hover:shadow-lift"
            >
              <img
                src={album.photos[0]}
                alt={albumLabel(album)}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-500 group-hover:from-black/90" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="display text-xl leading-tight text-ink md:text-2xl">{album.title}</p>
                {album.location && (
                  <p className="mt-1 text-[13px] text-steel">{album.location}</p>
                )}
                <p className="mt-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-accent/80">
                  <span className="h-px w-6 bg-accent/50 transition-all duration-500 group-hover:w-9" />
                  {album.photos.length} photo{album.photos.length === 1 ? "" : "s"}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Album overlay — location + description above the photo grid */}
      {openAlbum && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-40 overflow-y-auto bg-navy-deep/98 backdrop-blur-sm"
        >
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10">
            <button
              onClick={() => setOpenAlbum(null)}
              className="mb-8 inline-flex items-center gap-2 text-sm text-steel hover:text-accent"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back to all work
            </button>

            {/* Heading block — uses editable location + description */}
            <p className="eyebrow">Our work</p>
            <h2 className="display mt-4 text-3xl sm:text-4xl md:text-5xl">
              {openAlbum.title}
              {openAlbum.location && (
                <span className="text-accent/70"> – {openAlbum.location}</span>
              )}
            </h2>
            {openAlbum.description && (
              <p className="mt-5 max-w-2xl text-steel">{openAlbum.description}</p>
            )}

            {/* Photo grid */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {openAlbum.photos.map((src, i) => (
                <motion.button
                  key={src}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: cinematicEase, delay: i * 0.02 }}
                  onClick={() => setLightbox(src)}
                  className="group relative aspect-square overflow-hidden rounded-xl border border-blue-light/[0.12] bg-white/[0.03]"
                >
                  <img
                    src={src}
                    alt={`${albumLabel(openAlbum)} — photo ${i + 1}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Lightbox */}
      {lightbox && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute right-6 top-6 text-accent/60 hover:text-accent"
            aria-label="Close"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
          <motion.img
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            src={lightbox}
            alt="Job photo"
            className="max-h-[90vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </motion.div>
      )}
    </section>
  );
}
