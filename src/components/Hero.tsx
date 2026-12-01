
"use client";

import { useState } from "react";
import Link from "next/link";
import { IoCaretBack, IoCaretForward } from "react-icons/io5";

export default function Hero() {
  const [hovered, setHovered] = useState<"left" | "right" | null>(null);

  return (
    <section className="relative flex min-h-[calc(100dvh-64px)] items-center justify-center overflow-hidden">

      {/* Left Diamond */}
      <div
        className={`absolute -left-[250px] hidden h-[500px] w-[500px] rotate-45 border border-dotted border-gray-400 transition-all duration-700 lg:block ${
          hovered === "right"
            ? "opacity-0 -translate-x-32"
            : "opacity-100"
        }`}
      />

      {/* Right Diamond */}
      <div
        className={`absolute -right-[250px] hidden h-[500px] w-[500px] rotate-45 border border-dotted border-gray-400 transition-all duration-700 lg:block ${
          hovered === "left"
            ? "opacity-0 translate-x-32"
            : "opacity-100"
        }`}
      />

      {/* Discover AI Button */}
      <button
        onMouseEnter={() => setHovered("left")}
        onMouseLeave={() => setHovered(null)}
        className={`group absolute left-8 z-20 hidden items-center gap-5 transition-opacity duration-500 lg:flex ${
          hovered === "right"
            ? "pointer-events-none opacity-0"
            : "opacity-100"
        }`}
      >
        <div className="flex h-8 w-8 rotate-45 items-center justify-center border border-[#1a1b1c] transition-transform duration-300 group-hover:scale-125">
          <IoCaretBack className="-rotate-45" />
        </div>

        <span className="text-sm font-semibold">
          DISCOVER A.I.
        </span>
      </button>

      {/* Main Heading */}
      <h1
        className={`z-10 text-center text-[56px] font-normal leading-none tracking-[-0.07em] transition-transform duration-700 ease-in-out sm:text-[80px] lg:text-[128px] ${
          hovered === "left"
            ? "lg:translate-x-[15vw]"
            : hovered === "right"
            ? "lg:-translate-x-[15vw]"
            : "translate-x-0"
        }`}
      >
        Sophisticated
        <br />
        skincare
      </h1>

      {/* Take Test Button */}
      <Link
        href="/testing"
        onMouseEnter={() => setHovered("right")}
        onMouseLeave={() => setHovered(null)}
        className={`group absolute right-8 z-20 hidden items-center gap-5 transition-opacity duration-500 lg:flex ${
          hovered === "left"
            ? "pointer-events-none opacity-0"
            : "opacity-100"
        }`}
      >
        <span className="text-sm font-semibold">
          TAKE TEST
        </span>

        <div className="flex h-8 w-8 rotate-45 items-center justify-center border border-[#1a1b1c] transition-transform duration-300 group-hover:scale-125">
          <IoCaretForward className="-rotate-45" />
        </div>
      </Link>

      {/* Bottom Description */}
      <p className="absolute bottom-8 left-8 hidden max-w-[320px] text-sm uppercase leading-5 lg:block">
        Skinstric developed an A.I. that creates a
        highly-personalized routine tailored to
        what your skin needs.
      </p>

      {/* Mobile Button */}
      <Link
        href="/testing"
        className="absolute bottom-16 flex items-center gap-4 lg:hidden"
      >
        <span className="text-sm font-semibold">
          ENTER EXPERIENCE
        </span>

        <div className="flex h-8 w-8 rotate-45 items-center justify-center border border-[#1a1b1c]">
          <IoCaretForward className="-rotate-45" />
        </div>
      </Link>

    </section>
  );
}
