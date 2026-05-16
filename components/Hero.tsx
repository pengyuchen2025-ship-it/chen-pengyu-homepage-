"use client";

import { ArrowDown, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-8 py-28"
    >
      <div className="absolute inset-x-[18%] top-[14%] h-[68%] rounded-[50%] border border-electric/18 opacity-70 blur-[1px]" />
      <motion.div
        className="absolute top-1/2 h-[62vh] w-[34vw] min-w-[420px] -translate-y-1/2 rounded-t-[45%] border border-electric/30 bg-gradient-to-b from-electric/14 via-aurora/8 to-transparent shadow-[0_0_120px_rgba(94,235,255,.18)]"
        initial={{ opacity: 0, scaleX: 0.5, filter: "blur(24px)" }}
        animate={{ opacity: 1, scaleX: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="relative z-10 mx-auto max-w-7xl text-center">
        <motion.div
          className="eyebrow mb-6 flex items-center justify-center gap-2"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Sparkles size={14} />
          Personal AI Awakening Archive
        </motion.div>
        <motion.h1
          className="display-title mx-auto max-w-6xl text-[clamp(58px,9vw,150px)]"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.16, delayChildren: 0.15 } }
          }}
        >
          {["从 DeepSeek 开始，", "我走进了 AI 世界。"].map((line) => (
            <motion.span
              key={line}
              className="block"
              variants={{
                hidden: { opacity: 0, y: 48, filter: "blur(16px)" },
                show: { opacity: 1, y: 0, filter: "blur(0px)" }
              }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              {line}
            </motion.span>
          ))}
        </motion.h1>
        <motion.p
          className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-white/68 md:text-xl"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.8 }}
        >
          起初，我只是想让它帮我解决高考里的问题。后来，我发现它不只会回答问题。
          它会陪我思考，帮我创作，让我第一次相信：普通人的想法，也可以被做出来。
        </motion.p>
        <motion.div
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.7 }}
        >
          <button
            onClick={() => jumpTo("deepseek")}
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black shadow-[0_0_48px_rgba(255,255,255,.18)] transition hover:scale-[1.03]"
          >
            开始这段旅程
          </button>
          <button
            onClick={() => jumpTo("creation")}
            className="rounded-full border border-white/18 px-6 py-3 text-sm font-semibold text-white/86 transition hover:border-electric/70 hover:text-electric"
          >
            查看我的作品
          </button>
        </motion.div>
      </div>
      <motion.button
        onClick={() => jumpTo("deepseek")}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/42"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
      >
        Scroll
        <ArrowDown size={17} />
      </motion.button>
    </section>
  );
}
