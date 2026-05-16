"use client";

import { useEffect, useState } from "react";
import { Background } from "@/components/Background";
import { ChatSection } from "@/components/ChatSection";
import { ChapterNav } from "@/components/ChapterNav";
import { DigitalForest } from "@/components/DigitalForest";
import { Ending } from "@/components/Ending";
import { GaokaoCards } from "@/components/GaokaoCards";
import { Hero } from "@/components/Hero";
import { IdentityProgress } from "@/components/IdentityProgress";
import { ImageContestWall } from "@/components/ImageContestWall";
import { ImageModal } from "@/components/ImageModal";
import { ManifestoSection } from "@/components/ManifestoSection";
import { ModelGalaxy } from "@/components/ModelGalaxy";
import { OfflineEvent } from "@/components/OfflineEvent";
import { PortalSection } from "@/components/PortalSection";
import { ProjectGallery } from "@/components/ProjectGallery";
import type { JourneyImage } from "@/data/images";

const sectionIds = [
  "hero",
  "deepseek",
  "gaokao",
  "galaxy",
  "friend",
  "creation",
  "offline",
  "forest",
  "contest",
  "manifesto",
  "ending"
];

export function ExperiencePage() {
  const [activeSection, setActiveSection] = useState("hero");
  const [selectedImage, setSelectedImage] = useState<JourneyImage | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { threshold: [0.22, 0.36, 0.5], rootMargin: "-12% 0px -45% 0px" }
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      document.documentElement.style.setProperty("--mx", `${event.clientX}px`);
      document.documentElement.style.setProperty("--my", `${event.clientY}px`);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="exhibition-shell min-h-screen">
      <Background />
      <IdentityProgress activeSection={activeSection} />
      <ChapterNav activeSection={activeSection} />
      <main>
        <Hero />
        <PortalSection onOpenImage={setSelectedImage} />
        <GaokaoCards />
        <ModelGalaxy />
        <ChatSection />
        <ProjectGallery onOpenImage={setSelectedImage} />
        <OfflineEvent onOpenImage={setSelectedImage} />
        <DigitalForest onOpenImage={setSelectedImage} />
        <ImageContestWall onOpenImage={setSelectedImage} />
        <ManifestoSection />
        <Ending onOpenImage={setSelectedImage} />
      </main>
      <ImageModal image={selectedImage} onClose={() => setSelectedImage(null)} />
    </div>
  );
}
