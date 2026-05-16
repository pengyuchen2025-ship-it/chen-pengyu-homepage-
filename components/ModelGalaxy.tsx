"use client";

import { motion } from "framer-motion";
import { modelNodes } from "@/data/chapters";
import { Reveal } from "@/components/Reveal";

export function ModelGalaxy() {
  return (
    <section id="galaxy" className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_64%_30%,rgba(139,92,246,.2),transparent_42%)]" />
      <div className="section-ghost right-[-6vw] top-[9%]">GALAXY</div>
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <div className="max-w-4xl">
            <div className="eyebrow text-aurora/90">AI Model Galaxy</div>
            <h2 className="display-title mt-5 text-[clamp(46px,7vw,112px)]">
              后来我才知道，
              <br />
              DeepSeek 只是<span className="impact-word">入口</span>。
            </h2>
          </div>
        </Reveal>

        <div className="thin-scrollbar mt-20 overflow-x-auto pb-10">
          <div className="relative h-[420px] min-w-[1220px]">
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1220 420" fill="none">
              <path
                d="M70 260 C 220 60, 360 330, 520 150 S 800 70, 940 250 S 1110 330, 1170 120"
                stroke="url(#line)"
                strokeWidth="1.2"
                strokeDasharray="7 10"
              />
              <defs>
                <linearGradient id="line" x1="0" x2="1">
                  <stop stopColor="#5EEBFF" />
                  <stop offset="0.5" stopColor="#8B5CF6" />
                  <stop offset="1" stopColor="#F59E0B" />
                </linearGradient>
              </defs>
            </svg>
            {modelNodes.map((node, index) => {
              const x = 70 + index * 135;
              const y = 220 + Math.sin(index * 1.12) * 110;
              return (
                <motion.div
                  key={node.name}
                  className="group absolute"
                  style={{ left: x, top: y }}
                  initial={{ opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.07 }}
                >
                  <div
                    className="h-5 w-5 rounded-full"
                    style={{
                      background: node.color,
                      boxShadow: `0 0 34px ${node.color}`
                    }}
                  />
                  <div className="absolute left-1/2 top-8 w-48 -translate-x-1/2 rounded-[8px] border border-white/12 bg-black/72 p-4 opacity-90 backdrop-blur transition group-hover:-translate-y-2 group-hover:border-white/30">
                    <div className="font-mono text-xs text-white/42">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <div className="mt-2 text-xl font-semibold">{node.name}</div>
                    <div className="mt-2 text-sm leading-6 text-white/55">{node.note}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
