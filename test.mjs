// 환산식이 학교 원표(docs/table-4.3.pdf, docs/table-4.5.pdf)와 맞는지 본다. 실행: node test.mjs
// 식이 구간별 직선이라, 구간마다 양 끝값을 고정하면 사이 값도 고정된다.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("index.html", import.meta.url), "utf8");
const code = html.slice(
    html.indexOf("function score43"),
    html.indexOf("function buildIndex"),
);
const { score43, score45 } = new Function(
    code + "\nreturn { score43, score45 };",
)();

// 평점×100 → 환산점수×10. null은 표에 없는 평점
const 원표43 = { 0: 0, 1: null, 39: null, 40: 600, 300: 860, 419: 979, 420: 980, 421: 982, 430: 1000, 431: null };
const 원표45 = { 99: null, 100: 600, 360: 860, 399: 899, 400: 900, 401: 902, 450: 1000, 451: null };

for (const [g, s] of Object.entries(원표43)) assert.equal(score43(+g), s, `4.3만점 ${g / 100}`);
for (const [g, s] of Object.entries(원표45)) assert.equal(score45(+g), s, `4.5만점 ${g / 100}`);
console.log("통과: 환산식이 원표와 맞습니다");
