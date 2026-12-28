import type { ServiceId } from "@/data/services";

/** 夜の雪原に引いた光の線のような、サービスごとの線画。 */
const ART: Record<ServiceId, React.ReactNode> = {
  web: (
    <>
      <rect x="40" y="34" width="240" height="150" rx="5" />
      <path d="M40 58h240" />
      <path d="M52 46h.01M62 46h.01M72 46h.01" strokeWidth="4" />
      <path d="M58 158l46-48 28 28 38-42 52 62" />
      <path d="M58 76h62M58 88h38" className="art-dim" />
      <path d="M296 84v96a5 5 0 0 1-5 5" className="art-dim" />
      <circle cx="232" cy="92" r="15" className="art-gold" />
    </>
  ),
  system: (
    <>
      <rect x="36" y="38" width="76" height="46" rx="5" />
      <rect x="36" y="136" width="76" height="46" rx="5" />
      <rect x="208" y="87" width="76" height="46" rx="5" className="art-gold" />
      <path d="M112 61h34a10 10 0 0 1 10 10v29a10 10 0 0 0 10 10h42" />
      <path d="M112 159h34a10 10 0 0 0 10-10v-29a10 10 0 0 1 10-10" />
      <path d="M50 55h48M50 67h30M50 153h48M50 165h22M222 104h48M222 116h30" className="art-dim" />
      <circle cx="156" cy="110" r="4.5" className="art-node" />
    </>
  ),
  ai: (
    <>
      <path
        d="M58 62l74-22 58 40 74-28M58 62l28 74 104-56M86 136l66 44 38-100M152 180l84-34-46-66M236 146l28-94M132 40l-46 96"
        className="art-dim"
      />
      <path d="M58 62l74-22 58 40 46 66" />
      {[
        [58, 62],
        [132, 40],
        [264, 52],
        [86, 136],
        [152, 180],
        [236, 146],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4.5" className="art-node" />
      ))}
      <circle cx="190" cy="80" r="13" className="art-gold" />
      <circle cx="190" cy="80" r="4" className="art-gold-node" />
    </>
  ),
  mobile: (
    <>
      <rect x="116" y="22" width="88" height="174" rx="13" />
      <path d="M148 34h24" />
      <path d="M130 62h60M130 76h36" className="art-dim" />
      <rect x="130" y="94" width="60" height="42" rx="4" />
      <rect x="130" y="150" width="60" height="24" rx="12" className="art-gold" />
      <path d="M94 78a48 48 0 0 0 0 62M76 62a74 74 0 0 0 0 94M226 78a48 48 0 0 1 0 62M244 62a74 74 0 0 1 0 94" className="art-dim" />
    </>
  ),
};

export function ServiceArt({ id }: { id: ServiceId }) {
  return (
    <svg viewBox="0 0 320 216" aria-hidden className="service-art">
      {ART[id]}
    </svg>
  );
}
