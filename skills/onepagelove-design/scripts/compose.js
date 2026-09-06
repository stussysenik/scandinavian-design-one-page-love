#!/usr/bin/env node
/**
 * compose.js — generates final HTML from a page state.
 * 
 * Usage: node scripts/compose.js <page-state.json> <output.html>
 * 
 * Reads a page state JSON file and generates the production HTML output.
 * This is the final step in the pipeline.
 */

import { readFileSync, writeFileSync } from 'fs';
import { composePage } from '../engine/composer.js';

const args = process.argv.slice(2);

if (args.length < 2) {
  console.error('Usage: node scripts/compose.js <page-state.json> <output.html>');
  process.exit(1);
}

const inputFile = args[0];
const outputFile = args[1];

let pageState;
try {
  const raw = readFileSync(inputFile, 'utf-8');
  pageState = JSON.parse(raw);
} catch (e) {
  console.error(`Error reading ${inputFile}: ${e.message}`);
  process.exit(1);
}

try {
  const html = composePage(pageState);
  writeFileSync(outputFile, html, 'utf-8');
  console.log(`✅ Generated ${outputFile}`);
  console.log(`   Sections: ${pageState.sections?.length || 0}`);
  console.log(`   Style: ${pageState.style || '(default)'}`);
  console.log(`   Genre: ${pageState.genre || '(none)'}`);
} catch (e) {
  console.error(`❌ Composition failed: ${e.message}`);
  process.exit(1);
}
