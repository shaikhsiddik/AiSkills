#!/usr/bin/env node
// Validates every skills/**/SKILL.md against skills.schema.json's rules:
// name + description required, name kebab-case, name matches its directory.
// Hand-rolled instead of a YAML/ajv dependency — the schema is two flat
// string fields, not worth a parser + validator library.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, basename, dirname } from "node:path";

const NAME_RE = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;

function findSkillFiles(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) findSkillFiles(full, out);
    else if (entry === "SKILL.md") out.push(full);
  }
  return out;
}

function parseFrontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return null;
  const fields = {};
  for (const line of match[1].split("\n")) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    fields[line.slice(0, idx).trim()] =
      line.slice(idx + 1).trim().replace(/^["']|["']$/g, "");
  }
  return fields;
}

let failed = false;
for (const file of findSkillFiles("skills")) {
  const dirName = basename(dirname(file));
  const fm = parseFrontmatter(readFileSync(file, "utf8"));
  const problems = [];
  if (!fm) {
    problems.push("missing frontmatter");
  } else {
    if (!fm.name) problems.push("missing name");
    else if (fm.name !== dirName) problems.push(`name "${fm.name}" != directory "${dirName}"`);
    else if (!NAME_RE.test(fm.name)) problems.push(`name "${fm.name}" is not kebab-case`);
    if (!fm.description) problems.push("missing description");
  }
  if (problems.length) {
    failed = true;
    console.error(`${file}: ${problems.join("; ")}`);
  }
}

if (failed) process.exit(1);
console.log("All SKILL.md frontmatter valid.");
