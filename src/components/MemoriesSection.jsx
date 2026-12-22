import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Camera, X } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const photos = [
  { file: "IMG-20261124-WA0058.jpg", caption: "One of those moments.", note: "The kind you remember later." },
  { file: "IMG-20261218-WA0055.jpg", caption: "Just another reason to smile.", note: "A little snapshot of us." },
  { file: "IMG-20261218-WA0058.jpg", caption: "Good company, good memories.", note: "Would happily rewind this one." },
  { file: "IMG-20261218-WA0059.jpg", caption: "A moment worth keeping.", note: "No big occasion needed." },
  { file: "IMG_20261222_203455_174.jpg", caption: "One for the memory box.", note: "More of these, please." },
];

const getPhotoSrc = (file) => `${import.meta.env.BASE_URL}assets/images/${file}`;

function PhotoCard({ photo, index, onOpen }) {
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <motion.button
      type="button"
      className={`photo-card photo-card-${index + 1}`}
      onClick={() => onOpen(index)}
      aria-label={`Open photo: ${photo.caption}`}
      whileHover={{ y: -7, rotate: 0, scale: 1.02 }}
      transition={{ duration: 0.25 }}
    >
      <span className="photo-image-wrap">
        {!imageMissing ? (
          <img
            src={getPhotoSrc(photo.file)}
            alt={photo.caption}
            loading="lazy"
            onError={() => setImageMissing(true)}
          />
        ) : (
          <span className="photo-placeholder">
            <Camera size={24} strokeWidth={1.4} aria-hidden="true" />
            <span>Your photo goes here</span>
            <small>{photo.file}</small>
          </span>
        )}
      </span>
      <span className="photo-caption">{photo.caption}</span>
      <span className="photo-note">{photo.note}</span>
    </motion.button>
  );
}

export default function MemoriesSection() {
  const [selected, setSelected] = useState(null);
  const activePhoto = selected === null ? null : photos[selected];

  const movePhoto = (direction) =>
    setSelected((current) => (current + direction + photos.length) % photos.length);

  useEffect(() => {
    if (selected === null) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowRight") movePhoto(1);
      if (event.key === "ArrowLeft") movePhoto(-1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selected]);

  return (
    <section id="memories" className="story-section memories-section">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="03 — THE MEMORY BOX"
          title={<>Little moments, <em>big memories.</em></>}
          description="A few moments worth keeping, gathered in one place."
        />
        <div className="photo-gallery">
          {photos.map((photo, index) => (
            <Reveal key={photo.file} delay={index * 0.05}>
              <PhotoCard photo={photo} index={index} onOpen={setSelected} />
            </Reveal>
          ))}
        </div>
        <Reveal className="gallery-caption">
          <span className="gallery-caption-mark">✳</span>
          <span>Five little frames. Room for a lot more stories.</span>
        </Reveal>
      </div>
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) setSelected(null);
            }}
          >
            <button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close photo">
              <X size={20} />
            </button>
            <button className="lightbox-nav lightbox-prev" onClick={() => movePhoto(-1)} aria-label="Previous photo">
              <ArrowLeft size={20} />
            </button>
            <LightboxPhoto photo={activePhoto} />
            <button className="lightbox-nav lightbox-next" onClick={() => movePhoto(1)} aria-label="Next photo">
              <ArrowRight size={20} />
            </button>
            <span className="lightbox-count">{selected + 1} / {photos.length}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function LightboxPhoto({ photo }) {
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <div className="lightbox-frame">
      {imageMissing ? (
        <div className="lightbox-placeholder">
          <Camera size={28} strokeWidth={1.4} aria-hidden="true" />
          <span>Your photo goes here</span>
          <small>{photo.file}</small>
        </div>
      ) : (
        <img
          src={getPhotoSrc(photo.file)}
          alt={photo.caption}
          onError={() => setImageMissing(true)}
        />
      )}
      <p>{photo.caption}</p>
    </div>
  );
}
