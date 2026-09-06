#!/usr/bin/env node
/**
 * pipeline.js — runs the full generation pipeline for testing.
 * 
 * Usage: node scripts/pipeline.js "description" [--style <style>] [--mode auto|interview|recipe]
 * 
 * Runs the complete pipeline: match → validate → compose → output.
 * Generates a demo page from a description.
 */

import { writeFileSync } from 'fs';
import { matchIntent } from '../engine/matcher.js';
import { PageState } from '../engine/constraints.js';
import { composePage } from '../engine/composer.js';
import { renderFullPreview } from '../engine/renderer.js';

const args = process.argv.slice(2);

if (args.length === 0) {
  console.error('Usage: node scripts/pipeline.js "description" [--style <style>] [--output <file>]');
  process.exit(1);
}

// Parse args
let description = '';
let styleOverride = null;
let outputFile = null;

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--style' && args[i + 1]) {
    styleOverride = args[i + 1];
    i++;
  } else if (args[i] === '--output' && args[i + 1]) {
    outputFile = args[i + 1];
    i++;
  } else {
    description += (description ? ' ' : '') + args[i];
  }
}

console.log('=== ONE PAGE LOVE DESIGN PIPELINE ===\n');

// Step 1: Match intent
console.log('📡 Matching intent...');
const match = matchIntent(description);
if (styleOverride) match.style = styleOverride;

console.log(`   Genre: ${match.genre}`);
console.log(`   Style: ${match.style}`);
console.log(`   Sections: ${match.sections.length}`);

// Step 2: Build page state
console.log('\n🔨 Building page state...');
const state = new PageState();
state.genre = match.genre;
state.style = match.style;
state.title = `${match.genre} — ${match.style}`;
state.description = description;

// Convert matched sections to section objects
state.sections = match.sections.map((sectionType, i) => ({
  type: sectionType,
  name: sectionType.charAt(0).toUpperCase() + sectionType.slice(1).replace(/-/g, ' '),
  elements: getDefaultElements(sectionType),
}));

// Lock all layers (auto mode)
state.layers = {
  structure: { locked: true, data: {} },
  layout: { locked: true, data: {} },
  typography: { locked: true, data: {} },
  color: { locked: true, data: {} },
  decoration: { locked: true, data: {} },
  polish: { locked: true, data: {} },
};

// Step 3: Validate
console.log('🔍 Validating...');
const validation = state.validate();
if (validation.errors.length > 0) {
  console.log('   ❌ Errors:');
  validation.errors.forEach(e => console.log(`      • ${e}`));
} else {
  console.log('   ✅ Valid');
}
if (validation.warnings.length > 0) {
  console.log('   ⚠️  Warnings:');
  validation.warnings.forEach(w => console.log(`      • ${w}`));
}

// Step 4: Preview
console.log('\n📐 Preview:');
console.log(renderFullPreview(state));

// Step 5: Compose
console.log('\n🎨 Composing HTML...');
try {
  const html = composePage(state);

  if (outputFile) {
    writeFileSync(outputFile, html, 'utf-8');
    console.log(`   ✅ Written to ${outputFile}`);
  } else {
    console.log(`   ✅ ${html.length} bytes generated (use --output to save)`);
  }
} catch (e) {
  console.log(`   ❌ Composition failed: ${e.message}`);
}

function getDefaultElements(sectionType) {
  const defaults = {
    hero: [
      { type: 'headline', label: 'Your Headline Here' },
      { type: 'subhead', label: 'A compelling subhead that explains the value.' },
      { type: 'cta', label: 'Get Started', url: '#' },
    ],
    features: [
      { type: 'headline', label: 'Features' },
      { type: 'feature-card', title: 'Feature One', body: 'Description of this feature.' },
      { type: 'feature-card', title: 'Feature Two', body: 'Description of this feature.' },
      { type: 'feature-card', title: 'Feature Three', body: 'Description of this feature.' },
    ],
    testimonials: [
      { type: 'headline', label: 'Testimonials' },
      { type: 'testimonial-card', quote: 'This product changed how we work.', author: 'Jane Doe', role: 'CEO, Acme' },
    ],
    pricing: [
      { type: 'headline', label: 'Pricing' },
      { type: 'pricing-tier', name: 'Starter', price: '$9', features: ['Feature A', 'Feature B'], cta: 'Choose' },
      { type: 'pricing-tier', name: 'Pro', price: '$29', featured: true, features: ['Feature A', 'Feature B', 'Feature C'], cta: 'Choose' },
      { type: 'pricing-tier', name: 'Enterprise', price: '$99', features: ['Everything in Pro', 'Priority support'], cta: 'Contact' },
    ],
    faq: [
      { type: 'headline', label: 'FAQ' },
      { type: 'faq-item', question: 'How does this work?', answer: 'Explanation here.' },
      { type: 'faq-item', question: 'What is included?', answer: 'Everything you need.' },
    ],
    cta: [
      { type: 'headline', label: 'Ready to get started?' },
      { type: 'cta', label: 'Sign Up Now', url: '#' },
    ],
    footer: [
      { type: 'copyright', label: `© ${new Date().getFullYear()} Company Name` },
    ],
  };
  return defaults[sectionType] || [{ type: 'headline', label: sectionType }];
}
