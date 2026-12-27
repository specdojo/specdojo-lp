import type { Locale } from "../i18n";

const docsSite = "https://docs.specdojo.org/";
const quickStartPath = "specdojo/guides/quick-start-guide.html";
const registerGuidePath = "specdojo/guides/register-operation-guide.html";
const commandReferencePath = "specdojo/references/command-reference.html";
const overviewGuidePath = "specdojo/guides/specdojo-overview-guide.html";
const directoryLayoutPath =
  "specdojo/references/directory-layout-reference.html";
const orchestratorGuidePath =
  "specdojo/guides/orchestrator-operation-guide.html";
const philosophyPath = "specdojo/philosophy/specdojo-philosophy.html";
const ryuGuidePath = "specdojo/guides/ryu-guide.html";
const environmentSetupGuidePath =
  "specdojo/guides/environment-setup-guide.html";

/** 表示する言語の文書サイトのトップページの URL を返す。 */
export function getDocsBase(lang: Locale): string {
  return `${docsSite}${lang}/`;
}

/** 表示する言語の Quick Start の URL を返す。 */
export function getQuickStartUrl(lang: Locale): string {
  return `${getDocsBase(lang)}${quickStartPath}`;
}

/** 表示する言語の登録簿運用ガイドの URL を返す。 */
export function getRegisterGuideUrl(lang: Locale): string {
  return `${getDocsBase(lang)}${registerGuidePath}`;
}

/** 表示する言語の CLI コマンドリファレンスの URL を返す。 */
export function getCommandReferenceUrl(lang: Locale): string {
  return `${getDocsBase(lang)}${commandReferencePath}`;
}

/** 表示する言語の全体概要ガイドの URL を返す。 */
export function getOverviewGuideUrl(lang: Locale): string {
  return `${getDocsBase(lang)}${overviewGuidePath}`;
}

/** 表示する言語のディレクトリレイアウトリファレンスの URL を返す。 */
export function getDirectoryLayoutUrl(lang: Locale): string {
  return `${getDocsBase(lang)}${directoryLayoutPath}`;
}

/** 表示する言語のオーケストレーター運用ガイドの URL を返す。 */
export function getOrchestratorGuideUrl(lang: Locale): string {
  return `${getDocsBase(lang)}${orchestratorGuidePath}`;
}

/** 表示する言語の SpecDojo の理念の URL を返す。 */
export function getPhilosophyUrl(lang: Locale): string {
  return `${getDocsBase(lang)}${philosophyPath}`;
}

/** 表示する言語の流（Ryu）のガイドの URL を返す。 */
export function getRyuGuideUrl(lang: Locale): string {
  return `${getDocsBase(lang)}${ryuGuidePath}`;
}

/** 表示する言語の環境の準備ガイドの URL を返す。 */
export function getEnvironmentSetupGuideUrl(lang: Locale): string {
  return `${getDocsBase(lang)}${environmentSetupGuidePath}`;
}

export const githubUrl = "https://github.com/specdojo/specdojo-cli";
