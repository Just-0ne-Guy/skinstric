"use client";

import { useState } from "react";
import Link from "next/link";
import { IoCaretBack, IoCaretForward } from "react-icons/io5";
import RotatingDiamonds from "./RotatingDdiamonds";

export default function Hero() {
  const [hovered, setHovered] = useState<"left" | "right" | null>(null);

  return (
    <section className="relative flex min-h-[calc(100dvh-64px)] items-center justify-center overflow-hidden">
     {/* Mobile Rotating Diamonds */}
<div className="pointer-events-none absolute inset-0 lg:hidden">
  <RotatingDiamonds className="w-[120vw] max-w-[700px]" />
</div>
      {/* Left Diamond */}
      <div
        className={`absolute -left-[250px] hidden h-[500px] w-[500px] rotate-45 border border-dotted border-gray-400 transition-all duration-700 lg:block ${
          hovered === "right" ? "opacity-0 -translate-x-32" : "opacity-100"
        }`}
      />

      {/* Right Diamond */}
      <div
        className={`absolute -right-[250px] hidden h-[500px] w-[500px] rotate-45 border border-dotted border-gray-400 transition-all duration-700 lg:block ${
          hovered === "left" ? "opacity-0 translate-x-32" : "opacity-100"
        }`}
      />

      {/* Discover AI Button */}
      <button
        onMouseEnter={() => setHovered("left")}
        onMouseLeave={() => setHovered(null)}
        className={`group absolute left-8 z-20 hidden items-center gap-5 transition-opacity duration-500 lg:flex ${
          hovered === "right" ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <div className="flex h-8 w-8 rotate-45 items-center justify-center border border-[#1a1b1c] transition-transform duration-300 group-hover:scale-125">
          <IoCaretBack className="-rotate-45" />
        </div>

        <span className="text-sm font-semibold">DISCOVER A.I.</span>
      </button>

      {/* Main Heading */}
      <h1
        className={`relative z-10 -translate-y-20 text-center
    text-[clamp(36px,11vw,80px)] font-normal
    leading-none tracking-[-0.07em]
    transition-transform duration-700 ease-in-out
    lg:translate-y-0 lg:text-[128px] ${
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
      {/* Mobile Description */}
      <p className="absolute left-1/2 top-[calc(50%+10px)] z-10 w-[85%] max-w-[320px] -translate-x-1/2 text-center text-sm leading-5 text-[#777] lg:hidden">
        Skinstric developed an A.I. that creates a highly-personalized routine
        tailored to what your skin needs.
      </p>
      {/* Take Test Button */}
      <Link
        href="/testing"
        onMouseEnter={() => setHovered("right")}
        onMouseLeave={() => setHovered(null)}
        className={`group absolute right-8 z-20 hidden items-center gap-5 transition-opacity duration-500 lg:flex ${
          hovered === "left" ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <span className="text-sm font-semibold">TAKE TEST</span>

        <div className="flex h-8 w-8 rotate-45 items-center justify-center border border-[#1a1b1c] transition-transform duration-300 group-hover:scale-125">
          <IoCaretForward className="-rotate-45" />
        </div>
      </Link>

      {/* Bottom Description */}
      <p className="absolute bottom-8 left-8 hidden max-w-[320px] text-sm uppercase leading-5 lg:block">
        Skinstric developed an A.I. that creates a highly-personalized routine
        tailored to what your skin needs.
      </p>

      {/* Mobile Button */}
      <Link
        href="/testing"
        className="group absolute left-1/2 top-[calc(50%+110px)] z-20 flex -translate-x-1/2 items-center gap-5 whitespace-nowrap lg:hidden"
      >
        <span className="text-xs font-semibold">ENTER EXPERIENCE</span>

        <div className="flex h-8 w-8 rotate-45 items-center justify-center border border-[#1a1b1c] transition-transform duration-300 group-hover:scale-110">
          <IoCaretForward className="-rotate-45" />
        </div>
      </Link>
    </section>
  );
}
