"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";
import { PromptGenerator } from "@/components/PromptGenerator";
import { Reveal } from "@/components/Reveal";

export function Ending() {
  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="ending" className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_16%,rgba(94,235,255,.13),transparent_34%)]" />
      <div className="section-ghost left-1/2 top-[7%] -translate-x-1/2">FORWARD</div>
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <div className="mx-auto max-w-5xl text-center">
            <div className="eyebrow mb-6">Keep Moving</div>
            <h2 className="display-title text-[clamp(46px,7vw,116px)]">
              我不可能追上每一次更新。
              <br />
              但我可以一直<span className="impact-word">向前</span>。
            </h2>
            <p className="body-copy mx-auto mt-8 max-w-3xl">
              不必追上每一次更新。保持好奇，保持行动，保持创造。
            </p>
          </div>
        </Reveal>

        <div className="mt-14 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => jumpTo("creation")}
            className="ghost-button"
          >
            查看我的作品
            <ArrowUpRight size={16} />
          </button>
          <button
            onClick={() => document.getElementById("prompt-generator")?.scrollIntoView({ behavior: "smooth" })}
            className="ghost-button"
          >
            <Sparkles size={16} />
            生成我的第一条 Prompt
          </button>
        </div>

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
