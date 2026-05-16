"use client";

import { Check, Copy, WandSparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";

export function PromptGenerator() {
  const [idea, setIdea] = useState("我想做一个个人主页");
  const [generated, setGenerated] = useState(false);
  const [copied, setCopied] = useState(false);

  const normalizedIdea = useMemo(
    () =>
      idea
        .trim()
        .replace(/^我想(要)?做(一个)?/, "")
        .replace(/^一款/, "")
        .trim(),
    [idea]
  );

  const prompt = useMemo(
    () => `我想做一个【${normalizedIdea || idea || "我的想法"}】。
我的基础是初学者。
请你先不要直接写代码，先帮我拆成：
1. 目标用户
2. 核心功能
3. 页面结构
4. 第一版最小可行产品
5. 今天可以完成的第一步`,
    [idea, normalizedIdea]
  );

  const copyPrompt = async () => {
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="glass rounded-[8px] p-6 md:p-8">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-electric/12 text-electric">
          <WandSparkles size={18} />
        </div>
        <div>
          <div className="eyebrow text-white/62">Prompt Evolver</div>
          <div className="mt-1 text-xl font-black">Prompt 进化器</div>
          <div className="text-sm text-white/45">把一句想法变成第一版行动提示词</div>
        </div>
      </div>
      <div className="flex flex-col gap-3 md:flex-row">
        <input
          value={idea}
          onChange={(event) => setIdea(event.target.value)}
          className="min-h-12 flex-1 rounded-[8px] border border-white/12 bg-black/40 px-4 text-white outline-none transition placeholder:text-white/30 focus:border-electric/60"
          placeholder="输入一个简单想法"
        />
        <button
          onClick={() => setGenerated(true)}
          className="ghost-button min-h-12 rounded-[8px]"
        >
          生成 Prompt
        </button>
      </div>

      <AnimatePresence>
        {generated && (
          <motion.div
            className="mt-5 rounded-[8px] border border-electric/18 bg-electric/[0.06] p-5"
            initial={{ opacity: 0, y: 18, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: 8, height: 0 }}
          >
            <pre className="whitespace-pre-wrap font-sans text-sm leading-7 text-white/78">
              {prompt}
            </pre>
            <button
              onClick={copyPrompt}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm text-white/78 transition hover:border-electric/50 hover:text-electric"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "已复制" : "复制结果"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
