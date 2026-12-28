type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** 隣り合う要素より遅らせる度合い(0〜0.3 程度) */
  delay?: number;
  /** 出現時の縦移動量(px) */
  y?: number;
};

/**
 * スクロールで画面に入るにつれて、静かに立ち上がる共通の出現モーション。
 * JavaScript の実行を待たず CSS だけで動くため、リンクで移動した直後でも内容が必ず見えている。
 */
export function Reveal({ children, className = "", delay = 0, y = 28 }: RevealProps) {
  return (
    <div className={`reveal ${className}`} style={{ "--late": delay, "--rise": `${y}px` } as React.CSSProperties}>
      {children}
    </div>
  );
}
