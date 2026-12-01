// 苍蓝流笺 · DOM 选择器健康自检定义（Wave 3）
export const DROP_SELECTORS_VERSION = "2026.12.1";

export const DROP_SELECTORS = Object.freeze({
  userMessageBubble: '[data-testid="user-message-bubble"]',
  bubbleFrame: ".agy-user-bubble-frame",
  lexicalEditor: '[contenteditable="true"][data-lexical-editor="true"]',
  breadcrumb: ".monaco-breadcrumbs"
});

export function buildSelectorHealthSummary(injectorStatus = {}) {
  return {
    version: DROP_SELECTORS_VERSION,
    selectors: DROP_SELECTORS,
    connectedTargets: Number(injectorStatus?.connectedCount || 0),
    lastError: String(injectorStatus?.lastError || "")
  };
}
