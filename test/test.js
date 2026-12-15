import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();

function read(p) {
  return readFileSync(join(ROOT, p), "utf8");
}

function exists(p) {
  try {
    readFileSync(join(ROOT, p), "utf8");
    return true;
  } catch {
    return false;
  }
}

function wordCount(text) {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

test("required files exist", () => {
  const required = [
    "README.md",
    "LICENSE",
    "idea.md",
    "STATUS.md",
    "package.json",
    "worksheets/prompt-templates.md",
    "worksheets/tool-tracker.md",
    "worksheets/ai-log.md",
    "worksheets/safety-checklist.md",
    "printable/prompt-templates.html",
    "printable/tool-tracker.html",
    "printable/ai-log.html",
    "printable/safety-checklist.html",
  ];
  for (const file of required) {
    assert.ok(exists(file), `missing required file: ${file}`);
  }
});

test("LICENSE has exact copyright line", () => {
  const text = read("LICENSE");
  assert.ok(
    text.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
    "LICENSE missing exact copyright line"
  );
});

test("README credits Asdale Dynamics, LLC", () => {
  const text = read("README.md");
  assert.ok(/Asdale Dynamics, LLC/.test(text), "README missing Asdale Dynamics credit");
});

test("README has a Usage section", () => {
  const text = read("README.md");
  assert.ok(/^## Usage$/m.test(text), "README missing Usage section");
  assert.ok(text.includes("npm test") || text.includes("node --test"), "README missing test commands");
});

test("each worksheet markdown has 3000+ words", () => {
  const worksheets = [
    "worksheets/prompt-templates.md",
    "worksheets/tool-tracker.md",
    "worksheets/ai-log.md",
    "worksheets/safety-checklist.md",
  ];
  for (const file of worksheets) {
    const count = wordCount(read(file));
    assert.ok(count >= 3000, `${file} has ${count} words, need 3000+`);
  }
});

test("no stubs, TODOs, or placeholder content in worksheets", () => {
  const worksheets = [
    "worksheets/prompt-templates.md",
    "worksheets/tool-tracker.md",
    "worksheets/ai-log.md",
    "worksheets/safety-checklist.md",
  ];
  for (const file of worksheets) {
    const text = read(file);
    assert.ok(!/(?<!pay )stub|TODO|FIXME|PLACEHOLDER|Lorem ipsum|XXX/i.test(text), `${file} contains placeholder content`);
  }
});

test("printable HTML files exist and are non-empty", () => {
  const files = [
    "printable/prompt-templates.html",
    "printable/tool-tracker.html",
    "printable/ai-log.html",
    "printable/safety-checklist.html",
  ];
  for (const file of files) {
    const text = read(file);
    assert.ok(text.length > 1000, `${file} is too small or empty`);
    assert.ok(text.includes("<title>"), `${file} missing title`);
    assert.ok(text.includes("@media print"), `${file} missing print styles`);
  }
});

test("local links between worksheets resolve", () => {
  const mdFiles = [
    "worksheets/prompt-templates.md",
    "worksheets/tool-tracker.md",
    "worksheets/ai-log.md",
    "worksheets/safety-checklist.md",
  ];
  for (const file of mdFiles) {
    const text = read(file);
    const links = text.match(/\((\.\.\/worksheets\/[^)]+\.md)\)/g) || [];
    for (const link of links) {
      const target = link.slice(1, -1);
      assert.ok(exists(target), `broken link in ${file}: ${target}`);
    }
  }
});
