import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import ts from "typescript";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src/lib/bonus-calculator.ts");
const source = readFileSync(root, "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2020 }
}).outputText;
const calculator = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);
const calculate = (inputs) => calculator.calculateBonusWithholding({
  grossBonus: 0,
  regularWages: 0,
  priorSupplementalWages: 0,
  stateLocalRate: 0,
  includeAdditionalMedicare: true,
  ...inputs
});

test("salary percentage produces the gross annual bonus", () => {
  assert.equal(calculator.calculateBonusFromPercentage(60000, 10), 6000);
  assert.equal(calculator.calculateBonusFromPercentage(0, 10), 0);
  assert.equal(calculator.calculateBonusFromPercentage(60000, 0), 0);
});

test("standard bonus estimate separates federal and payroll withholding", () => {
  const result = calculate({ grossBonus: 6000 });
  assert.equal(result.federal, 1320);
  assert.equal(result.socialSecurity, 372);
  assert.equal(result.medicare, 87);
  assert.equal(result.additionalMedicare, 0);
  assert.equal(result.takeHome, 4221);
});

test("federal withholding applies 22% through the $1 million threshold and 37% above it", () => {
  const result = calculate({ grossBonus: 20000, priorSupplementalWages: 990000 });
  assert.equal(result.portion22, 10000);
  assert.equal(result.portion37, 10000);
  assert.equal(result.federal, 5900);
  assert.equal(calculate({ grossBonus: 10, priorSupplementalWages: 1000000 }).federal, 3.7);
});

test("high bonus estimates remain finite and apply each payroll threshold", () => {
  const result = calculate({ grossBonus: 2000000 });
  assert.equal(result.federal, 590000);
  assert.equal(result.socialSecurity, 11439);
  assert.equal(result.medicare, 29000);
  assert.equal(Number(result.additionalMedicare.toFixed(2)), 16200);
  assert.equal(result.takeHome, 1353361);
  assert.ok(Object.values(result).every(Number.isFinite));
});

test("Social Security stops at the 2026 wage base, including prior supplemental wages", () => {
  assert.equal(calculate({ grossBonus: 500, regularWages: 184400 }).socialSecurity, 6.2);
  assert.equal(calculate({ grossBonus: 500, regularWages: 184500 }).socialSecurity, 0);
  assert.equal(calculate({ grossBonus: 500, regularWages: 180000, priorSupplementalWages: 4500 }).socialSecurity, 0);
});

test("Additional Medicare withholding starts only on wages over $200,000", () => {
  assert.equal(calculate({ grossBonus: 200, regularWages: 199800 }).additionalMedicare, 0);
  assert.equal(Number(calculate({ grossBonus: 200, regularWages: 199900 }).additionalMedicare.toFixed(2)), 0.9);
  assert.equal(calculate({ grossBonus: 200, regularWages: 199900, includeAdditionalMedicare: false }).additionalMedicare, 0);
});

test("state/local withholding is optional and take-home cannot be negative", () => {
  assert.equal(calculate({ grossBonus: 1000, stateLocalRate: 5 }).stateLocal, 50);
  assert.equal(calculate({ grossBonus: 1000, stateLocalRate: 100 }).takeHome, 0);
});

test("zero bonus produces finite zero withholding", () => {
  const result = calculate({});
  assert.equal(result.takeHome, 0);
  assert.equal(result.total, 0);
  assert.ok(Object.values(result).every(Number.isFinite));
});

test("invalid inputs are rejected rather than producing a misleading estimate", () => {
  assert.throws(() => calculate({ grossBonus: -1 }), RangeError);
  assert.throws(() => calculator.calculateBonusFromPercentage(60000, Number.NaN), RangeError);
  assert.throws(() => calculate({ stateLocalRate: 101 }), RangeError);
});
