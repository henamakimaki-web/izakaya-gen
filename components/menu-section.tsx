"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { MENU_PHOTOS, MENU_TABS, type MenuCategory } from "@/data/menu";

function MenuPhotoCard({
  title,
  price,
  imageUrl,
  sizes,
}: {
  title: string;
  price: string;
  imageUrl: string;
  sizes: string;
}) {
  return (
    <article className="group relative aspect-[4/5] overflow-hidden rounded-sm bg-zinc-900 ring-1 ring-white/10">
      <Image
        src={imageUrl}
        alt={title}
        fill
        sizes={sizes}
        className="object-cover transition duration-700 ease-out will-change-transform group-hover:scale-[1.06]"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10 opacity-60 transition duration-500 group-hover:opacity-95"
        aria-hidden
      />
      <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-5">
        <div className="translate-y-3 opacity-0 transition duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
          <p className="font-noto-serif-jp text-sm font-medium leading-snug text-white drop-shadow md:text-base">
            {title}
          </p>
          <p className="font-noto-sans-jp mt-2 text-sm tracking-wide text-orange-300/95">
            {price}
          </p>
        </div>
      </div>
      {/* モバイル：常時軽く表示（タッチデバイス用フォールバック） */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-3 md:hidden">
        <p className="font-noto-serif-jp line-clamp-2 text-xs font-medium text-white/95">
          {title}
        </p>
        <p className="font-noto-sans-jp mt-1 text-xs text-orange-300/90">{price}</p>
      </div>
    </article>
  );
}

export function MenuSection() {
  const [active, setActive] = useState<MenuCategory>("signature");

  const photos = useMemo(
    () => MENU_PHOTOS.filter((item) => item.category === active),
    [active],
  );

  return (
    <section
      id="menu"
      className="relative scroll-mt-20 border-t border-white/10 bg-zinc-950 pb-36 pt-16 sm:scroll-mt-24 sm:pt-20 md:scroll-mt-28 md:pb-40 md:pt-28"
      aria-labelledby="menu-heading"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* セクションヘッダー */}
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="flex flex-row items-end gap-6 md:gap-10">
            <h2
              id="menu-heading"
              className="font-noto-serif-jp text-3xl font-semibold tracking-[0.2em] text-white [writing-mode:vertical-rl] sm:text-4xl md:text-5xl"
            >
              お品書き
            </h2>
            <p className="font-noto-sans-jp pb-1 text-[0.65rem] font-medium uppercase tracking-[0.4em] text-zinc-500 md:text-xs">
              Menu / Dishes
            </p>
          </div>
          <p className="max-w-md font-noto-sans-jp text-sm leading-relaxed text-zinc-400 md:text-right">
            旬の食材と、職人の一皿。写真はイメージです。仕入れにより内容が変わる場合がございます。
          </p>
        </header>

        {/* タブ */}
        <div
          className="mt-12 flex flex-wrap gap-x-8 gap-y-2 border-b border-zinc-800/80 pb-px md:mt-16 md:gap-x-12"
          role="tablist"
          aria-label="メニューカテゴリー"
        >
          {MENU_TABS.map((tab) => {
            const isOn = active === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isOn}
                onClick={() => setActive(tab.id)}
                className={`relative px-1 pb-3 font-noto-sans-jp text-sm transition md:text-base ${
                  isOn
                    ? "text-white"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <span className="font-noto-serif-jp tracking-wide">
                  {tab.labelJa}
                </span>
                <span className="ml-2 text-[0.65rem] uppercase tracking-[0.2em] text-zinc-500">
                  {tab.labelEn}
                </span>
                <span
                  className={`absolute bottom-0 left-0 h-[2px] w-full origin-left rounded-full transition duration-300 ${
                    isOn
                      ? "scale-x-100 bg-orange-500"
                      : "scale-x-0 bg-orange-500/0"
                  }`}
                  aria-hidden
                />
              </button>
            );
          })}
        </div>

        {/* 写真グリッド */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:mt-12 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
          {photos.map((item) => (
            <MenuPhotoCard
              key={item.id}
              title={item.title}
              price={item.price}
              imageUrl={item.imageUrl}
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          ))}
        </div>

        {/* 手書きフードメニュー */}
        <div className="mt-16 border-t border-zinc-800/80 pt-14 md:mt-20 md:pt-16">
          <h3 className="font-noto-serif-jp text-lg font-medium tracking-wider text-zinc-200 md:text-xl">
            テキストメニュー
          </h3>
          <p className="font-noto-sans-jp mt-2 text-xs text-zinc-500 md:text-sm">
            サラダ・ピッツァ・パスタなど、店頭の手書きメニューを掲載しています。
          </p>
          <div className="relative mx-auto mt-8 max-w-4xl overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10 shadow-2xl">
            <Image
              src="/menyu.jpg"
              alt="フードメニュー一覧（手書き）"
              width={958}
              height={650}
              className="h-auto w-full object-contain"
              sizes="(max-width: 896px) 100vw, 896px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
