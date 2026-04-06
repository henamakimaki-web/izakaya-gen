import Image from "next/image";
import { GenOctagonEmblem } from "@/components/gen-octagon-emblem";
import { ScrollHint } from "@/components/scroll-hint";

/** FV 背景：`public/haikei.jpg`（ビルド後は `/haikei.jpg` として配信） */
const FV_BACKGROUND_SRC = "/haikei.jpg";

export function GenFirstView() {
  return (
    <section
      className="relative min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-black"
      aria-label="ファーストビュー"
    >
      {/* 背景写真：object-cover で全画面 */}
      <Image
        src={FV_BACKGROUND_SRC}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* ダークオーバーレイ（白文字の視認性と背景の明るさのバランス） */}
      <div className="absolute inset-0 bg-black/55" aria-hidden />

      {/* 中央エンブレム（モバイルは上部ヘッダー分の余白） */}
      <div className="relative z-20 flex min-h-screen w-full max-w-full items-center justify-center px-4 pb-28 pt-[4.75rem] sm:px-6 lg:px-10 lg:pb-32 lg:pt-16">
        <GenOctagonEmblem />
      </div>

      <ScrollHint />
    </section>
  );
}
