
import Image from "next/image";
import RotatingDiamonds from "@/src/components/RotatingDdiamonds";

export default function CameraLoading() {
  return (
    <div
      role="status"
      className="absolute inset-0 z-[60] flex items-center justify-center overflow-hidden bg-[#fcfcfc] text-[#1a1b1c]"
    >
      {/* Rotating Diamonds and Camera Icon */}
      <div className="relative flex h-[340px] w-full items-center justify-center md:h-[500px]">

        <RotatingDiamonds className="w-[340px] md:w-[500px]" />

        <Image
          src="/images/camera-icon.webp"
          alt="Camera"
          width={112}
          height={112}
          className="relative z-10 h-24 w-24 md:h-28 md:w-28"
        />

        <p className="absolute left-0 right-0 top-[calc(50%+80px)] z-10 text-center text-sm font-semibold">
          SETTING UP CAMERA ...
        </p>

      </div>

      {/* Camera Guidelines */}
      <div className="absolute bottom-[12%] w-full px-6 text-center">

        <p className="mb-6 text-sm">
          TO GET BETTER RESULTS MAKE SURE TO HAVE
        </p>

        <div className="flex flex-wrap justify-center gap-4 text-xs md:gap-8 md:text-sm">
          <span>◇ NEUTRAL EXPRESSION</span>
          <span>◇ FRONTAL POSE</span>
          <span>◇ ADEQUATE LIGHTING</span>
        </div>

      </div>
    </div>
  );
}
