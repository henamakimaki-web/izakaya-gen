import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function NewsBar() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-6 md:px-4 md:pb-8">
      <Link
        href="/news"
        className="pointer-events-auto flex w-full max-w-3xl items-center gap-2 rounded-full bg-white px-4 py-3 shadow-lg ring-1 ring-black/5 transition-shadow hover:shadow-xl md:gap-4 md:px-6 md:py-3.5"
      >
        <span className="shrink-0 font-noto-serif-jp text-base font-bold text-orange-600 md:text-lg">
          NEWS
        </span>
        <time
          dateTime="2026-04-10"
          className="shrink-0 font-noto-sans-jp text-sm tabular-nums text-zinc-900"
        >
          4/10
        </time>
        <span
          className="hidden h-4 w-px shrink-0 bg-zinc-300 sm:block"
          aria-hidden
        />
        <span className="min-w-0 flex-1 truncate font-noto-sans-jp text-sm text-zinc-800">
          公式LINEを始めました
        </span>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-600 text-white">
          <ChevronRight className="h-4 w-4" strokeWidth={2.5} aria-hidden />
        </span>
      </Link>
    </div>
  );
}
