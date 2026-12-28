"use client";

/** カーソル位置に淡い光が灯るカード。位置はCSS変数で渡し、Reactの再描画は起こさない。 */
export function ServiceCard({ children }: { children: React.ReactNode }) {
  const handleMove = (event: React.PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--light-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--light-y", `${event.clientY - rect.top}px`);
  };

  return (
    <article className="service-card" onPointerMove={handleMove}>
      {children}
    </article>
  );
}
