"use client";

import { type ReactNode, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ImageFrame } from "@/components/ImageFrame";
import { Reveal } from "@/components/Reveal";
import type { JourneyImage } from "@/data/images";

type Props = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  body?: string;
  ghost?: string;
  images: JourneyImage[];
  onOpenImage: (image: JourneyImage) => void;
  variant?: "showcase" | "wheel";
  titleClassName?: string;
  footer?: ReactNode;
};

export function ScrollImageShowcase({
  id,
  eyebrow,
  title,
  body,
  ghost,
  images,
  onOpenImage,
  variant = "showcase",
  titleClassName = "text-[clamp(44px,7vw,112px)]",
  footer
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const safeImages = images.length ? images : [];
  const active = safeImages[activeIndex] ?? safeImages[0];
  const previous = safeImages[(activeIndex - 1 + safeImages.length) % safeImages.length];
  const next = safeImages[(activeIndex + 1) % safeImages.length];

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (safeImages.length < 2) return;
    const nextIndex = Math.min(safeImages.length - 1, Math.floor(latest * safeImages.length));
    setActiveIndex(nextIndex);
  });

  return (
    <section
      id={id}
      ref={ref}
      className="relative overflow-clip"
      style={{ height: `${Math.max(safeImages.length, 2) * 86}vh` }}
    >
      <div className="sticky top-0 flex min-h-screen items-center overflow-hidden px-6 py-24 md:px-[7vw] xl:pl-[8.5rem]">
        {ghost && <div className="section-ghost right-[-8vw] top-[9%]">{ghost}</div>}
        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div>
              <div className="eyebrow">{eyebrow}</div>
              <h2 className={`display-title mt-5 ${titleClassName}`}>{title}</h2>
              {body && <p className="body-copy mt-7 max-w-xl">{body}</p>}
              {footer && <div className="mt-10">{footer}</div>}
              {active && (
                <div className="mt-12 max-w-sm">
                  <div className="flex items-center justify-between font-mono text-xs text-white/44">
                    <span>
                      {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(safeImages.length).padStart(2, "0")}
                    </span>
                    <span>{active.title}</span>
                  </div>
                  <div className="mt-3 h-px overflow-hidden bg-white/12">
                    <motion.div
                      className="h-full origin-left bg-electric"
                      style={{ scaleX: scrollYProgress }}
                    />
                  </div>
                </div>
              )}
            </div>
          </Reveal>

          {active && variant === "showcase" && (
            <motion.div
              key={active.id}
              className="relative w-full max-w-[500px] justify-self-start"
              initial={{ opacity: 0, y: 34, scale: 0.975 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <ImageFrame
                image={active}
                onOpenImage={onOpenImage}
                className="min-h-[420px] shadow-[0_34px_120px_rgba(0,0,0,.46)]"
                label={`Exhibit ${String(activeIndex + 1).padStart(2, "0")}`}
              />
              <p className="mt-5 max-w-xl text-sm leading-6 text-white/52">{active.description}</p>
            </motion.div>
          )}

          {active && variant === "wheel" && (
            <div className="relative min-h-[620px]">
              {previous && safeImages.length > 1 && (
                <motion.div
                  key={`prev-${previous.id}`}
                  className="absolute left-0 top-[18%] hidden w-[36%] -translate-x-[22%] lg:block"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 0.28, x: 0 }}
                >
                  <ImageFrame image={previous} className="blur-[1.5px]" muted />
                </motion.div>
              )}
              {next && safeImages.length > 1 && (
                <motion.div
                  key={`next-${next.id}`}
                  className="absolute right-0 top-[24%] hidden w-[36%] translate-x-[24%] lg:block"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 0.28, x: 0 }}
                >
                  <ImageFrame image={next} className="blur-[1.5px]" muted />
                </motion.div>
              )}
              <motion.div
                key={active.id}
                className="relative z-10 mx-auto w-full max-w-[560px]"
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <ImageFrame
                  image={active}
                  onOpenImage={onOpenImage}
                  className="shadow-[0_34px_140px_rgba(94,235,255,.15)]"
                  label={`Image ${String(activeIndex + 1).padStart(2, "0")}`}
                />
                <p className="mt-5 text-center text-sm leading-6 text-white/54">{active.description}</p>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
