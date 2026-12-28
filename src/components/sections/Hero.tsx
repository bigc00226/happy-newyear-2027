const GREETING = "謹賀新年";

export function Hero() {
  return (
    <section data-mood="night" aria-labelledby="hero-title" className="hero">
      <div className="hero__content">
        <h1 id="hero-title">
          <span className="sr-only">謹賀新年 2027</span>
          <span aria-hidden className="hero__greeting">
            {Array.from(GREETING, (letter, index) => (
              <span key={index} className="hero__letter" style={{ animationDelay: `${0.5 + index * 0.28}s` }}>
                {letter}
              </span>
            ))}
          </span>
          <span aria-hidden className="hero__year">
            <span className="gold-text">202</span>
            {/* 最後の一桁だけが 6 から 7 へ。年が改まる瞬間を表す */}
            <span className="hero__turn">
              <span className="hero__turn-reel">
                <span className="gold-text">6</span>
                <span className="gold-text">7</span>
              </span>
            </span>
          </span>
        </h1>
        <p className="hero__tagline">
          <span className="inline-block">新しい年。</span>
          <span className="inline-block">新しい挑戦。</span>
          <span className="inline-block">新しい可能性。</span>
        </p>
        <p className="hero__message">
          <span className="block">新しい一年が、皆様にとって</span>
          <span className="block">
            <span className="inline-block">素晴らしい可能性に満ちた一年と</span>
            <span className="inline-block">なりますように。</span>
          </span>
        </p>
      </div>
      <a href="#greeting" className="sunrise-cue">
        <span aria-hidden className="sunrise-cue__horizon">
          <span className="sunrise-cue__sun" />
        </span>
        <span className="theme-dark">スクロールして、夜明けへ</span>
        <span className="theme-light">スクロールして、新年のご挨拶へ</span>
      </a>
    </section>
  );
}
