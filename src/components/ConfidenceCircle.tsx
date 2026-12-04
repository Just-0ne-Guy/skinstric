
interface ConfidenceCircleProps {
  percentage: number;
}

export default function ConfidenceCircle({
  percentage,
}: ConfidenceCircleProps) {
  const radius = 140;
  const circumference = 2 * Math.PI * radius;

  const offset =
    circumference - (percentage / 100) * circumference;

  return (
    <div className="relative flex aspect-square w-full max-w-[360px] items-center justify-center">

      <svg
        viewBox="0 0 320 320"
        className="h-full w-full -rotate-90"
      >
        {/* Background Circle */}
        <circle
          cx="160"
          cy="160"
          r={radius}
          fill="none"
          stroke="#cdd0d2"
          strokeWidth="8"
        />

        {/* Percentage Circle */}
        <circle
          cx="160"
          cy="160"
          r={radius}
          fill="none"
          stroke="#1a1b1c"
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700 ease-in-out"
        />
      </svg>

      {/* Percentage Text */}
      <span className="absolute text-5xl font-normal tracking-tight md:text-6xl">
        {percentage.toFixed(2)}%
      </span>

    </div>
  );
}
