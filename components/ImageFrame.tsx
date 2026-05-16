"use client";

import { motion } from "framer-motion";
import clsx from "clsx";
import type { JourneyImage } from "@/data/images";

type Props = {
  image: JourneyImage;
  onOpenImage?: (image: JourneyImage) => void;
  className?: string;
  imageClassName?: string;
  label?: string;
  muted?: boolean;
};

const aspectClass = (image: JourneyImage) => {
  if (image.orientation === "portrait" || image.aspect === "tall") return "aspect-[4/5]";
  if (image.orientation === "square" || image.aspect === "square") return "aspect-square";
  return "aspect-[16/10]";
};

export function ImageFrame({
  image,
  onOpenImage,
  className,
  imageClassName,
  label,
  muted = false
}: Props) {
  const content = (
    <>
      <img
        src={image.src}
        alt={image.title}
        className={clsx("h-full w-full object-cover", imageClassName)}
        style={{
          objectPosition: image.objectPosition ?? "center center",
          transform: image.rotate ? `rotate(${image.rotate}deg)` : undefined
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/38 via-transparent to-white/[0.03]" />
      {label && (
        <div className="pointer-events-none absolute left-5 top-5 rounded-full border border-white/12 bg-black/45 px-3 py-1 font-mono text-xs text-white/58 backdrop-blur">
          {label}
        </div>
      )}
    </>
  );

  const shellClass = clsx(
    "exhibit-frame group relative block overflow-hidden text-left",
    aspectClass(image),
    muted && "opacity-55 saturate-[.8]",
    className
  );

  if (!onOpenImage) {
    return <motion.div className={shellClass}>{content}</motion.div>;
  }

  return (
    <motion.button
      type="button"
      onClick={() => onOpenImage(image)}
      className={shellClass}
      whileHover={{ scale: 1.018, y: -4 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      {content}
    </motion.button>
  );
}
