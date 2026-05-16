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
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-24 md:px-8"
    >
      <div className="absolute inset-x-[10%] top-[8%] h-[78%] rounded-[50%] border border-electric/12 opacity-70 blur-[1px]" />
      <div className="section-ghost left-1/2 top-[12%] -translate-x-1/2 opacity-[0.035]">
        EVOLUTION
      </div>
      <motion.div
        className="absolute top-1/2 h-[66vh] w-[30vw] min-w-[320px] -translate-y-1/2 rounded-t-[46%] border border-electric/24 bg-gradient-to-b from-electric/12 via-aurora/7 to-transparent shadow-[0_0_140px_rgba(94,235,255,.16)] md:min-w-[430px]"
        initial={{ opacity: 0, scaleX: 0.5, filter: "blur(24px)" }}
        animate={{ opacity: 1, scaleX: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="relative z-10 mx-auto max-w-7xl text-center">
        <motion.div
          className="eyebrow mb-7 flex items-center justify-center gap-2 text-white/56"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Sparkles size={14} />
          Personal AI Evolution Archive
        </motion.div>
        <motion.h1
          className="display-title mx-auto max-w-6xl text-[clamp(70px,13vw,210px)]"
          aria-label="我的 AI 使用进化史"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.16, delayChildren: 0.15 } }
          }}
        >
          <motion.span
            className="block"
            variants={{
              hidden: { opacity: 0, y: 48, filter: "blur(16px)" },
              show: { opacity: 1, y: 0, filter: "blur(0px)" }
            }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            我的
          </motion.span>
          <motion.span
            className="flex items-baseline justify-center gap-[0.08em]"
            variants={{
              hidden: { opacity: 0, y: 48, filter: "blur(16px)" },
              show: { opacity: 1, y: 0, filter: "blur(0px)" }
            }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="hero-ai">AI</span>
            <span>使用</span>
          </motion.span>
          <motion.span
            className="outline-word block"
            variants={{
              hidden: { opacity: 0, y: 48, filter: "blur(16px)" },
              show: { opacity: 1, y: 0, filter: "blur(0px)" }
            }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            进化史
          </motion.span>
        </motion.h1>
        <motion.p
          className="body-copy mx-auto mt-8 max-w-2xl whitespace-pre-line text-white/68"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.8 }}
        >
          {"从第一次提问，\n到第一次创造。"}
        </motion.p>
        <motion.div
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.7 }}
        >
          <button
            onClick={() => jumpTo("deepseek")}
            className="ghost-button"
          >
            进入档案
          </button>
          <button
            onClick={() => jumpTo("creation")}
            className="ghost-button"
          >
            作品切片
          </button>
        </motion.div>
      </div>
      <motion.button
        onClick={() => jumpTo("deepseek")}
        className="eyebrow absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/42"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
      >
        Scroll To Enter
        <ArrowDown size={17} />
      </motion.button>
    </section>
  );
}
