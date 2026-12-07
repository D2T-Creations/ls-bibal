"use client";

import { useState } from "react";
import { Flame, X } from "lucide-react";

export function NameExplainerCard() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <section className="relative rounded-[20px] border border-[#E2CEB0] bg-[#FFFBF4] p-5 sm:p-6">
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss explainer"
        className="absolute right-4 top-4 inline-flex h-7 w-7 items-center justify-center rounded-full text-[#6F5B4E] transition-colors hover:bg-[#F5E6CC] hover:text-[#3A1A0F] cursor-pointer"
      >
        <X className="h-4 w-4" />
      </button>

      <div className="flex items-start gap-3 pr-8">
        <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F5E6CC] text-[#D9822B]">
          <Flame className="h-4 w-4" />
        </span>
        <div className="space-y-1.5">
          <h2 className="font-serif-editorial text-lg font-bold text-[#3A1A0F]">
            The name, in 84 seconds.
          </h2>
          <p className="text-sm leading-relaxed text-[#5A2A18] max-w-2xl">
            <strong className="text-[#3A1A0F]">गीतालॉक</strong> pairs the
            Bhagavad Gītā with a quiet daily space to read each verse, listen
            to its Sanskrit recitation, and reflect at your own pace.
          </p>
        </div>
      </div>
    </section>
  );
}
