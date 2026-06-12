const htmlEscapeMap: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  "\"": "&quot;",
  "'": "&#39;"
};

export const sanitizeText = (input: string): string =>
  input
    .replace(/[&<>"']/g, (match) => htmlEscapeMap[match] ?? match)
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim();
