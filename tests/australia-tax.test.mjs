import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Module } from "node:module";
import path from "node:path";
import { test } from "node:test";
import ts from "typescript";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function loadTypeScript(filePath, dependencies = {}) {
  const source = readFileSync(filePath, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }
  }).outputText;
  const loaded = new Module(filePath);
  loaded.filename = filePath;
  loaded.paths = Module._nodeModulePaths(path.dirname(filePath));
  const originalRequire = loaded.require.bind(loaded);
  loaded.require = (specifier) => Object.hasOwn(dependencies, specifier)
    ? dependencies[specifier]
    : originalRequire(specifier);
  loaded._compile(output, filePath);
  return loaded.exports;
}

const taxDir = path.resolve(__dirname, "../src/lib/tax");
const taxTypes = loadTypeScript(path.join(taxDir, "types.ts"));
const {
  AU,
  AU_MEDICARE_LEVY_THRESHOLDS_2025_26,
  AU_SUPER_MAX_BASE_2026_27,
  AU_SUPER_RATE,
  australiaSuper,
  australiaTax
} = loadTypeScript(path.join(taxDir, "countries.ts"), { "./types": taxTypes });
const lineAmount = (result, label) => result.lines.find((line) => line.label === label).amount;

test("Australian resident tax brackets apply at each boundary", () => {
  assert.deepEqual(AU.map(({ upTo, rate }) => [upTo, rate]), [
    [18200, 0],
    [45000, 0.15],
    [135000, 0.3],
    [190000, 0.37],
    [Infinity, 0.45]
  ]);
  assert.equal(Number(taxTypes.progressive(18201, AU).toFixed(2)), 0.15);
  assert.equal(Number(taxTypes.progressive(45001, AU).toFixed(2)), 4020.3);
  assert.equal(Number(taxTypes.progressive(135001, AU).toFixed(2)), 31020.37);
  assert.equal(Number(taxTypes.progressive(190001, AU).toFixed(2)), 51370.45);
  assert.equal(lineAmount(australiaTax({ gross: 18200 }), "Income tax (after LITO)"), 0);
  assert.equal(lineAmount(australiaTax({ gross: 45000 }), "Income tax (after LITO)"), 3695);
  assert.equal(lineAmount(australiaTax({ gross: 135000 }), "Income tax (after LITO)"), 31020);
  assert.equal(lineAmount(australiaTax({ gross: 190000 }), "Income tax (after LITO)"), 51370);
});

test("Medicare levy phase-in handles threshold boundaries", () => {
  assert.deepEqual(AU_MEDICARE_LEVY_THRESHOLDS_2025_26, { lower: 28011, upper: 35013 });
  assert.equal(lineAmount(australiaTax({ gross: 28011 }), "Medicare levy (2%)"), 0);
  assert.equal(lineAmount(australiaTax({ gross: 28012 }), "Medicare levy (2%)"), 0.1);
  assert.equal(lineAmount(australiaTax({ gross: 35013 }), "Medicare levy (2%)"), 700.2);
  assert.equal(lineAmount(australiaTax({ gross: 35014 }), "Medicare levy (2%)"), 700.28);
});

test("zero salary produces a finite zero result", () => {
  const result = australiaTax({ gross: 0 });
  assert.equal(result.net, 0);
  assert.equal(result.totalDeductions, 0);
  assert.equal(result.effectiveRate, 0);
  assert.ok(result.lines.every((line) => Number.isFinite(line.amount)));
});

test("high salary uses the top bracket without deducting employer super", () => {
  const result = australiaTax({ gross: 1000000 });
  assert.equal(lineAmount(result, "Income tax (after LITO)"), 415870);
  assert.equal(lineAmount(result, "Medicare levy (2%)"), 20000);
  assert.equal(result.net, 564130);
  assert.ok(result.lines.every((line) => !line.label.toLowerCase().includes("super")));
});

test("employer super is capped separately from net take-home pay", () => {
  assert.equal(AU_SUPER_RATE, 0.12);
  assert.equal(AU_SUPER_MAX_BASE_2026_27, 270830);
  assert.equal(australiaSuper(100000), 12000);
  assert.equal(australiaSuper(1000000), 32499.6);
});
