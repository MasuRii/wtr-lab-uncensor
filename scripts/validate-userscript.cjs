const fs = require('node:fs');
const path = require('node:path');
const { getGreasyForkHeaders, getStandardHeaders } = require('../userscript.metadata.cjs');

const repoRoot = path.resolve(__dirname, '..');

const artifacts = [
  {
    label: 'standard',
    scriptPath: 'dist/wtr-lab-uncensor.user.js',
    metaPath: 'dist/wtr-lab-uncensor.meta.js',
    expectedHeaders: getStandardHeaders({ isDev: false }),
  },
  {
    label: 'greasyfork',
    scriptPath: 'dist/wtr-lab-uncensor-greasyfork.user.js',
    metaPath: 'dist/wtr-lab-uncensor-greasyfork.meta.js',
    expectedHeaders: getGreasyForkHeaders(),
  },
];

function readArtifact(relativePath) {
  const absolutePath = path.join(repoRoot, relativePath);

  if (!fs.existsSync(absolutePath)) {
    throw new Error(`Missing required installable artifact: ${relativePath}`);
  }

  return fs.readFileSync(absolutePath, 'utf8');
}

function extractUserscriptHeader(content, relativePath) {
  const match = content.match(/^\/\/ ==UserScript==\r?\n[\s\S]*?\r?\n\/\/ ==\/UserScript==/);

  if (!match) {
    throw new Error(`Missing userscript metadata header in ${relativePath}`);
  }

  if (!content.startsWith(match[0])) {
    throw new Error(`Userscript metadata header must be the first content in ${relativePath}`);
  }

  return match[0];
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function assertHeaderLine(header, key, value, relativePath) {
  const pattern = new RegExp(`^// @${escapeRegExp(key)}\\s+${escapeRegExp(value)}$`, 'm');

  if (!pattern.test(header)) {
    throw new Error(`Missing metadata line in ${relativePath}: @${key} ${value}`);
  }
}

function assertExpectedHeaders(header, expectedHeaders, relativePath) {
  for (const [key, rawValue] of Object.entries(expectedHeaders)) {
    const values = Array.isArray(rawValue) ? rawValue : [rawValue];

    for (const value of values) {
      assertHeaderLine(header, key, value, relativePath);
    }
  }
}

for (const artifact of artifacts) {
  const script = readArtifact(artifact.scriptPath);
  const meta = readArtifact(artifact.metaPath);
  const scriptHeader = extractUserscriptHeader(script, artifact.scriptPath);
  const metaHeader = extractUserscriptHeader(meta, artifact.metaPath);

  if (scriptHeader !== metaHeader) {
    throw new Error(`${artifact.metaPath} metadata does not match ${artifact.scriptPath}`);
  }

  assertExpectedHeaders(scriptHeader, artifact.expectedHeaders, artifact.scriptPath);
  console.log(`Validated ${artifact.label} userscript metadata: ${artifact.scriptPath} and ${artifact.metaPath}`);
}
