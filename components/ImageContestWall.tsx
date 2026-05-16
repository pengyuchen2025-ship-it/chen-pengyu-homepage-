"use client";

import { motion } from "framer-motion";
import { getImagesBySection, type JourneyImage } from "@/data/images";
import { Reveal } from "@/components/Reveal";

export function ImageContestWall({
  onOpenImage
}: {
  onOpenImage: (image: JourneyImage) => void;
}) {
  const contestImages = getImagesBySection("contest");

  return (
    <section id="contest" className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_22%,rgba(139,92,246,.16),transparent_30%),radial-gradient(circle_at_72%_26%,rgba(94,235,255,.14),transparent_32%),radial-gradient(circle_at_54%_78%,rgba(245,158,11,.12),transparent_34%)]" />
      <div className="section-ghost right-[-9vw] top-[6%]">FUTURE</div>
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <div className="eyebrow">GPT Image 2.0 Contest</div>
              <h2 className="display-title mt-5 text-[clamp(46px,7vw,112px)]">
                几百个人，
                <br />
                同时<span className="impact-word">生成未来</span>。
              </h2>
            </div>
            <p className="body-copy self-end">
              图像不断刷出。风格、想法、热情，在同一块屏幕里加速。
            </p>
          </div>
        </Reveal>

        <div className="pointer-events-none absolute left-[8%] top-[34%] hidden rotate-[-8deg] rounded-full border border-white/12 bg-black/45 px-5 py-2 font-mono text-xs text-white/50 backdrop-blur lg:block">
          +128 images / still uploading
        </div>
        <div className="pointer-events-none absolute right-[6%] top-[48%] hidden rotate-[7deg] rounded-full border border-electric/20 bg-electric/8 px-5 py-2 font-mono text-xs text-electric/80 backdrop-blur lg:block">
          prompt updated
        </div>

        <div className="mt-16 columns-1 gap-5 md:columns-2 xl:columns-3">
          {contestImages.map((image, index) => (
            <motion.button
              key={image.id}
              onClick={() => onOpenImage(image)}
              className="image-shell mb-5 block w-full break-inside-avoid rounded-[8px] text-left transition hover:border-electric/50"
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{ delay: (index % 5) * 0.04 }}
              whileHover={{ scale: 1.025, y: -6 }}
            >
              <img src={image.src} alt={image.title} />
              <div className="border-t border-white/10 bg-black/58 p-4">
                <div className="font-mono text-xs uppercase text-white/38">
                  Image 0{index + 1}
                </div>
                <h3 className="mt-2 font-semibold text-white">{image.title}</h3>
              </div>
            </motion.button>
          ))}
        </div>

        <Reveal className="mt-20">
          <p className="serif-punch text-[clamp(38px,6vw,88px)] leading-tight">
            那不是一次比赛。
            <br />
            更像是一群人同时看见了未来的一角。
          </p>
        </Reveal>
      </div>
    </section>
  );
}
