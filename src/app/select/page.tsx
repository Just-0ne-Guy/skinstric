"use client";

import { useRouter } from "next/navigation";
import { IoCaretBack, IoCaretForward } from "react-icons/io5";
import Navbar from "@/src/components/Navbar";
import { useState } from "react";

export default function Select() {
  const router = useRouter();
  const [hovered, setHovered] = useState<string | null>(null);
  const categories = [
    {
      name: "DEMOGRAPHICS",
      position: "col-start-1 row-start-1",
      enabled: true,
      color: "bg-[#e1e2e6]",
    },
    {
      name: "COSMETIC CONCERNS",
      position: "col-start-1 row-start-2",
      enabled: false,
      color: "bg-[#f1f1f3]",
    },
    {
      name: "SKIN TYPE DETAILS",
      position: "col-start-2 row-start-1",
      enabled: false,
      color: "bg-[#f1f1f3]",
    },
    {
      name: "WEATHER",
      position: "col-start-2 row-start-2",
      enabled: false,
      color: "bg-[#f1f1f3]",
    },
  ];

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="relative flex min-h-[calc(100dvh-64px)] items-center justify-center overflow-hidden">
        {/* Page Description */}
        <div className="absolute left-8 top-4">
          <h2 className="mb-3 text-sm font-semibold">A.I. ANALYSIS</h2>

          <p className="text-sm leading-5">
            A.I. HAS ESTIMATED THE FOLLOWING.
            <br />
            FIX ESTIMATED INFORMATION IF NEEDED.
          </p>
        </div>

        {/* Analysis Diamonds */}
        <div className="group/analysis relative flex items-center justify-center">
          {/* Expanding Background Diamonds */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div
              key={hovered || "closing"}
              className={`analysis-diamond ${
                hovered ? "diamond-expand" : "diamond-collapse"
              }`}
            />{" "}
          </div>

          {/* Category Grid */}
          <div className="relative z-10 grid rotate-45 grid-cols-2 grid-rows-2 gap-2">
            {categories.map((category) => (
              <button
                key={category.name}
                onMouseEnter={() => setHovered(category.name)}
                onMouseLeave={() => setHovered(null)}
                aria-disabled={!category.enabled}
                onClick={() => {
                  if (category.enabled) {
                    router.push("/summary");
                  }
                }}
                className={`
    ${category.position}
    ${category.color}
    flex h-[110px] w-[110px]
    items-center justify-center
    transition-colors duration-300
    hover:bg-[#cdd0d7]
    md:h-[170px] md:w-[170px]
    ${category.enabled ? "cursor-pointer" : "cursor-not-allowed"}
  `}
              >
                <span className="max-w-[150px] -rotate-45 text-center text-xs font-semibold text-[#1a1b1c] md:text-sm">
                  {category.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Back Button */}
        <button
          onClick={() => router.push("/result")}
          className="group absolute bottom-8 left-8 flex items-center gap-5"
        >
          <div className="flex h-8 w-8 rotate-45 items-center justify-center border border-[#1a1b1c] transition-transform duration-300 group-hover:scale-125">
            <IoCaretBack className="-rotate-45" />
          </div>

          <span className="text-sm font-semibold">BACK</span>
        </button>

        {/* Get Summary Button */}
        <button
          onClick={() => router.push("/summary")}
          className="group absolute bottom-8 right-8 flex items-center gap-5"
        >
          <span className="text-sm font-semibold">GET SUMMARY</span>

          <div className="flex h-8 w-8 rotate-45 items-center justify-center border border-[#1a1b1c] transition-transform duration-300 group-hover:scale-125">
            <IoCaretForward className="-rotate-45" />
          </div>
        </button>
      </section>
    </main>
  );
}
