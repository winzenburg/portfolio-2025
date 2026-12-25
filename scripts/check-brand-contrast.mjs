#!/usr/bin/env node
/**
 * Checks every text and background pair in the brand file against WCAG AA:
 * 4.5 to 1 for text, 3 to 1 for the edge of a form field. It also holds body
 * text on the dark look and the band under 12 to 1, because bright text on a
 * dark page blurs for readers with astigmatism.
 *
 *   pnpm check-contrast
 */
import fs from "node:fs";

const css = fs.readFileSync(
  new URL("../client/src/kinetic/brand-winzenburg.css", import.meta.url),
  "utf8"
);
const blocks = [...css.matchAll(/^(:root[^{]*)\{([^}]*)\}/gm)].map(m => ({
  selector: m[1].trim(),
  vars: Object.fromEntries(
    [...m[2].matchAll(/(--[\w-]+):\s*(#[0-9a-f]{6})\b/gi)].map(v => [
      v[1],
      v[2],
    ])
  ),
}));
const gather = test =>
  Object.assign({}, ...blocks.filter(b => test(b.selector)).map(b => b.vars));
const light = gather(s => !/dark|band/.test(s));
const dark = gather(s => /dark/.test(s));
const band = gather(s => /band/.test(s));

const looks = {
  light,
  dark: { ...light, ...dark },
  band: { ...light, ...band },
};

const luminance = hex => {
  const [r, g, b] = [1, 3, 5].map(i => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const C = "--ds-color-";
const SURFACES = [
  `${C}bg`,
  `${C}bg-sunken`,
  `${C}bg-surface`,
  `${C}bg-elevated`,
];
const TEXT = [
  `${C}fg`,
  `${C}fg-muted`,
  `${C}brand-primary`,
  `${C}brand-accent`,
];
const pairs = [
  ...TEXT.flatMap(t => SURFACES.map(s => [t, s, 4.5])),
  [`${C}brand-on-primary`, `${C}brand-primary`, 4.5],
  ...["success", "warning", "error"].map(t => [
    `${C}status-${t}-fg`,
    `${C}status-${t}-bg`,
    4.5,
  ]),
  ...SURFACES.map(s => [`${C}border-input`, s, 3]),
];

let failures = 0;
for (const [look, vars] of Object.entries(looks)) {
  let lowest = Infinity;
  for (const [text, surface, floor] of pairs) {
    if (!vars[text] || !vars[surface]) {
      console.error(`${look}: ${text} or ${surface} has no value`);
      failures++;
      continue;
    }
    const ratio = contrast(vars[text], vars[surface]);
    if (floor === 4.5) lowest = Math.min(lowest, ratio);
    if (ratio < floor) {
      console.error(
        `${look}: ${text} on ${surface} is ${ratio.toFixed(2)}, needs ${floor}`
      );
      failures++;
    }
  }
  const body = contrast(vars[`${C}fg`], vars[`${C}bg`]);
  if (look !== "light" && body > 12) {
    console.error(
      `${look}: body text is ${body.toFixed(1)}, over the 12 to 1 glare limit`
    );
    failures++;
  }
  console.log(
    `${look}: body text ${body.toFixed(1)} to 1, lowest text pair ${lowest.toFixed(1)} to 1`
  );
}
process.exit(failures ? 1 : 0);
