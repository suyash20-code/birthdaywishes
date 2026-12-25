"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  Sparkles,
  Heart,
  ChevronRight,
  ChevronLeft,
  X,
} from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { useEffect, useState } from "react";
import { birthdayThemes } from "@/config/themes";
import MusicPlayer from "@/components/MusicPlayer";

const particles = Array.from({ length: 25 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 13) % 100}%`,
  delay: `${(i % 8) * 0.45}s`,
  duration: `${5 + (i % 5)}s`,
  size: `${3 + (i % 4)}px`,
}));

export default function BirthdayPage() {
  const scrollToGallery = () => {
    document.getElementById("about")?.scrollIntoView({
      behavior: "smooth",
    });
  };
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const [activeTheme, setActiveTheme] = useState(birthdayThemes[0]);

  const [isThemeReady, setIsThemeReady] = useState(false);
  const closePreview = () => setSelectedPhoto(null);

  const showPrevious = () => {
    if (selectedPhoto === null) return;

    setSelectedPhoto(
      (selectedPhoto - 1 + birthdayConfig.photos.length) %
        birthdayConfig.photos.length,
    );
  };

  const showNext = () => {
    if (selectedPhoto === null) return;

    setSelectedPhoto((selectedPhoto + 1) % birthdayConfig.photos.length);
  };

  useEffect(() => {
    if (selectedPhoto === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePreview();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrevious();
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedPhoto]);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * birthdayThemes.length);

    setActiveTheme(birthdayThemes[randomIndex]);
    setIsThemeReady(true);
  }, []);
  return (
    <main
      className="birthday-website"
      data-animation={activeTheme.animation}
      style={
        {
          "--birthday-bg": activeTheme.background,
          "--birthday-text": activeTheme.foreground,
          "--birthday-accent": activeTheme.accent,
          "--birthday-glow": activeTheme.glow,
          "--birthday-gallery": activeTheme.gallery,
          "--birthday-gallery-text": activeTheme.galleryText,
        } as React.CSSProperties
      }
    >
      {/* HERO SECTION */}
      <section className={`hero ${isThemeReady ? "theme-ready" : ""}`}>
        <div className="hero-noise" />

        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="particles">
          {Array.from({ length: 35 }).map((_, i) => (
            <span
              key={`${activeTheme.name}-${i}`}
              className="particle"
              style={{
                left: `${(i * 37 + 13) % 100}%`,
                animationDelay: `${(i % 8) * 0.4}s`,
                animationDuration: `${5 + (i % 5)}s`,
                width: `${3 + (i % 4)}px`,
                height: `${3 + (i % 4)}px`,
              }}
            >
              {activeTheme.particles[i % activeTheme.particles.length]}
            </span>
          ))}
        </div>

        <nav className="navbar">
          <a href="#" className="brand">
            <Sparkles size={18} />
            <span>THE CELEBRATION</span>
          </a>

          <span className="nav-date">{birthdayConfig.dateLabel}</span>
        </nav>
        <div className="theme-label">
          ✦ {activeTheme.name.toUpperCase()} EDITION
        </div>
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="hero-eyebrow"
          >
            <span className="eyebrow-line" />
            A DAY WORTH CELEBRATING
            <span className="eyebrow-line" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="hero-decoration"
          >
            ✦
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            Happy Birthday
            <span>{birthdayConfig.name}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            {birthdayConfig.description}
          </motion.p>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            onClick={scrollToGallery}
            className="explore-button"
          >
            EXPLORE THE MEMORIES
            <ArrowDown size={16} />
          </motion.button>
        </div>

        <div className="hero-bottom">
          <span>MADE WITH LOVE</span>
          <Heart size={14} />
          <span>JUST FOR YOU</span>
        </div>

        <div className="hero-side-text">CELEBRATING YOU · CELEBRATING LIFE</div>
      </section>

      {/* ABOUT / PHOTO GALLERY */}
      <section
        className="about-section"
        id="about"
        data-animation={activeTheme.animation}
      >
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="section-heading"
          >
            <span className="section-label">A COLLECTION OF MEMORIES</span>

            <h2>
              Beautiful <span>Moments.</span>
            </h2>

            <div className="heading-decoration">
              <span />
              ✦
              <span />
            </div>
          </motion.div>

          <div className="photo-grid">
            {birthdayConfig.photos.map((photo, index) => (
              <motion.div
                key={photo}
                initial={{ opacity: 0, y: 50, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.8,
                  delay: (index % 3) * 0.15,
                }}
                className={`photo-item photo-${index + 1}`}
                onClick={() => setSelectedPhoto(index)}
                role="button"
                tabIndex={0}
                aria-label={`View photo ${index + 1}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedPhoto(index);
                  }
                }}
              >
                <Image
                  src={photo}
                  alt={`${birthdayConfig.name} birthday memory ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="gallery-image"
                />

                <div className="photo-overlay">
                  <Sparkles size={24} />
                  <span>VIEW MEMORY</span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="gallery-footer"
          >
            <span>✦</span>
            <p>{birthdayConfig.footerMessage}</p>
            <span>✦</span>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          Made with <Heart size={13} fill="currentColor" /> for{" "}
          {birthdayConfig.name}
        </p>
        <span>HAPPY BIRTHDAY ✦</span>
      </footer>
      <AnimatePresence>
        {selectedPhoto !== null && (
          <motion.div
            className="photo-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePreview}
          >
            {/* Birthday poppers */}
            <div className="preview-poppers">
              {Array.from({ length: 18 }).map((_, i) => (
                <span
                  key={i}
                  style={{
                    left: `${(i * 37) % 100}%`,
                    animationDelay: `${(i % 6) * 0.45}s`,
                    animationDuration: `${2.5 + (i % 4) * 0.5}s`,
                  }}
                >
                  {activeTheme.particles[i % activeTheme.particles.length]}
                </span>
              ))}
            </div>

            {/* Top bar */}
            <div className="preview-topbar">
              <div className="preview-brand">
                <Sparkles size={18} />
                <span>A SPECIAL MEMORY</span>
              </div>

              <button
                className="preview-close"
                onClick={closePreview}
                aria-label="Close preview"
              >
                <X size={24} />
              </button>
            </div>

            {/* Previous */}
            <button
              className="preview-arrow preview-prev"
              onClick={(e) => {
                e.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous photo"
            >
              <ChevronLeft size={30} />
            </button>

            {/* Image */}
            <motion.div
              key={selectedPhoto}
              className="preview-image-container"
              initial={{ opacity: 0, scale: 0.75, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={birthdayConfig.photos[selectedPhoto]}
                alt={`${birthdayConfig.name} birthday memory`}
                fill
                priority
                sizes="90vw"
                className="preview-image"
              />

              <div className="preview-image-glow" />
            </motion.div>

            {/* Next */}
            <button
              className="preview-arrow preview-next"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
            >
              <ChevronRight size={30} />
            </button>

            {/* Bottom details */}
            <div className="preview-bottom">
              <span>
                {String(selectedPhoto + 1).padStart(2, "0")} /{" "}
                {String(birthdayConfig.photos.length).padStart(2, "0")}
              </span>

              <p>A beautiful memory of {birthdayConfig.name} ❤️</p>

              <span>✦ CELEBRATE LIFE ✦</span>
            </div>

            {/* Birthday message */}
            <motion.div
              className="preview-celebration"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              ✨ Made with love, just for you ✨
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <MusicPlayer />
    </main>
  );
}
