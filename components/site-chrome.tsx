"use client";

import Image from "next/image";
import Link from "next/link";
import { CalendarClock, Menu, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

const PANEL_ID = "global-nav-overlay";

const NAV_ITEMS = [
  { href: "/#menu", en: "MENU", ja: "お品書き" },
  { href: "/#space", en: "SPACE", ja: "空間" },
  { href: "/#info", en: "INFO", ja: "店舗情報" },
] as const;

function LogoMark({ variant }: { variant: "mobile" | "sidebar" }) {
  const box = variant === "mobile" ? "h-10 w-10" : "h-14 w-14";
  return (
    <Link
      href="/"
      className={`relative block shrink-0 ${box}`}
      aria-label="伊酒屋 GEN トップへ"
    >
      <Image
        src="/rogo.PNG"
        alt=""
        fill
        className="object-contain drop-shadow-md lg:drop-shadow"
        sizes={variant === "mobile" ? "40px" : "56px"}
        priority
      />
    </Link>
  );
}

export function SiteChrome() {
  const [isOpen, setIsOpen] = useState(false);

  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const menuButton = (tone: "mobile" | "sidebar") => (
    <button
      type="button"
      onClick={() => setIsOpen((v) => !v)}
      className={
        tone === "mobile"
          ? "flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
          : "flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-transparent text-zinc-800 transition-colors hover:bg-zinc-100"
      }
      aria-expanded={isOpen}
      aria-controls={PANEL_ID}
      aria-label={isOpen ? "メニューを閉じる" : "メニューを開く"}
    >
      {isOpen ? (
        <X className="h-5 w-5" strokeWidth={2} aria-hidden />
      ) : (
        <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden />
      )}
    </button>
  );

  return (
    <>
      {/* モバイル：上部固定ヘッダー */}
      <header className="fixed inset-x-0 top-0 z-[110] flex h-14 items-center justify-between gap-3 border-b border-white/10 bg-black/75 px-3 backdrop-blur-md supports-[backdrop-filter]:bg-black/55 lg:hidden">
        <LogoMark variant="mobile" />
        <div className="flex items-center gap-2">
          <Link
            href="#reserve"
            className="font-noto-sans-jp inline-flex items-center gap-1 rounded-full bg-orange-600 px-3 py-2 text-xs font-bold text-white"
          >
            <CalendarClock className="h-3.5 w-3.5" aria-hidden />
            予約
          </Link>
          {menuButton("mobile")}
        </div>
      </header>

      {/* PC：左固定サイドバー */}
      <aside className="fixed left-0 top-0 z-[110] hidden h-screen w-[4.5rem] flex-col border-r border-zinc-100 bg-white shadow-sm lg:flex">
        <div className="flex justify-center rounded-br-3xl pt-6">
          <LogoMark variant="sidebar" />
        </div>
        <div className="flex flex-1 items-center justify-center py-8">
          {menuButton("sidebar")}
        </div>
        <div className="mt-auto w-full border-t border-orange-500/20">
          <Link
            href="#reserve"
            className="font-noto-sans-jp flex w-full flex-col items-center gap-2 bg-orange-600 py-5 text-white transition-colors hover:bg-orange-700"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
              <CalendarClock className="h-4 w-4" aria-hidden />
            </span>
            <span className="text-[0.65rem] font-bold tracking-[0.25em] [writing-mode:vertical-rl]">
              RESERVE
            </span>
          </Link>
        </div>
      </aside>

      {/* 全画面メニュー */}
      <div
        id={PANEL_ID}
        className={`fixed inset-0 z-[105] flex flex-col items-center justify-center transition-opacity duration-300 ease-out ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!isOpen}
      >
        <div
          className="absolute inset-0 bg-black/95 backdrop-blur-sm"
          aria-hidden
          onClick={close}
        />
        <nav
          className="relative z-10 flex flex-col items-center gap-2 px-6 py-12"
          aria-label="全画面メニュー"
          onClick={(e) => e.stopPropagation()}
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              scroll
              onClick={close}
              className="group flex flex-col items-center gap-1 py-3 text-center transition-colors sm:py-4 lg:py-5"
            >
              <span className="font-noto-serif-jp text-xl font-medium tracking-[0.2em] text-white group-hover:text-orange-400 sm:text-2xl md:text-3xl md:tracking-[0.28em]">
                {item.en}
              </span>
              <span className="font-noto-sans-jp text-[0.65rem] tracking-[0.35em] text-zinc-500 group-hover:text-orange-400/90 sm:text-xs">
                {item.ja}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
