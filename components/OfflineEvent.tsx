"use client";

import { ScrollImageShowcase } from "@/components/ScrollImageShowcase";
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
    <ScrollImageShowcase
      id="offline"
      eyebrow="First Offline Event"
      ghost="SERVE"
      images={eventImages.slice(0, 2)}
      onOpenImage={onOpenImage}
      titleClassName="text-[clamp(42px,5.7vw,88px)]"
      title={
        <>
          <span className="block whitespace-nowrap">我第一次看见，</span>
          <span className="block whitespace-nowrap">
            想法可以<span className="impact-word">服务别人</span>。
          </span>
        </>
      }
      body="那些作品不只是展示。它们开始靠近真实的人，真实的问题。"
      footer={
        <div className="grid max-w-xl gap-3">
          {products.map(([title, text]) => (
            <div key={title} className="border-l border-ember/45 pl-5">
              <div className="font-mono text-xs uppercase text-ember/80">Exhibit Label</div>
              <h3 className="mt-2 text-xl font-semibold">{title}</h3>
              <p className="mt-1 text-sm leading-6 text-white/55">{text}</p>
            </div>
          ))}
        </div>
      }
    />
  );
}
