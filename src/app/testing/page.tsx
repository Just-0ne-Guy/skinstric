"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { IoCaretBack, IoCaretForward } from "react-icons/io5";
import Navbar from "@/src/components/Navbar";
import RotatingDiamonds from "@/src/components/RotatingDdiamonds";
import { submitUserInfo } from "@/src/lib/api";

export default function Testing() {
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const currentValue = step === 1 ? name : location;

  const isValid = (value: string) => {
    return /^[\p{L}\p{M}\s.'’-]+$/u.test(value.trim()) && /\p{L}/u.test(value);
  };

  const handleProceed = async () => {
    if (loading) return;

    if (!isValid(currentValue)) {
      setError("Please enter a valid value without numbers.");
      return;
    }

    setError("");

    if (step === 1) {
      setStep(2);
      return;
    }

    try {
      setLoading(true);

      const data = await submitUserInfo(name.trim(), location.trim());

      console.log("API Response:", data);

      localStorage.setItem("name", name.trim());
      localStorage.setItem("location", location.trim());

      setStep(3);
    } catch (error) {
      console.error(error);

      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setError("");

    if (step > 1) {
      setStep(step - 1);
    } else {
      router.push("/");
    }
  };

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="relative flex min-h-[calc(100dvh-64px)] items-center justify-center overflow-hidden">
        {/* Page Title */}
        <h2 className="absolute left-8 top-4 text-sm font-semibold">
          TO START ANALYSIS
        </h2>

        {/* Background Diamonds */}
        <RotatingDiamonds />

        {/* User Input */}
        {step < 3 ? (
          <form
            className="relative z-10 flex w-full flex-col items-center px-6"
            onSubmit={(e) => {
              e.preventDefault();
              handleProceed();
            }}
          >
            <label htmlFor="user-input" className="mb-2 text-sm text-gray-400">
              CLICK TO TYPE
            </label>

            <input
              id="user-input"
              key={step}
              type="text"
              autoComplete="off"
              autoFocus
              value={currentValue}
              placeholder={
                step === 1 ? "Introduce Yourself" : "Where are you from?"
              }
              disabled={loading}
              onChange={(e) => {
                if (step === 1) {
                  setName(e.target.value);
                } else {
                  setLocation(e.target.value);
                }

                setError("");
              }}
              className="w-full max-w-[440px] border-b border-gray-400 bg-transparent pb-2 text-center text-3xl tracking-tight outline-none placeholder:text-gray-400 md:text-5xl"
            />

            {error && (
              <p role="alert" className="mt-4 text-sm text-red-500">
                {error}
              </p>
            )}
          </form>
        ) : (
          <div className="relative z-10 text-center">
            <h1 className="text-4xl tracking-tight">Thank you!</h1>

            <p className="mt-3 text-sm text-gray-500">
              Proceed to the next step
            </p>
          </div>
        )}

        {/* Back Button */}
        <button
          onClick={handleBack}
          disabled={loading}
          className="group absolute bottom-8 left-8 z-20 flex items-center gap-5"
        >
          <div className="flex h-8 w-8 rotate-45 items-center justify-center border border-[#1a1b1c] transition-transform duration-300 group-hover:scale-125">
            <IoCaretBack className="-rotate-45" />
          </div>

          <span className="text-sm font-semibold">BACK</span>
        </button>

        {/* Proceed Button */}
        {step < 3 && currentValue.trim() && (
          <button
            onClick={handleProceed}
            disabled={loading}
            className="group absolute bottom-8 right-8 z-20 flex items-center gap-5"
          >
            <span className="text-sm font-semibold">
              {loading ? "PROCESSING..." : "PROCEED"}
            </span>

            <div className="flex h-8 w-8 rotate-45 items-center justify-center border border-[#1a1b1c] transition-transform duration-300 group-hover:scale-125">
              <IoCaretForward className="-rotate-45" />
            </div>
          </button>
        )}
        {step === 3 && (
          <button
            onClick={() => router.push("/result")}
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
