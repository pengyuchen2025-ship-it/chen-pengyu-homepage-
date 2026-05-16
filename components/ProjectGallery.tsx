"use client";

import { motion } from "framer-motion";
import clsx from "clsx";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/data/projects";
import type { JourneyImage } from "@/data/images";

export function ProjectGallery({
  onOpenImage
}: {
  onOpenImage: (image: JourneyImage) => void;
}) {
  return (
    <section id="creation" className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_18%,rgba(94,235,255,.14),transparent_32%),radial-gradient(circle_at_74%_60%,rgba(245,158,11,.1),transparent_32%)]" />
      <div className="section-ghost left-[-3vw] top-[6%]">CREATE</div>
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <div className="max-w-5xl">
            <div className="eyebrow">From Chat To Creation</div>
            <h2 className="display-title mt-5 text-[clamp(44px,7vw,112px)]">
              有一天，
              <br />
              我开始和 AI 一起
              <span className="impact-word">做东西</span>。
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-12 gap-5">
          {projects.map((project, index) => {
            const wide = project.image.aspect === "wide";
            return (
              <motion.button
                key={project.title}
                type="button"
                onClick={() => onOpenImage(project.image)}
                className={clsx(
                  "group relative col-span-12 overflow-hidden rounded-[8px] border border-white/12 bg-white/[0.04] text-left shadow-[0_24px_100px_rgba(0,0,0,.38)]",
                  wide ? "md:col-span-7" : "md:col-span-5",
                  index === 1 && "md:translate-y-16",
                  index === 2 && "md:-translate-y-6"
                )}
                initial={{ opacity: 0, y: 46 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-12%" }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -10 }}
              >
                <div className={`image-shell ${wide ? "h-[360px]" : "h-[560px]"} border-0`}>
                  <img
                    src={project.image.src}
                    alt={project.title}
                    style={{ objectPosition: project.image.objectPosition ?? "center center" }}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/28 to-transparent opacity-70" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="font-mono text-xs uppercase text-electric/80">
                    Project 0{index + 1}
                  </div>
                  <h3 className="mt-3 text-3xl font-semibold text-white">{project.title}</h3>
                  <div className="mt-5 grid max-h-0 gap-3 overflow-hidden text-sm leading-6 text-white/72 transition-all duration-500 group-hover:max-h-56">
                    <p>
                      <span className="text-white">想法：</span>
                      {project.idea}
                    </p>
                    <p>
                      <span className="text-white">协作：</span>
                      {project.collaboration}
                    </p>
                    <p>
                      <span className="text-white">结果：</span>
                      {project.result}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <Reveal className="mt-28">
          <div className="border-y border-white/12 py-12 text-center">
            <p className="display-title text-[clamp(42px,6vw,94px)] text-white">
              我第一次感受到，
              <br />
              想法可以落地。
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
