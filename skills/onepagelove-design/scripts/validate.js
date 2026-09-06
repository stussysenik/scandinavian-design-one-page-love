#!/usr/bin/env node
/**
 * validate.js — validates a page state against all constraint rules.
 * 
 * Usage: node scripts/validate.js <page-state.json>
 * 
 * Reads a JSON file representing page state and checks:
 * - Layer ordering (no skipped dependencies)
 * - Style coherence (no conflicting styles)
 * - Accessibility (contrast minimums)
 * - Density budgets (element counts per section)
 * - Primary action limits
 */

import { readFileSync } from 'fs';
import { PageState } from '../engine/constraints.js';

const args = process.argv.slice(2);

if (args.length === 0) {
  console.error('Usage: node scripts/validate.js <page-state.json>');
  console.error('');
  console.error('Validates a page state JSON file against all design constraints.');
  console.error('Returns 0 if valid, 1 if violations found.');
  process.exit(1);
}

const inputFile = args[0];

let pageState;
try {
  const raw = readFileSync(inputFile, 'utf-8');
  pageState = JSON.parse(raw);
} catch (e) {
  console.error(`Error reading ${inputFile}: ${e.message}`);
  process.exit(1);
}

// Reconstruct PageState from JSON
const state = new PageState();
state.sections = pageState.sections || [];
state.style = pageState.style;
state.genre = pageState.genre;

// Restore layer locks
if (pageState.layers) {
  for (const [layer, data] of Object.entries(pageState.layers)) {
    if (data.locked) {
      state.layers[layer] = { locked: true, data: data.data || null };
    }
  }
}

// Run validation
const result = state.validate();

// Output results
console.log('=== CONSTRAINT VALIDATION ===\n');

console.log(`Style: ${state.style || '(none)'}`);
console.log(`Genre: ${state.genre || '(none)'}`);
console.log(`Sections: ${state.sections.length}`);
console.log(`Layers locked: ${Object.entries(state.layers).filter(([_, v]) => v.locked).map(([k]) => k).join(', ') || '(none)'}`);

if (result.errors.length > 0) {
  console.log(`\n❌ ERRORS (${result.errors.length}):`);
  for (const error of result.errors) {
    console.log(`  • ${error}`);
  }
}

if (result.warnings.length > 0) {
  console.log(`\n⚠️  WARNINGS (${result.warnings.length}):`);
  for (const warning of result.warnings) {
    console.log(`  • ${warning}`);
  }
}

if (result.valid && result.warnings.length === 0) {
  console.log('\n✅ All constraints passed.');
  process.exit(0);
} else if (result.valid) {
  console.log('\n✅ Passed with warnings.');
  process.exit(0);
} else {
  console.log('\n❌ Validation failed.');
  process.exit(1);
}
