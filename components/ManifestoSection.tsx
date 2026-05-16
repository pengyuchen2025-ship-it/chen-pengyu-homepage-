"use client";

import { motion } from "framer-motion";

const lines = [
  "不是等会了再做。",
  "是先做，然后边做边会。",
  "想法不再只能停在脑子里。",
  "普通人，也可以开始创造。"
];

export function ManifestoSection() {
  return (
    <section id="manifesto" className="section-pad relative flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-black" />
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      <div className="section-ghost left-1/2 top-[8%] -translate-x-1/2">MANIFESTO</div>
      <div className="relative mx-auto max-w-7xl">
        <div className="eyebrow mb-12 text-white/50">Manifesto</div>
        <div className="space-y-5">
          {lines.map((line, index) => (
            <motion.p
              key={line}
              className="display-title text-[clamp(48px,8vw,136px)] text-white"
              initial={{ opacity: 0.08, x: index % 2 ? 80 : -80, filter: "blur(12px)" }}
              whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              viewport={{ once: false, amount: 0.6 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              {line}
            </motion.p>
          ))}
        </div>
        <motion.p
          className="display-title mt-20 text-right text-[clamp(92px,17vw,260px)] text-electric"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          做就行了。
        </motion.p>
      </div>
    </section>
  );
}
