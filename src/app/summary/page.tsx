
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { IoCaretBack } from "react-icons/io5";

import Navbar from "@/src/components/Navbar";
import ConfidenceCircle from "@/src/components/ConfidenceCircle";
import type { Demographics } from "@/src/lib/api";

type Category = "race" | "age" | "gender";

const categories: Category[] = ["race", "age", "gender"];

export default function Summary() {
  const router = useRouter();

  const [demographics, setDemographics] =
    useState<Demographics | null>(null);

  const [activeCategory, setActiveCategory] =
    useState<Category>("race");

  const [selected, setSelected] = useState<
    Record<Category, string>
  >({
    race: "",
    age: "",
    gender: "",
  });

  const [error, setError] = useState("");

  // Find the attribute with the highest score
  const getHighest = (scores: Record<string, number>) => {
    return Object.entries(scores).sort(
      (a, b) => b[1] - a[1]
    )[0]?.[0] ?? "";
  };

  // Load API results from local storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("demographics");

      if (!stored) {
        setError("No analysis results found.");
        return;
      }

      const data: Demographics = JSON.parse(stored);

      const defaults = {
        race: getHighest(data.race),
        age: getHighest(data.age),
        gender: getHighest(data.gender),
      };

      setDemographics(data);
      setSelected(defaults);
    } catch {
      setError("Unable to load analysis results.");
    }
  }, []);

  // Sort active category scores
  const sortedScores = demographics
    ? Object.entries(demographics[activeCategory]).sort(
        (a, b) => b[1] - a[1]
      )
    : [];

  // Get the currently selected percentage
  const percentage = demographics
    ? (demographics[activeCategory][
        selected[activeCategory]
      ] ?? 0) * 100
    : 0;

  // Update selected attribute
  const handleSelect = (attribute: string) => {
    setSelected((previous) => ({
      ...previous,
      [activeCategory]: attribute,
    }));
  };

  // Reset to original API predictions
  const handleReset = () => {
    if (!demographics) return;

    setSelected({
      race: getHighest(demographics.race),
      age: getHighest(demographics.age),
      gender: getHighest(demographics.gender),
    });
  };

  // Save confirmed attributes
  const handleConfirm = () => {
    localStorage.setItem(
      "confirmedDemographics",
      JSON.stringify(selected)
    );

    router.push("/");
  };

  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />

      <section className="flex flex-1 flex-col px-6 pb-8 md:px-8">

        {/* Page Header */}
        <div className="mb-8 pt-4">
          <p className="mb-3 text-sm font-semibold">
            A.I. ANALYSIS
          </p>

          <h1 className="text-[38px] font-normal leading-none tracking-[-0.06em] md:text-[72px] xl:text-[96px]">
            DEMOGRAPHICS
          </h1>

          <p className="mt-3 text-sm uppercase">
            Predicted race & age & gender
          </p>
        </div>

        {/* Error or Loading State */}
        {!demographics ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4">
            <p role="status" className="text-gray-500">
              {error || "Loading analysis..."}
            </p>

            {error && (
              <button
                onClick={() => router.push("/result")}
                className="border border-black px-4 py-2 text-sm"
              >
                RETURN TO IMAGE UPLOAD
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Dashboard Grid */}
            <div className="grid flex-1 grid-cols-1 gap-3 lg:grid-cols-[160px_minmax(0,1fr)_300px] xl:grid-cols-[200px_minmax(0,1fr)_350px]">

              {/* Left Sidebar */}
              <div className="flex flex-row gap-2 lg:flex-col">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={activeCategory === category}
                    className={`flex min-h-24 flex-1 flex-col justify-between border-t border-[#1a1b1c] p-3 text-left transition-colors lg:flex-none ${
                      activeCategory === category
                        ? "bg-[#1a1b1c] text-white"
                        : "bg-[#f0f0f1] hover:bg-[#dedee0]"
                    }`}
                  >
                    <span className="text-sm font-semibold uppercase">
                      {selected[category]}
                    </span>

                    <span className="text-sm font-semibold uppercase">
                      {category}
                    </span>
                  </button>
                ))}
              </div>

              {/* Center Panel */}
              <div className="relative flex min-h-[360px] flex-col border-t border-[#1a1b1c] bg-[#f0f0f1] p-5">

                <h2 className="text-3xl capitalize tracking-tight">
                  {selected[activeCategory]}
                </h2>

                <div className="flex flex-1 items-center justify-center py-6 lg:justify-end">
                  <ConfidenceCircle percentage={percentage} />
                </div>

              </div>

              {/* Right Sidebar */}
              <div className="border-t border-[#1a1b1c] bg-[#f0f0f1]">

                <div className="flex items-center justify-between p-4 text-xs font-semibold uppercase">
                  <span>{activeCategory}</span>
                  <span>A.I. Confidence</span>
                </div>

                {sortedScores.map(([attribute, score]) => {
                  const isSelected =
                    selected[activeCategory] === attribute;

                  return (
                    <button
                      key={attribute}
                      onClick={() => handleSelect(attribute)}
                      aria-pressed={isSelected}
                      className={`flex w-full items-center justify-between px-4 py-3 text-sm transition-colors ${
                        isSelected
                          ? "bg-[#1a1b1c] text-white"
                          : "hover:bg-[#dedee0]"
                      }`}
                    >
                      <div className="flex items-center gap-3">

                        <div
                          className={`flex h-3 w-3 rotate-45 items-center justify-center border ${
                            isSelected
                              ? "border-white"
                              : "border-[#1a1b1c]"
                          }`}
                        >
                          {isSelected && (
                            <div className="h-1.5 w-1.5 bg-white" />
                          )}
                        </div>

                        <span className="capitalize">
                          {attribute}
                        </span>
                      </div>

                      <span>
                        {(score * 100).toFixed(2)}%
                      </span>
                    </button>
                  );
                })}

              </div>
            </div>

            {/* Instructions */}
            <p className="py-4 text-center text-xs text-gray-500">
              If A.I. estimate is wrong, select the correct one.
              These results are simulated.
            </p>
          </>
        )}

        {/* Bottom Navigation */}
        <div className="mt-4 flex items-center justify-between">

          <button
            onClick={() => router.push("/select")}
            className="group flex items-center gap-5"
          >
            <div className="flex h-8 w-8 rotate-45 items-center justify-center border border-[#1a1b1c] transition-transform duration-300 group-hover:scale-125">
              <IoCaretBack className="-rotate-45" />
            </div>

            <span className="text-sm font-semibold">
              BACK
            </span>
          </button>

          {demographics && (
            <div className="flex gap-3">

              <button
                onClick={handleReset}
                className="border border-[#1a1b1c] px-5 py-2 text-xs font-semibold transition-colors hover:bg-gray-200"
              >
                RESET
              </button>

              <button
                onClick={handleConfirm}
                className="bg-[#1a1b1c] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-gray-700"
              >
                CONFIRM
              </button>

            </div>
          )}

        </div>
      </section>
    </main>
  );
}
