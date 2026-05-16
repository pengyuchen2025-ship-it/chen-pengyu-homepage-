"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import type { JourneyImage } from "@/data/images";

type Props = {
  image: JourneyImage | null;
  onClose: () => void;
};

export function ImageModal({ image, onClose }: Props) {
  useEffect(() => {
    if (!image) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [image, onClose]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/78 p-8 backdrop-blur-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative max-h-[88vh] w-full max-w-6xl"
            initial={{ scale: 0.94, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, y: 10 }}
            transition={{ duration: 0.24 }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute -right-3 -top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur hover:bg-white/18"
              aria-label="关闭图片"
            >
              <X size={18} />
            </button>
            <div className="image-shell max-h-[76vh] rounded-[8px]">
              <img
                src={image.src}
                alt={image.title}
                style={{
                  objectPosition: image.objectPosition ?? "center center",
                  transform: image.rotate ? `rotate(${image.rotate}deg)` : undefined
                }}
              />
            </div>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-white">{image.title}</h3>
                <p className="mt-1 max-w-2xl text-sm text-white/58">{image.description}</p>
              </div>
              <div className="rounded-full border border-white/12 px-3 py-1 font-mono text-xs uppercase text-white/45">
                {image.category}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
