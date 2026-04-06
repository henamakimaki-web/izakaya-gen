import Image from "next/image";
import Link from "next/link";
import { Sparkles } from "lucide-react";

/** SNS は公式ブランド形状のため SVG。装飾に lucide を併用しています。 */

function IconInstagram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function IconX({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function IconLine({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.63-.285-.63-.63V8.108c0-.345.285-.63.63-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
    </svg>
  );
}

const NAV = [
  { href: "/", label: "HOME" },
  { href: "/#menu", label: "MENU" },
  { href: "/#space", label: "SPACE" },
  { href: "/#info", label: "INFO" },
] as const;

const SNS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    Icon: IconInstagram,
  },
  {
    name: "X",
    href: "https://twitter.com/",
    Icon: IconX,
  },
  {
    name: "LINE",
    href: "https://line.me/",
    Icon: IconLine,
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-neutral-950 pb-52 pt-14 sm:pb-48 sm:pt-16 md:pt-20">
      <div className="mx-auto max-w-4xl px-6 text-center md:px-8">
        <div className="flex flex-col items-center gap-3">
          <Sparkles
            className="h-5 w-5 text-orange-500/80"
            strokeWidth={1.5}
            aria-hidden
          />
          <Link href="/" className="inline-block">
            <span className="font-noto-serif-jp text-xl font-semibold tracking-[0.2em] text-white md:text-2xl">
              伊酒屋 GEN
            </span>
          </Link>
          <div className="relative mt-2 h-10 w-10 md:h-12 md:w-12">
            <Image
              src="/rogo.PNG"
              alt=""
              fill
              className="object-contain opacity-90"
              sizes="48px"
            />
          </div>
        </div>

        <nav
          className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
          aria-label="フッターナビゲーション"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-noto-sans-jp text-xs font-medium uppercase tracking-[0.25em] text-gray-400 transition-colors hover:text-white md:text-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <ul className="mt-12 flex items-center justify-center gap-8 md:mt-14 md:gap-10">
          {SNS.map(({ name, href, Icon }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-400 transition-colors hover:text-white"
                aria-label={name}
              >
                <Icon className="h-6 w-6 md:h-7 md:w-7" />
              </a>
            </li>
          ))}
        </ul>

        <p className="font-noto-sans-jp mt-14 text-[0.7rem] text-gray-500 md:mt-16 md:text-xs">
          © 2026 伊酒屋 GEN. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
