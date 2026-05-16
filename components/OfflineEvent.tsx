"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { getImagesBySection, type JourneyImage } from "@/data/images";

const products = [
  ["语言障碍患者语音助手", "用 AI 帮助表达不便的人更好地沟通。"],
  ["老年人麻将游戏", "让 AI 和游戏设计服务真实的生活场景。"]
];

export function OfflineEvent({
  onOpenImage
}: {
  onOpenImage: (image: JourneyImage) => void;
}) {
  const eventImages = getImagesBySection("offline");

  return (
    <section id="offline" className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_20%,rgba(245,158,11,.13),transparent_36%)]" />
      <div className="section-ghost right-[-7vw] top-[8%]">SERVE</div>
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <div className="eyebrow text-ember/80">First Offline Event</div>
              <h2 className="display-title mt-5 text-[clamp(44px,7vw,108px)]">
                我第一次看见，
                <br />
                想法可以<span className="impact-word">服务别人</span>。
              </h2>
            </div>
            <p className="body-copy self-end">
              那些作品不只是展示。它们开始靠近真实的人，真实的问题。
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-12 gap-5">
          <motion.button
            onClick={() => onOpenImage(eventImages[0])}
            className="image-shell col-span-12 h-[560px] rounded-[8px] lg:col-span-8"
            whileHover={{ y: -8, scale: 1.01 }}
          >
            <img src={eventImages[0].src} alt={eventImages[0].title} />
          </motion.button>
          <div className="col-span-12 grid gap-5 lg:col-span-4">
            <motion.button
              onClick={() => onOpenImage(eventImages[1])}
              className="image-shell h-[270px] rounded-[8px]"
              whileHover={{ y: -8, scale: 1.01 }}
            >
              <img
                src={eventImages[1].src}
                alt={eventImages[1].title}
                className="rotate-90 scale-[1.38]"
              />
            </motion.button>
            {products.map(([title, text]) => (
              <div key={title} className="glass rounded-[8px] p-6">
                <div className="font-mono text-xs uppercase text-ember/80">
                  Exhibit Label
                </div>
                <h3 className="mt-4 text-2xl font-semibold">{title}</h3>
                <p className="mt-3 leading-7 text-white/58">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <Reveal className="mt-24 max-w-5xl">
          <p className="serif-punch text-[clamp(40px,6vw,92px)] leading-tight text-white">
            我看到的不是作品。
            <br />
            是一个时代的门槛正在降低。
          </p>
        </Reveal>
      </div>
    </section>
  );
}
