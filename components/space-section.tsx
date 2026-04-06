/** 空間・内装（#space） */
export function SpaceSection() {
  return (
    <section
      id="space"
      className="scroll-mt-20 border-t border-white/10 bg-zinc-950 py-16 sm:scroll-mt-24 sm:py-20 md:scroll-mt-28 md:py-28"
      aria-labelledby="space-heading"
    >
      <div className="mx-auto max-w-3xl px-6 text-center md:px-8">
        <p className="font-noto-sans-jp text-[0.65rem] font-medium uppercase tracking-[0.45em] text-orange-400/90">
          Interior
        </p>
        <h2
          id="space-heading"
          className="font-noto-serif-jp mt-4 text-3xl font-semibold tracking-[0.18em] text-white md:text-4xl"
        >
          空間
        </h2>
        <p className="font-noto-sans-jp mt-8 text-left text-sm leading-relaxed text-zinc-400 md:text-center md:text-base md:leading-loose">
          石垣と木の温もり、やわらかな照明。写真・詳細は準備中です。カウンター席・テーブル席で、ご宴会やご友人との一杯にもお使いいただけます。
        </p>
      </div>
    </section>
  );
}
