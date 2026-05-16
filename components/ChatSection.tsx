"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

const messages = [
  ["我", "我想做点东西，但我不会代码。"],
  ["AI", "那我们先做一个最小版本，不用一步到位。"],
  ["我", "我感觉自己学得很慢。"],
  ["AI", "你不需要追上所有更新，只需要持续完成一个个小作品。"],
  ["我", "我不知道自己适合做什么。"],
  ["AI", "先把你真实感兴趣的东西列出来，我们从一个能完成的小项目开始。"]
];

export function ChatSection() {
  return (
    <section id="friend" className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_62%,rgba(94,235,255,.11),transparent_35%)]" />
      <div className="section-ghost left-[8vw] top-[10%]">FRIEND</div>
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="sticky top-28">
            <div className="eyebrow">AI As A Friend</div>
            <h2 className="display-title mt-5 text-[clamp(46px,7vw,108px)]">
              从提问，
              <br />
              到<span className="impact-word">被理解</span>。
            </h2>
            <p className="body-copy mt-7 max-w-xl">
              它不是替我决定。它只是把我脑子里模糊的东西，照亮一点。
            </p>
          </div>
        </Reveal>

        <div className="space-y-5">
          {messages.map(([speaker, text], index) => {
            const isAi = speaker === "AI";
            return (
              <motion.div
                key={`${speaker}-${text}`}
                className={`flex ${isAi ? "justify-start" : "justify-end"}`}
                initial={{ opacity: 0, y: 26, x: isAi ? -18 : 18 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ delay: index * 0.08 }}
              >
                <div
                  className={`max-w-[76%] rounded-[8px] border p-5 ${
                    isAi
                      ? "border-electric/25 bg-electric/8 shadow-glow"
                      : "border-white/12 bg-white/[0.06]"
                  }`}
                >
                  <div className="mb-2 font-mono text-xs text-white/40">{speaker}</div>
                  <p className="text-lg leading-8 text-white/82">{text}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
