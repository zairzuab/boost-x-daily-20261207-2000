const { chmodSync, mkdirSync, readFileSync, writeFileSync } = require('node:fs');
const { resolve } = require('node:path');

// Preserve the manifest bytes rather than parsing and serializing its JSON.
const repositoryRoot = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const destinationRoot = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const manifestBytes = readFileSync(resolve(repositoryRoot, 'POSTS.json'));

// Recursive mkdir accepts an existing mount; never change that mount's mode.
mkdirSync(destinationRoot, { recursive: true });
const outputManifest = resolve(destinationRoot, 'POSTS.json');
writeFileSync(outputManifest, manifestBytes);
// Restrictive umasks must not hide the artifact; leave the directory alone.
chmodSync(outputManifest, 0o644);
