import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex h-16 w-full items-center justify-between px-4 md:px-8">
      <div className="flex items-center gap-4">
        <Link href="/" className="text-sm font-semibold">
          SKINSTRIC
        </Link>

        <span className="text-sm text-gray-500">
          [ INTRO ]
        </span>
      </div>

      <button className="bg-[#1a1b1c] px-4 py-2 text-xs text-white">
        ENTER CODE
      </button>
    </nav>
  );
}