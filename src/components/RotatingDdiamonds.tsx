interface RotatingDiamondsProps {
  className?: string;
}

export default function RotatingDiamonds({
  className = "w-[90vw] max-w-[700px]",
}: RotatingDiamondsProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
    >
      <svg
        viewBox="0 0 700 700"
        className={`absolute ${className}`}
        fill="none"
      >
        <rect
          x="110"
          y="110"
          width="480"
          height="480"
          stroke="#a0a4ab"
          strokeWidth="2.5"
          strokeDasharray="0.1 10"
          strokeLinecap="round"
          className="diamond-outer"
        />

        <rect
          x="130"
          y="130"
          width="440"
          height="440"
          stroke="#a0a4ab"
          strokeWidth="2.5"
          strokeDasharray="0.1 10"
          strokeLinecap="round"
          className="diamond-middle"
        />

        <rect
          x="150"
          y="150"
          width="400"
          height="400"
          stroke="#a0a4ab"
          strokeWidth="2.5"
          strokeDasharray="0.1 10"
          strokeLinecap="round"
          className="diamond-inner"
        />
      </svg>
    </div>
  );
}
