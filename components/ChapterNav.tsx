"use client";

import { Menu, X } from "lucide-react";
import clsx from "clsx";
import { useState } from "react";
import { chapters } from "@/data/chapters";

export function ChapterNav({ activeSection }: { activeSection: string }) {
  const [open, setOpen] = useState(false);

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <div className="fixed right-6 top-6 z-50">
      <button
        onClick={() => setOpen((value) => !value)}
        className="glass flex h-12 w-12 items-center justify-center rounded-full text-white transition hover:border-electric/50 hover:text-electric"
        aria-label="打开章节导航"
      >
        {open ? <X size={19} /> : <Menu size={19} />}
      </button>

      {open && (
        <div className="glass mt-4 w-[320px] rounded-[8px] p-4">
          <div className="eyebrow mb-4">Chapter Index</div>
          <div className="space-y-1">
            {chapters.map((chapter, index) => (
              <button
                key={chapter.id}
                onClick={() => jumpTo(chapter.id)}
                className={clsx(
                  "grid w-full grid-cols-[38px_1fr] gap-3 rounded-[6px] px-3 py-3 text-left transition",
                  activeSection === chapter.id
                    ? "bg-white/12 text-white"
                    : "text-white/58 hover:bg-white/8 hover:text-white"
                )}
              >
                <span className="font-mono text-xs text-electric/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block text-sm font-semibold">{chapter.title}</span>
                  <span className="block text-xs text-white/42">{chapter.label}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
