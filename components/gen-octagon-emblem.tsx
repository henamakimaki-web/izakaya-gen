import Image from "next/image";

/**
 * 中央エンブレム：`public/aikonn.PNG`
 * 黒地に白グラフィックの場合は `mix-blend-screen` で背景写真が透けるようにしている。
 */
export function GenOctagonEmblem() {
  return (
    <div className="relative flex w-full max-w-[min(100%,22rem)] shrink-0 items-center justify-center sm:max-w-[min(100%,28rem)] md:max-w-[min(92vw,40rem)] lg:max-w-[min(92vw,900px)]">
      <div className="relative aspect-square w-full max-h-[min(58vh,420px)] sm:max-h-[min(65vh,520px)] md:max-h-[min(75vh,680px)] lg:max-h-[min(88vh,900px)]">
        <Image
          src="/aikonn.PNG"
          alt="伊酒屋 GEN — AUTHENTIC SAKE & DISHES"
          fill
          priority
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, min(92vw, 900px)"
          className="object-contain mix-blend-screen drop-shadow-[0_0_20px_rgba(0,0,0,0.35)]"
        />
      </div>
    </div>
  );
}
