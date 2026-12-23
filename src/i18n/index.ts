import { en } from "./en";
import { ja } from "./ja";

// 文言の値だけを string に広げ、キーと配列の件数は日本語の辞書のまま保つ。
// ほかの言語の辞書でキーや配列の要素が欠けると、型検査が落ちる。
type Widen<T> = T extends string
  ? string
  : { readonly [K in keyof T]: Widen<T[K]> };

export type Dictionary = Widen<typeof ja>;

export const locales = ["ja", "en"] as const;
export type Locale = (typeof locales)[number];

/** 各言語のトップページのパス。 */
export const homePaths: Record<Locale, string> = {
  ja: "/",
  en: "/en/",
};

const dictionaries: Record<Locale, Dictionary> = { ja, en };

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}
