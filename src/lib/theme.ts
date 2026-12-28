import { siteConfig, type Theme } from "@/data/site";

/** 選んだ配色を覚えておくための localStorage のキー */
const STORAGE_KEY = "newyear-2027-theme";

/** ブラウザのツールバーなどに使われる色 */
export const themeColors: Record<Theme, string> = { dark: "#071426", light: "#f3f9fe" };

/**
 * 最初の描画より前に <head> で実行し、前回選んだ配色を復元する。
 * これがないと、明るい配色を選んだ人にも一瞬だけ暗い画面が見えてしまう。
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}})()`;

const listeners = new Set<() => void>();

export function subscribeTheme(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColors[theme]);
  listeners.forEach((listener) => listener());
}

export function setTheme(theme: Theme) {
  applyTheme(theme);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // 保存できない環境(プライベートブラウズなど)でも、表示の切り替えだけは行う
  }
}

/** 保存済みの配色を反映し直す。ツールバーの色もここで揃う。 */
export function restoreTheme() {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch {}
  applyTheme(saved === "light" || saved === "dark" ? saved : siteConfig.defaultTheme);
}
