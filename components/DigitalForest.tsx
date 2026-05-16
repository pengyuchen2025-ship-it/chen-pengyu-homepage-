"use client";

import { motion } from "framer-motion";
import { forestNodes } from "@/data/chapters";
import { images } from "@/data/images";
import { ImageFrame } from "@/components/ImageFrame";
import { Reveal } from "@/components/Reveal";

const positions = [
  [10, 28],
  [25, 58],
  [39, 32],
  [52, 68],
  [62, 24],
  [74, 52],
  [86, 31],
  [18, 78],
  [81, 78]
];

export function DigitalForest() {
  const fragments = images
    .filter((image) => image.section === "contest" || image.section === "projects")
    .slice(2, 4);

  return (
    <section id="forest" className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(74,222,128,.16),transparent_46%)]" />
      <div className="section-ghost left-[-5vw] top-[9%] text-moss/10">FOREST</div>
      <div className="relative mx-auto max-w-7xl xl:pl-20">
        <Reveal>
          <div className="max-w-4xl">
            <div className="eyebrow text-moss/85">Digital Forest</div>
            <h2 className="display-title mt-5 text-[clamp(46px,7vw,112px)]">
              后来，
              <br />
              我走进了一片<span className="impact-word">森林</span>。
            </h2>
            <p className="body-copy mt-7 max-w-2xl">
              一个人的学习，忽然变成一群人的现场。想法彼此点亮，也彼此推进。
            </p>
          </div>
        </Reveal>

        <div className="mt-16">
          <div className="glass relative h-[680px] overflow-hidden rounded-[22px]">
            {fragments.map((image, index) => (
              <motion.div
                key={image.id}
                className={`absolute hidden w-[260px] lg:block ${
                  index === 0 ? "right-10 top-10" : "bottom-10 left-10"
                }`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 0.18, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.12 }}
              >
                <ImageFrame image={image} className="blur-[2px]" muted />
              </motion.div>
            ))}
            <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 100 100">
              {positions.slice(1).map(([x, y], index) => (
                <line
                  key={`${x}-${y}`}
                  x1={positions[0][0]}
                  y1={positions[0][1]}
                  x2={x}
                  y2={y}
                  stroke="rgba(74,222,128,.55)"
                  strokeWidth="0.12"
                />
              ))}
            </svg>
            {forestNodes.map((node, index) => (
              <motion.div
                key={node}
                className="group absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${positions[index][0]}%`, top: `${positions[index][1]}%` }}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="flex h-28 w-28 items-center justify-center rounded-full border border-moss/30 bg-moss/8 text-center text-sm font-semibold text-white shadow-[0_0_40px_rgba(74,222,128,.13)] backdrop-blur transition group-hover:border-moss group-hover:bg-moss/18 group-hover:shadow-[0_0_60px_rgba(74,222,128,.32)]">
                  {node}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <Reveal className="mt-24">
          <p className="display-title text-[clamp(42px,6vw,90px)]">
            我第一次感觉到，
            <br />
            我不是一个人在学 <span className="impact-word">AI</span>。
          </p>
        </Reveal>
      </div>
    </section>
  );
}
