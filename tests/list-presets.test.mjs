import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(
  new URL("../skills/markdown-guide/scripts/list-presets.mjs", import.meta.url)
);
const wrapper = fileURLToPath(
  new URL("../scripts/list-presets.mjs", import.meta.url)
);

function run(...args) {
  return spawnSync(process.execPath, [script, ...args], { encoding: "utf8" });
}

test("lists all presets", () => {
  const result = run();

  assert.equal(result.status, 0);
  assert.match(result.stdout, /\| ID \| Status \| Applies to \| Purpose \|/);
  assert.match(result.stdout, /\| project \| active \|/);
  assert.match(result.stdout, /\| project-v1 \| disabled \|/);
  assert.match(result.stdout, /\| stitch-design \| active \|/);
  assert.match(result.stdout, /\| adr \| active \|/);
  assert.match(result.stdout, /\| todo-list \| active \|/);
  assert.match(result.stdout, /\| backlog \| active \|/);
  assert.match(result.stdout, /\| report-bridge \| active \|/);
  assert.match(result.stdout, /\| glossary \| active \|/);
  assert.match(result.stdout, /\| code-review \| active \|/);
  assert.match(result.stdout, /\| review-followup \| active \|/);
  assert.match(result.stdout, /\| acceptance-criteria \| active \|/);
  assert.match(result.stdout, /\| test-plan \| active \|/);
  assert.match(result.stdout, /\| risk-register \| active \|/);
  assert.match(result.stdout, /\| technical-design \| active \|/);
  assert.match(result.stdout, /\| development-plan \| active \|/);
  assert.match(result.stdout, /\| topic-index \| active \|/);
});

test("searches tracking and index presets", () => {
  const tracking = run("tracking");
  const index = run("index");

  assert.equal(tracking.status, 0);
  assert.match(tracking.stdout, /\| development-plan \| active \|/);

  assert.equal(index.status, 0);
  assert.match(index.stdout, /\| topic-index \| active \|/);
});

test("searches bundle presets", () => {
  const bundle = run("bundle");

  assert.equal(bundle.status, 0);
  assert.match(bundle.stdout, /\| report-bridge \| active \|/);
});

test("searches planning presets", () => {
  const risk = run("risk");
  const design = run("design");
  const testPlan = run("test plan");

  assert.equal(risk.status, 0);
  assert.match(risk.stdout, /\| risk-register \| active \|/);

  assert.equal(design.status, 0);
  assert.match(design.stdout, /\| technical-design \| active \|/);

  assert.equal(testPlan.status, 0);
  assert.match(testPlan.stdout, /\| test-plan \| active \|/);
});

test("root wrapper works from the repository root", () => {
  const result = spawnSync(process.execPath, [wrapper, "adr"], {
    encoding: "utf8",
  });

  assert.equal(result.status, 0);
  assert.match(result.stdout, /\| adr \| active \|/);
});

test("searches acceptance criteria by the CDA alias", () => {
  const result = run("cda");

  assert.equal(result.status, 0);
  assert.match(result.stdout, /\| acceptance-criteria \| active \|/);
});

test("searches review presets", () => {
  const result = run("review");

  assert.equal(result.status, 0);
  assert.match(result.stdout, /\| code-review \| active \|/);
  assert.match(result.stdout, /\| review-followup \| active \|/);
  assert.match(result.stdout, /\| post-mortem \| active \|/);
});

test("searches by id", () => {
  const result = run("adr");

  assert.equal(result.status, 0);
  assert.match(result.stdout, /\| adr \| active \|/);
  assert.doesNotMatch(result.stdout, /stitch-design/);
});

test("searches by applies-to and purpose", () => {
  const result = run("ui");

  assert.equal(result.status, 0);
  assert.match(result.stdout, /\| stitch-design \| active \|/);
});

test("searches cases where the query matches multiple presets", () => {
  const result = run("incident");

  assert.equal(result.status, 0);
  assert.match(result.stdout, /\| incident \| active \|/);
  assert.match(result.stdout, /\| post-mortem \| active \|/);
});

test("returns a non-zero exit code when nothing matches", () => {
  const result = run("definitely-not-a-preset");

  assert.equal(result.status, 1);
  assert.match(result.stderr, /No presets match/);
});

test("supports plain text output", () => {
  const result = run("--plain", "adr");

  assert.equal(result.status, 0);
  assert.match(result.stdout, /ID\s+STATUS\s+APPLIES TO\s+PURPOSE/);
  assert.match(result.stdout, /adr\s+active/);
  assert.doesNotMatch(result.stdout, /^\| ID/m);
});

test("parses CRLF and BOM line endings", () => {
  const root = mkdtempSync(join(tmpdir(), "markdown-guide-crlf-"));
  const copiedScript = join(root, "scripts", "list-presets.mjs");

  try {
    mkdirSync(join(root, "scripts"));
    mkdirSync(join(root, "presets"));
    copyFileSync(script, copiedScript);

    const fixture = [
      "\uFEFF---",
      "id: crlf",
      "status: active",
      "applies-to: [ui, test]",
      "---",
      "",
      "## Purpose",
      "",
      "CRLF fixture.",
      "",
    ].join("\r\n");

    writeFileSync(join(root, "presets", "crlf.md"), fixture);

    const result = spawnSync(process.execPath, [copiedScript], {
      encoding: "utf8",
    });

    assert.equal(result.status, 0);
    assert.match(result.stdout, /\| crlf \| active \| ui, test \| CRLF fixture\. \|/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
