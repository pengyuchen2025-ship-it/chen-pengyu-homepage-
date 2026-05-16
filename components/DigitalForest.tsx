"use client";

import { motion } from "framer-motion";
import { forestNodes } from "@/data/chapters";
import { images, type JourneyImage } from "@/data/images";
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

export function DigitalForest({
  onOpenImage
}: {
  onOpenImage: (image: JourneyImage) => void;
}) {
  const wall = images.filter((image) => image.featured).slice(0, 4);

  return (
    <section id="forest" className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(74,222,128,.16),transparent_46%)]" />
      <div className="section-ghost left-[-5vw] top-[9%] text-moss/10">FOREST</div>
      <div className="relative mx-auto max-w-7xl">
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

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="glass relative h-[640px] overflow-hidden rounded-[8px]">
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
          <div className="grid grid-cols-2 gap-4">
            {wall.map((image, index) => (
              <motion.button
                key={image.id}
                onClick={() => onOpenImage(image)}
                className={`image-shell rounded-[8px] ${index % 2 ? "translate-y-10" : ""}`}
                whileHover={{ scale: 1.04, y: -6 }}
              >
                <img src={image.src} alt={image.title} />
              </motion.button>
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
