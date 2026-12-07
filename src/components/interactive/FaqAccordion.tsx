"use client";

import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";

export interface FaqItem {
  category: string;
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [query, setQuery] = useState("");
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const filtered = items.filter((item) =>
    `${item.category} ${item.question} ${item.answer}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a95a8]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions (e.g., BBL, license, consultation, recovery)..."
          aria-label="Search frequently asked questions"
          className="w-full rounded-2xl border border-[#c5cdd9]/20 bg-[#0a1120] py-3.5 pl-11 pr-4 text-sm text-[#f4f6f9] placeholder:text-[#8a95a8]"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="glass-obsidian rounded-2xl p-8 text-center text-sm text-[#8a95a8]">
          No matching questions found. Ask Design AI Concierge or call (305) 593-0056.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.question}
                className="glass-obsidian overflow-hidden rounded-2xl"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <div>
                    <span className="font-mono-tech block text-[10px] uppercase tracking-[0.2em] text-[#9ad1e6]">
                      {item.category}
                    </span>
                    <span className="mt-1 block text-base font-medium text-[#f4f6f9]">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#9ad1e6] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#c5cdd9]/12 px-6 py-4 text-sm leading-relaxed text-[#c5cdd9]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
