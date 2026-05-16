"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/Reveal";
import { getImagesBySection, type JourneyImage } from "@/data/images";

const keywords = [
  ["高考", "它先从最具体的压力进入我的生活。"],
  ["错题", "把错误拆开，重新理解一次。"],
  ["作文", "帮我找到观点、材料和表达。"],
  ["计划", "把混乱的一天变成可执行的顺序。"],
  ["情绪", "焦虑的时候，有一个回应还在。"],
  ["解释", "不厌其烦地换一种说法。"],
  ["陪伴", "不是替我走路，而是让我不那么孤单。"]
];

export function PortalSection({
  onOpenImage
}: {
  onOpenImage: (image: JourneyImage) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const image = getImagesBySection("deepseek")[0];
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const leftX = useTransform(scrollYProgress, [0.12, 0.62], ["0%", "-46%"]);
  const rightX = useTransform(scrollYProgress, [0.12, 0.62], ["0%", "46%"]);
  const imageScale = useTransform(scrollYProgress, [0.18, 0.7], [0.85, 1.08]);

  return (
    <section id="deepseek" ref={ref} className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(45,212,191,.16),transparent_36%)]" />
      <div className="section-ghost -left-[2vw] top-[8%]">DEEPSEEK</div>
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-[0.88fr_1.12fr]">
        <Reveal>
          <div>
            <div className="eyebrow">The First Gate</div>
            <h2 className="display-title mt-5 text-[clamp(44px,6vw,98px)]">
              第一扇门，
              <br />
              是 <span className="impact-word">DeepSeek</span> 打开的。
            </h2>
            <p className="body-copy mt-7 max-w-xl">
              那时我还不懂大模型。只是发现，真的有一个东西，可以不厌其烦地回答我的问题。
            </p>
          </div>
        </Reveal>

        <div className="relative h-[620px]">
          <motion.button
            type="button"
            onClick={() => onOpenImage(image)}
            className="image-shell absolute inset-x-[9%] top-[13%] h-[66%] rounded-[22px] opacity-55 shadow-glow saturate-[.85] transition hover:opacity-80"
            style={{ scale: imageScale }}
            whileHover={{ scale: 1.01 }}
          >
            <img
              src={image.src}
              alt={image.title}
              style={{ objectPosition: image.objectPosition ?? "center center" }}
            />
            <div className="absolute inset-0 bg-black/25" />
          </motion.button>
          <motion.div
            className="absolute bottom-[8%] left-[10%] top-[3%] w-[42%] rounded-l-[16px] border border-electric/20 bg-black/78 shadow-[0_0_80px_rgba(94,235,255,.16)] backdrop-blur"
            style={{ x: leftX }}
          />
          <motion.div
            className="absolute bottom-[8%] right-[10%] top-[3%] w-[42%] rounded-r-[16px] border border-electric/20 bg-black/78 shadow-[0_0_80px_rgba(94,235,255,.16)] backdrop-blur"
            style={{ x: rightX }}
          />
          <div className="pointer-events-none absolute inset-0 rounded-t-[45%] border border-electric/25" />
        </div>
      </div>

      <div className="relative mx-auto mt-4 flex max-w-6xl flex-wrap justify-center gap-3">
        {keywords.map(([word, note], index) => (
          <motion.div
            key={word}
            className="group rounded-full border border-white/12 bg-white/[0.04] px-5 py-3 backdrop-blur transition hover:border-electric/50 hover:bg-electric/10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            animate={{ y: [0, index % 2 ? 6 : -6, 0] }}
          >
            <span className="text-lg font-semibold">{word}</span>
            <span className="ml-3 hidden text-sm text-white/54 group-hover:inline">{note}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
