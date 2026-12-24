import type { Locale } from "../i18n";

const docsSite = "https://docs.specdojo.org/";
const quickStartPath = "specdojo/guides/quick-start-guide.html";

/** 表示する言語の文書サイトのトップページの URL を返す。 */
export function getDocsBase(lang: Locale): string {
  return `${docsSite}${lang}/`;
}

/** 表示する言語の Quick Start の URL を返す。 */
export function getQuickStartUrl(lang: Locale): string {
  return `${getDocsBase(lang)}${quickStartPath}`;
}

export const githubUrl = "https://github.com/specdojo/specdojo-cli";

// 以下は日本語の文書の URL。言語を受け取らない部品が使う。
export const docsBase = getDocsBase("ja");

export const quickStartUrl = getQuickStartUrl("ja");
export const registerGuideUrl = `${docsBase}specdojo/guides/register-operation-guide.html`;
export const commandReferenceUrl = `${docsBase}specdojo/references/command-reference.html`;
export const overviewGuideUrl = `${docsBase}specdojo/guides/specdojo-overview-guide.html`;
export const directoryLayoutUrl = `${docsBase}specdojo/references/directory-layout-reference.html`;
export const orchestratorGuideUrl = `${docsBase}specdojo/guides/orchestrator-operation-guide.html`;
