#!/usr/bin/env node
/**
 * match.js — tests the intent matcher with a description.
 * 
 * Usage: node scripts/match.js "description of the page"
 * 
 * Shows how the matcher decomposes a description into taxonomy coordinates.
 * Useful for testing and calibrating the matching layer.
 */

import { matchIntent } from '../engine/matcher.js';

const description = process.argv.slice(2).join(' ');

if (!description) {
  console.error('Usage: node scripts/match.js "description of the page"');
  console.error('');
  console.error('Examples:');
  console.error('  node scripts/match.js "SaaS landing page for a design tool"');
  console.error('  node scripts/match.js "portfolio for a brutalist designer"');
  console.error('  node scripts/match.js "event page for a tech conference"');
  process.exit(1);
}

const result = matchIntent(description);

console.log('=== INTENT MATCHING ===\n');
console.log(`Input: "${description}"\n`);
console.log(`Genre:     ${result.genre}`);
console.log(`Audience:  ${result.audience}`);
console.log(`Style:     ${result.style}`);
console.log(`Layout:    ${result.layout}`);
console.log(`Tone:      ${result.tone}`);
console.log(`Sections:  ${result.sections.join(' → ')}`);
console.log(`Confidence: ${(result.confidence * 100).toFixed(0)}%`);
console.log(`\nOverridable: ${result.overridable.join(', ')}`);
