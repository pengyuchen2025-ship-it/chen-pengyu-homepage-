"use client";

import { motion } from "framer-motion";
import { BookOpen, Brain, CalendarDays, Feather, HeartPulse, TimerReset } from "lucide-react";
import { gaokaoCards } from "@/data/chapters";
import { Reveal } from "@/components/Reveal";

const icons = [BookOpen, Brain, Feather, CalendarDays, HeartPulse, TimerReset];

export function GaokaoCards() {
  return (
    <section id="gaokao" className="section-pad relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_28%,rgba(245,158,11,.12),transparent_34%)]" />
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <div className="max-w-4xl">
            <div className="eyebrow text-ember/80">Gaokao Toolkit</div>
            <h2 className="display-title mt-5 text-[clamp(46px,7vw,112px)]">
              它陪我走过高考。
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/62">
              AI 不是替我考试，但它让我少了一点孤军奋战的感觉。
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {gaokaoCards.map((card, index) => {
            const Icon = icons[index];
            return (
              <motion.div
                key={card.title}
                className="glass group min-h-[220px] rounded-[8px] p-7 transition hover:-translate-y-2 hover:border-ember/55 hover:shadow-warm"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-12%" }}
                transition={{ delay: index * 0.06, duration: 0.65 }}
              >
                <div className="mb-10 flex h-12 w-12 items-center justify-center rounded-full border border-ember/35 bg-ember/10 text-ember">
                  <Icon size={20} />
                </div>
                <h3 className="text-2xl font-semibold">{card.title}</h3>
                <p className="mt-4 leading-7 text-white/58">{card.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
