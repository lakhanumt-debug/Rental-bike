import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { GalleryImage } from "../../types";

export default function MasonryGallery({
  images,
  previewCount,
}: {
  images: GalleryImage[];
  previewCount?: number;
}) {
  const [activeImage, setActiveImage] = useState<GalleryImage | null>(null);
  const visibleImages = useMemo(() => images.slice(0, previewCount ?? images.length), [images, previewCount]);

  useEffect(() => {
    if (!activeImage) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveImage(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.classList.add("lightboxOpen");

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("lightboxOpen");
    };
  }, [activeImage]);

  return (
    <>
      <div className="masonryGallery">
        {visibleImages.map((image, index) => (
          <motion.button
            type="button"
            className="galleryTile"
            key={image.id}
            onClick={() => setActiveImage(image)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.04 }}
          >
            <img src={image.src} alt={image.alt} loading="lazy" />
            <span>{image.caption}</span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {activeImage ? (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activeImage.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImage(null)}
          >
            <motion.div
              className="lightboxPanel"
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button className="lightboxClose" type="button" onClick={() => setActiveImage(null)} aria-label="Close gallery preview">
                <X aria-hidden="true" />
              </button>
              <img src={activeImage.src} alt={activeImage.alt} />
              <p>{activeImage.caption}</p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}