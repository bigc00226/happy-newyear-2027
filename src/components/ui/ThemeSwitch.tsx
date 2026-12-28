"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import { siteConfig } from "@/data/site";
import { getTheme, restoreTheme, setTheme, subscribeTheme } from "@/lib/theme";

/** もう一方の配色の風景画像を、切り替える直前に読み込み始める */
const warmUp = () => {
  document.documentElement.dataset.warm = "";
};

const coolDown = () => {
  delete document.documentElement.dataset.warm;
};

/** 夜(暗い配色)と朝(明るい配色)の切り替え。光がスイッチから広がるように画面が変わる。 */
export function ThemeSwitch() {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => siteConfig.defaultTheme);
  const light = theme === "light";

  // 開発時の Strict Mode は <html> の属性を初期値へ戻すため、描画前に反映し直す
  useLayoutEffect(restoreTheme, []);

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const change = () => {
      setTheme(light ? "dark" : "light");
      coolDown();
    };
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !("startViewTransition" in document)) {
      change();
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const { style } = document.documentElement;
    style.setProperty("--switch-x", `${rect.left + rect.width / 2}px`);
    style.setProperty("--switch-y", `${rect.top + rect.height / 2}px`);
    document.startViewTransition(change);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={light}
      aria-label="明るい配色"
      title={light ? "暗い配色に切り替える" : "明るい配色に切り替える"}
      className="theme-switch"
      onPointerEnter={warmUp}
      onPointerLeave={coolDown}
      onFocus={warmUp}
      onBlur={coolDown}
      onClick={toggle}
    >
      <span aria-hidden className="theme-switch__track">
        <span className="theme-switch__knob" />
      </span>
    </button>
  );
}
