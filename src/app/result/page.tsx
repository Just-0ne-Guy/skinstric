"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { IoCaretBack, IoCaretForward } from "react-icons/io5";
import Image from "next/image";
import Navbar from "@/src/components/Navbar";
import RotatingDiamonds from "@/src/components/RotatingDdiamonds";
import { submitImage } from "@/src/lib/api";
import AnalysisLoading from "@/src/components/AnalysisLoading";

export default function Result() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [image, setImage] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showCameraPopup, setShowCameraPopup] = useState(false);
  const handleGalleryClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      e.target.value = "";
      return;
    }

    setError("");

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImage(reader.result);
      }
    };

    reader.onerror = () => {
      setError("Unable to read the selected image.");
    };

    reader.readAsDataURL(file);
    e.target.value = "";
  };

  // Analyze uploaded image
  const handleAnalyze = async () => {
    if (!image || loading) return;

    setLoading(true);
    setError("");

    try {
      const demographics = await submitImage(image);

      console.log("Demographics:", demographics);

      localStorage.setItem("demographics", JSON.stringify(demographics));

      router.push("/select");
    } catch (error) {
      console.error(error);

      setError("Unable to analyze image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="relative flex min-h-[calc(100dvh-64px)] items-center justify-center overflow-hidden px-6 py-24">
        {loading && <AnalysisLoading />}
        {/* Page Title */}
        <h2 className="absolute left-8 top-4 text-sm font-semibold">
          TO START ANALYSIS
        </h2>

        {/* Image Preview */}
        <div className="absolute right-8 top-12 z-20 md:top-4">
          <p className="mb-2 text-xs">Preview</p>

          <div className="flex h-20 w-20 items-center justify-center overflow-hidden border border-gray-400 md:h-28 md:w-28">
            {image && (
              <img
                src={image}
                alt="Uploaded preview"
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>

        {/* Camera and Gallery Options */}
        <div className="flex flex-col items-center gap-16 md:flex-row md:gap-8 xl:gap-[18vw]">
          {/* Camera Option */}
          <div className="relative flex h-[340px] w-[340px] items-center justify-center md:h-[430px] md:w-[430px]">
            <RotatingDiamonds className="w-[360px] md:w-[540px]" />

            <button
              onClick={() => setShowCameraPopup(true)}
              aria-label="Open camera"
              className="relative z-10 flex h-32 w-32 items-center justify-center transition-transform duration-300 hover:scale-110 md:h-36 md:w-36"
            >
              <Image
                src="/images/camera-icon.webp"
                alt="Camera"
                width={128}
                height={128}
                className="h-full w-full object-contain"
              />
            </button>

            {/* connector line */}
            <svg
              className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden overflow-visible md:block"
              width="120"
              height="110"
              viewBox="0 0 120 110"
            >
              <line
                x1="45"
                y1="-45"
                x2="110"
                y2="-105"
                stroke="#1a1b1c"
                strokeWidth="1"
              />

              <circle
                cx="110"
                cy="-105"
                r="2"
                fill="#fcfcfc"
                stroke="#1a1b1c"
              />
            </svg>

            {/* Camera Permission Popup */}
            {showCameraPopup && (
              <div
                role="dialog"
                aria-label="Camera permission"
                className="absolute left-1/2 top-[calc(50%+80px)] z-40 w-[300px] -translate-x-1/2 bg-[#1a1b1c] text-white md:left-[calc(50%+120px)] md:top-[calc(50%-35px)] md:w-[352px] md:translate-x-0"
              >
                {/* Popup Title */}
                <div className="min-h-[88px] px-4 py-5">
                  <p className="text-base font-semibold">
                    ALLOW A.I. TO ACCESS YOUR CAMERA
                  </p>
                </div>

                {/* Popup Buttons */}
                <div className="flex items-center justify-end gap-12 border-t border-white px-4 py-2">
                  <button
                    onClick={() => setShowCameraPopup(false)}
                    className="text-sm font-medium text-[#a0a4ab] transition-colors hover:text-white"
                  >
                    DENY
                  </button>

                  <button
                    onClick={() => {
                      setShowCameraPopup(false);
                      router.push("/camera");
                    }}
                    className="text-sm font-semibold transition-colors hover:text-gray-300"
                  >
                    ALLOW
                  </button>
                </div>
              </div>
            )}

            {/* Camera Label */}
            <p className="pointer-events-none absolute left-[calc(50%+120px)] top-[calc(50%-120px)] hidden whitespace-nowrap text-left text-sm font-normal leading-6 md:block">
              ALLOW A.I.
              <br />
              TO SCAN YOUR FACE
            </p>

            {/* mobile label */}
            <p className="pointer-events-none absolute bottom-0 text-center text-xs font-medium uppercase md:hidden">
              ALLOW A.I.
              <br />
              TO SCAN YOUR FACE
            </p>
          </div>
          {/* Gallery Option */}
          <div className="relative flex h-[340px] w-[340px] items-center justify-center md:h-[430px] md:w-[430px]">
            <RotatingDiamonds className="w-[360px] md:w-[540px]" />

            <button
              onClick={handleGalleryClick}
              aria-label="Upload image from gallery"
              className="relative z-10 flex h-32 w-32 items-center justify-center transition-transform duration-300 hover:scale-110 md:h-36 md:w-36"
            >
              <Image
                src="/images/gallery-icon.webp"
                alt="Gallery"
                width={144}
                height={144}
                className="h-full w-full object-contain"
              />
            </button>

            {/* Gallery Connector */}
            <svg
              className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden overflow-visible md:block"
              width="120"
              height="110"
              viewBox="0 0 120 110"
            >
              <line
                x1="-45"
                y1="45"
                x2="-110"
                y2="105"
                stroke="#1a1b1c"
                strokeWidth="1"
              />

              <circle
                cx="-110"
                cy="105"
                r="2"
                fill="#fcfcfc"
                stroke="#1a1b1c"
              />
            </svg>

            {/* Gallery Label */}
            <p className="pointer-events-none absolute right-[calc(50%+120px)] top-[calc(50%+100px)] hidden whitespace-nowrap text-right text-sm font-normal leading-6 md:block">
              ALLOW A.I.
              <br />
              ACCESS GALLERY
            </p>

            {/* mobile label */}
            <p className="pointer-events-none absolute bottom-0 text-center text-xs font-medium uppercase md:hidden">
              ALLOW A.I.
              <br />
              ACCESS GALLERY
            </p>
          </div>
        </div>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImageUpload}
        />

        {/* Error Message */}
        {error && (
          <p role="alert" className="absolute bottom-20 text-sm text-red-500">
            {error}
          </p>
        )}

        {/* Back Button */}
        <button
          onClick={() => router.push("/testing")}
          className="group absolute bottom-8 left-8 z-20 flex items-center gap-5"
        >
          <div className="flex h-8 w-8 rotate-45 items-center justify-center border border-[#1a1b1c] transition-transform duration-300 group-hover:scale-125">
            <IoCaretBack className="-rotate-45" />
          </div>

          <span className="text-sm font-semibold">BACK</span>
        </button>

        {/* Proceed Button */}
        {image && !loading && (
          <button
            onClick={handleAnalyze}
            className="group absolute bottom-8 right-8 z-20 flex items-center gap-5"
          >
            <span className="text-sm font-semibold">PROCEED</span>

            <div className="flex h-8 w-8 rotate-45 items-center justify-center border border-[#1a1b1c] transition-transform duration-300 group-hover:scale-125">
              <IoCaretForward className="-rotate-45" />
            </div>
          </button>
        )}
      </section>
    </main>
  );
}
