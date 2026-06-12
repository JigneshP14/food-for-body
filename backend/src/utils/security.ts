export const sanitizeText = (input: string): string =>
  input.replace(/<\/?script[^>]*>/gi, "").trim();
