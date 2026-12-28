import { Postcard } from "@/components/avatar/Postcard";
import { Reveal } from "@/components/ui/Reveal";

export function Greeting() {
  return (
    <section
      id="greeting"
      data-mood="dawn"
      aria-labelledby="greeting-title"
      className="relative pb-[110svh]"
    >
      {/* リンクで移動した直後の1画面に、挨拶の全文が収まるようにする。夜明けの余白はその後ろに置く */}
      <div className="greeting__stage">
        <div aria-hidden className="greeting__veil" />
        <div className="shell relative grid gap-9 md:grid-cols-[1fr_auto] md:items-center md:gap-x-20 md:gap-y-12 lg:grid-cols-[15.5rem_1fr_auto] lg:gap-x-10 xl:gap-x-16">
          <Reveal className="md:order-2">
            <h2 id="greeting-title" className="greeting__title">
              <span className="block">新年あけまして</span>
              <span className="block md:mt-[1.9em]">おめでとうございます。</span>
            </h2>
          </Reveal>
          <Reveal delay={0.06} className="greeting__body md:order-1 md:justify-self-end">
            <p>
              昨年も多くのお客様との出会いに恵まれ、さまざまなプロジェクトに携わることができました。
            </p>
            <p>Webサイト制作、Webシステム開発、モバイルアプリ開発、AI開発。</p>
            <p>
              一つひとつのご依頼に真剣に向き合い、お客様の課題を解決することを大切にしてきました。
            </p>
            <p>
              新しい一年も、技術と誠実さを大切にしながら、皆様のビジネスに新しい価値を提供してまいります。
            </p>
            <p>本年もどうぞよろしくお願いいたします。</p>
          </Reveal>
          <Reveal delay={0.12} y={40} className="justify-self-center md:order-3 md:col-span-2 lg:order-first lg:col-span-1">
            <Postcard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
