"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { PromptGenerator } from "@/components/PromptGenerator";
import { Reveal } from "@/components/Reveal";
import { images, type JourneyImage } from "@/data/images";

export function Ending({
  onOpenImage
}: {
  onOpenImage: (image: JourneyImage) => void;
}) {
  const archive = images.slice(0, 8);
  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="ending" className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_16%,rgba(94,235,255,.13),transparent_34%)]" />
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <div className="mx-auto max-w-5xl text-center">
            <div className="eyebrow mb-6">Keep Moving</div>
            <h2 className="display-title text-[clamp(46px,7vw,116px)]">
              我不可能追上每一次更新。
              <br />
              但我可以一直向前。
            </h2>
            <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-white/62">
              AI 迭代得太快了。我知道，我不可能永远追上每一次更新。但也许这个时代真正重要的，
              不是永远不掉队，而是保持好奇，保持行动，保持创造。做好自己，无限进步。
            </p>
          </div>
        </Reveal>

        <div className="mt-14 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => jumpTo("creation")}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:scale-[1.03]"
          >
            查看我的作品
            <ArrowUpRight size={16} />
          </button>
          <button
            onClick={() => document.getElementById("prompt-generator")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 rounded-full border border-white/16 px-6 py-3 text-sm font-semibold text-white/82 transition hover:border-electric/60 hover:text-electric"
          >
            <Sparkles size={16} />
            生成我的第一条 Prompt
          </button>
        </div>

        <motion.div
          className="mt-20 grid grid-cols-4 gap-3 md:grid-cols-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {archive.map((image, index) => (
            <button
              key={image.id}
              onClick={() => onOpenImage(image)}
              className={`image-shell h-32 rounded-[8px] opacity-80 transition hover:opacity-100 ${
                index % 2 ? "translate-y-5" : ""
              }`}
            >
              <img src={image.src} alt={image.title} className={image.rotate ? "rotate-90 scale-[1.4]" : ""} />
            </button>
          ))}
        </motion.div>

        <div id="prompt-generator" className="mx-auto mt-24 max-w-3xl">
          <PromptGenerator />
        </div>

        <Reveal className="mt-24 text-center">
          <p className="display-title text-[clamp(66px,11vw,176px)] text-white">
            从一句话开始。
          </p>
        </Reveal>
      </div>
    </section>
  );
}
