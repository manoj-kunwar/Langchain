import Link from "next/link";
import { Film, Sparkles } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#09090b]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600">
            <Film className="h-5 w-5 text-white" />
          </div>

          <span className="text-xl font-bold tracking-tight text-white">
            CineMatch<span className="text-violet-400">.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
          <Link href="/" className="transition hover:text-white">
            Discover
          </Link>
          <a href="#recommend" className="transition hover:text-white">
            AI Recommendations
          </a>
          <a href="#about" className="transition hover:text-white">
            About
          </a>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-2 text-xs text-violet-300">
          <Sparkles className="h-4 w-4" />
          Powered by AI
        </div>

      </div>
    </header>
  );
}