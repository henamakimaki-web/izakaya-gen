import Link from "next/link";

/** https://maps.app.goo.gl/vzU3kqFgUV9sGUux8 と同一地点の embed 用 URL */
const MAP_EMBED_SRC =
  "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s33.3289182,130.4094169!6i17!3m1!1sja!5m1!1sja";

export function InfoAccessSection() {
  return (
    <section
      id="info"
      className="relative scroll-mt-20 border-t border-white/10 bg-zinc-950 pb-32 pt-16 sm:scroll-mt-24 sm:pt-20 md:scroll-mt-28 md:pb-40 md:pt-28"
      aria-labelledby="info-heading"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* セクションヘッダー */}
        <header className="mb-14 text-center md:mb-20">
          <p className="font-noto-sans-jp text-[0.65rem] font-medium uppercase tracking-[0.55em] text-orange-400/90 md:text-xs">
            Location &amp; Hours
          </p>
          <div className="mx-auto mt-4 flex max-w-2xl items-center justify-center gap-4">
            <span className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-white/25" />
            <span className="font-noto-serif-jp text-[0.6rem] tracking-[0.35em] text-zinc-500">
              店舗情報
            </span>
            <span className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-white/25" />
          </div>
          <h2
            id="info-heading"
            className="font-noto-serif-jp mt-6 text-4xl font-semibold tracking-[0.22em] text-white sm:text-5xl md:text-7xl md:tracking-[0.32em]"
          >
            INFO
          </h2>
          <p className="font-noto-sans-jp mx-auto mt-4 max-w-lg text-sm leading-relaxed text-zinc-400 md:text-base">
            Access / お店までのご案内
          </p>
        </header>

        {/* マップ＋カード：モバイルは縦並び / lg〜は重なり */}
        <div className="relative flex flex-col gap-0 lg:min-h-[min(520px,70vh)]">
          {/* マップ（lg: 左約70%） */}
          <div className="relative z-0 w-full shrink-0 lg:w-[70%] lg:max-w-none">
            <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-zinc-900 ring-1 ring-white/10 lg:aspect-auto lg:h-[min(520px,70vh)] lg:min-h-[420px]">
              <iframe
                title="店舗の地図（Google Maps）"
                src={MAP_EMBED_SRC}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          {/* 情報カード */}
          <div className="relative z-10 mx-auto mt-8 w-full max-w-lg shrink-0 sm:mt-10 lg:absolute lg:left-[52%] lg:top-1/2 lg:mx-0 lg:mt-0 lg:w-[min(100%,420px)] lg:max-w-[420px] lg:-translate-y-1/2">
            <div className="relative rounded-xl bg-white p-8 pb-10 shadow-2xl ring-1 ring-black/5 md:p-10">
              {/* 右上タブ風ラベル */}
              <div className="absolute -right-1 -top-3 md:-right-2 md:-top-4">
                <span className="inline-block rounded-md border border-orange-200/80 bg-gradient-to-b from-white to-orange-50/90 px-3 py-1.5 font-noto-sans-jp text-[0.6rem] font-bold uppercase tracking-[0.35em] text-orange-600 shadow-md md:px-4 md:text-[0.65rem]">
                  Google Map
                </span>
              </div>

              <div className="space-y-8 pt-2">
                <div>
                  <h3 className="font-noto-sans-jp text-[0.7rem] font-bold uppercase tracking-[0.35em] text-orange-600 md:text-xs">
                    Address
                  </h3>
                  <p className="font-noto-sans-jp mt-3 text-sm leading-relaxed text-zinc-800 md:text-base">
                    〒842-0031
                    <br />
                    佐賀県神埼郡吉野ヶ里町吉田２９４６−４０
                  </p>
                </div>

                <div>
                  <h3 className="font-noto-sans-jp text-[0.7rem] font-bold uppercase tracking-[0.35em] text-orange-600 md:text-xs">
                    Opening Hours
                  </h3>
                  <p className="font-noto-sans-jp mt-3 text-sm leading-relaxed text-zinc-800 md:text-base">
                    18:00 — 22:00
                    <br />
                    <span className="text-zinc-600">
                      毎日営業（詳細は画面下のニュースをご確認ください）
                    </span>
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    href="#reserve"
                    className="font-noto-sans-jp inline-flex w-full items-center justify-center rounded-full bg-orange-600 px-8 py-3.5 text-sm font-semibold tracking-wider text-white shadow-lg transition hover:bg-orange-500 md:text-base"
                  >
                    ご予約はこちら
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
