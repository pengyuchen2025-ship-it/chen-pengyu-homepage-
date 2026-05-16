"use client";

import { ScrollImageShowcase } from "@/components/ScrollImageShowcase";
import { getImagesBySection, type JourneyImage } from "@/data/images";

export function ImageContestWall({
  onOpenImage
}: {
  onOpenImage: (image: JourneyImage) => void;
}) {
  const contestImages = getImagesBySection("contest").slice(0, 7);

  return (
    <ScrollImageShowcase
      id="contest"
      eyebrow="GPT Image 2.0 Contest"
      ghost="FUTURE"
      images={contestImages}
      onOpenImage={onOpenImage}
      variant="wheel"
      title={
        <>
          几百个人，
          <br />
          同时<span className="impact-word">生成未来</span>。
        </>
      }
      body="图像不断刷出。风格、想法、热情，在同一块屏幕里加速。"
      footer={
        <p className="serif-punch max-w-xl text-[clamp(28px,3vw,52px)] leading-tight text-white/86">
          那不是一次比赛。
          <br />
          更像是一群人同时看见了未来的一角。
        </p>
      }
    />
  );
}
