import { ChevronDown } from "lucide-react";

/** 右端中央：縦書き SCROLL ＋矢印（FV 内のみ absolute。モバイルは非表示） */
export function ScrollHint() {
  return (
    <div
      className="pointer-events-none absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-3 text-white lg:right-6 lg:flex"
      aria-hidden
    >
      <span className="font-noto-sans-jp text-[0.62rem] font-medium tracking-[0.4em] text-white/85 [writing-mode:vertical-rl]">
        SCROLL
      </span>
      <span className="h-8 w-px bg-white/55" />
      <ChevronDown
        className="h-4 w-4 text-white/80 animate-bounce"
        strokeWidth={2}
      />
    </div>
  );
}
