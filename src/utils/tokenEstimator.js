const AVG_RESPONSE_TOKENS = 150;

/**
 * Estimates token usage for a given prompt.
 * Formula: (words in prompt * 1.3) + average response tokens
 */
export const estimateTokens = (prompt) => {
  if (!prompt || !prompt.trim()) return 0;
  const words = prompt.trim().split(/\s+/).length;
  return Math.ceil(words * 1.3) + AVG_RESPONSE_TOKENS;
};
