/** Helpers for tests that read the structure of a stylesheet. */

export type CssRule = { selector: string; body: string };
export type AtRuleBlock = { prelude: string; body: string };

export function stripComments(css: string): string {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

/**
 * Every block whose opening matches `opener` (a global regex that ends at
 * the block's `{`), cut out by counting braces, and the stylesheet left
 * without them. A matching block nested inside another is part of it.
 */
export function atRuleBlocks(
  css: string,
  opener: RegExp,
): { blocks: AtRuleBlock[]; outside: string } {
  const blocks: AtRuleBlock[] = [];
  let outside = "";
  let cursor = 0;
  for (const match of css.matchAll(opener)) {
    if (match.index < cursor) continue;
    outside += css.slice(cursor, match.index);
    let depth = 1;
    let i = match.index + match[0].length;
    while (depth > 0 && i < css.length) {
      if (css[i] === "{") depth++;
      if (css[i] === "}") depth--;
      i++;
    }
    blocks.push({
      prelude: match[0].slice(0, -1).trim(),
      body: css.slice(match.index + match[0].length, i - 1),
    });
    cursor = i;
  }
  outside += css.slice(cursor);
  return { blocks, outside };
}

/** Innermost rules (`selector { declarations }`) of a piece of CSS. */
export function cssRules(css: string): CssRule[] {
  return [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((match) => ({
    selector: match[1].trim(),
    body: match[2],
  }));
}
