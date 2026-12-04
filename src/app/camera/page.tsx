"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { IoCaretBack } from "react-icons/io5";
import CameraLoading from "@/src/components/CameraLoading";
import Navbar from "@/src/components/Navbar";
import AnalysisLoading from "@/src/components/AnalysisLoading";
import { submitImage } from "@/src/lib/api";

export default function Camera() {
  const router = useRouter();

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [photo, setPhoto] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  
  // Start the camera
  useEffect(() => {
    if (photo) return;

    let stream: MediaStream | null = null;
    let cancelled = false;

    const startCamera = async () => {
      try {
        setError("");
        setReady(false);

        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: "user",
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });

        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

       if (videoRef.current) {
  videoRef.current.srcObject = stream;
  await videoRef.current.play();

  await new Promise<void>((resolve) => {
    setTimeout(resolve, 5000);
  });

  if (!cancelled) {
    setReady(true);
  }
}
      } catch {
        stream?.getTracks().forEach((track) => track.stop());

        if (!cancelled) {
          setError(
            "Unable to access camera. Please check your camera permissions.",
          );
        }
      }
    };

    startCamera();

    // Stop the camera when leaving the page
    return () => {
      cancelled = true;
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [photo, retry]);

  // Capture a selfie
  const takePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas || !ready) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");

    if (!context) return;

    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    const image = canvas.toDataURL("image/jpeg", 0.9);

    setPhoto(image);
    setReady(false);
  };

  // Retake the selfie
  const retakePhoto = () => {
    setError("");
    setPhoto(null);
  };

  // Submit the captured selfie
  const handleAnalyze = async () => {
    if (!photo || loading) return;

    setLoading(true);
    setError("");

    try {
      const demographics = await submitImage(photo);

      localStorage.setItem("demographics", JSON.stringify(demographics));

      router.push("/select");
    } catch {
      setError("Unable to analyze image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="relative flex min-h-[calc(100dvh-64px)] items-center justify-center overflow-hidden bg-[#1a1b1c]">
        {/* Loading Screen */}
        {loading && <AnalysisLoading />}

        {/* Live Camera Feed */}
        <video
  ref={videoRef}
  autoPlay
  playsInline
  muted
  className={`absolute inset-0 h-full w-full scale-x-[-1] object-cover ${
    photo || !ready ? "opacity-0" : "opacity-100"
  }`}
/>

        {/* Captured Selfie */}
        {photo && (
          <img
            src={photo}
            alt="Captured selfie"
            className="absolute inset-0 h-full w-full scale-x-[-1] object-contain"
          />
        )}

        {/* Dark Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-black/15" />

        {/* Hidden Canvas */}
        <canvas ref={canvasRef} className="hidden" />

        {/* Camera Instructions */}
        {!photo && ready && (
          <>
            <p className="absolute top-8 z-10 px-4 text-center text-xs font-medium text-white md:text-sm">
              POSITION YOUR FACE IN THE FRAME
            </p>

            {/* Face Outline */}
            <div className="pointer-events-none absolute h-[280px] w-[200px] rounded-[50%] border-2 border-dashed border-white/70 md:h-[440px] md:w-[320px]" />
          </>
        )}

        {/* Camera Setup Loading Screen */}
        {!ready && !photo && !error && <CameraLoading />}
        {/* Take Picture Button */}
        {!photo && ready && (
          <button
            onClick={takePhoto}
            aria-label="Take picture"
            className="group absolute bottom-32 z-20 flex flex-col items-center gap-3 text-white md:bottom-auto md:right-12"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white transition-transform duration-300 group-hover:scale-110">
              <div className="h-12 w-12 rounded-full bg-white" />
            </div>

            <span className="text-xs font-medium">TAKE PICTURE</span>
          </button>
        )}

        {/* Selfie Guidelines */}
        {!photo && ready && (
          <div className="absolute bottom-16 z-10 w-full px-4 text-center text-white">
            <p className="mb-3 text-xs">
              TO GET BETTER RESULTS MAKE SURE TO HAVE
            </p>

            <div className="flex flex-wrap justify-center gap-3 text-[10px] md:gap-8 md:text-xs">
              <span>◇ NEUTRAL EXPRESSION</span>
              <span>◇ FRONTAL POSE</span>
              <span>◇ ADEQUATE LIGHTING</span>
            </div>
          </div>
        )}

        {/* Review Captured Photo */}
        {photo && !loading && (
          <div className="absolute bottom-16 z-20 flex flex-col items-center gap-5 text-white">
            <p className="text-sm font-medium">GREAT SHOT!</p>

            <div className="flex gap-4">
              <button
                onClick={retakePhoto}
                className="border border-white px-6 py-3 text-xs font-semibold transition-colors hover:bg-white hover:text-black"
              >
                RETAKE
              </button>

              <button
                onClick={handleAnalyze}
                className="bg-white px-6 py-3 text-xs font-semibold text-black transition-colors hover:bg-gray-200"
              >
                USE THIS PHOTO
              </button>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            className="absolute top-16 z-20 max-w-[320px] bg-black/70 p-5 text-center text-white"
          >
            <p className="text-sm">{error}</p>

            {!photo && (
              <button
                onClick={() => setRetry((value) => value + 1)}
                className="mt-4 border border-white px-4 py-2 text-xs"
              >
                TRY AGAIN
              </button>
            )}
          </div>
        )}

        {/* Back Button */}
        <button
          disabled={loading}
          onClick={() => router.push("/result")}
          className="group absolute bottom-8 left-8 z-20 flex items-center gap-5 text-white"
        >
          <div className="flex h-8 w-8 rotate-45 items-center justify-center border border-white transition-transform duration-300 group-hover:scale-125">
            <IoCaretBack className="-rotate-45" />
          </div>

          <span className="text-sm font-semibold">BACK</span>
        </button>
      </section>
    </main>
  );
}
