
import RotatingDiamonds from "@/src/components/RotatingDdiamonds";

export default function AnalysisLoading() {
  return (
    <div
      role="status"
      className="absolute inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#fcfcfc]"
    >
      <RotatingDiamonds />

      <div className="relative z-10 text-center">
        <p className="text-sm font-medium">
          PREPARING YOUR ANALYSIS...
        </p>

        <div className="mt-4 flex justify-center gap-2">
          <div className="h-2 w-2 animate-bounce rounded-full bg-[#1a1b1c] [animation-delay:0ms]" />

          <div className="h-2 w-2 animate-bounce rounded-full bg-[#1a1b1c] [animation-delay:150ms]" />

          <div className="h-2 w-2 animate-bounce rounded-full bg-[#1a1b1c] [animation-delay:300ms]" />
        </div>
      </div>
    </div>
  );
}
