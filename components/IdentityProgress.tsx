"use client";

import clsx from "clsx";
import { identities } from "@/data/chapters";

type Props = {
  activeSection: string;
};

const getActiveIdentity = (activeSection: string) =>
  identities.find((identity) => identity.range.includes(activeSection))?.label ??
  "旁观者";

export function IdentityProgress({ activeSection }: Props) {
  const current = getActiveIdentity(activeSection);

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <aside className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
      <div className="glass flex flex-col gap-3 rounded-full px-3 py-5">
        {identities.map((identity) => {
          const isActive = identity.label === current;
          return (
            <button
              key={identity.label}
              onClick={() => jumpTo(identity.id)}
              className="group relative flex items-center gap-3 text-left"
              aria-label={`跳转到身份：${identity.label}`}
            >
              <span
                className={clsx(
                  "h-2.5 w-2.5 rounded-full transition",
                  isActive
                    ? "bg-electric shadow-[0_0_18px_rgba(94,235,255,.9)]"
                    : "bg-white/24 group-hover:bg-white/60"
                )}
              />
              <span
                className={clsx(
                  "max-w-0 overflow-hidden whitespace-nowrap text-xs transition-all duration-300 group-hover:max-w-24",
                  isActive ? "max-w-24 text-white" : "text-white/52"
                )}
              >
                {identity.label}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
