#!/usr/bin/env node
/**
 * preview.js — generates a wireframe preview from a page state.
 * 
 * Usage: node scripts/preview.js <page-state.json> [--map] [--layers]
 * 
 * Renders the structural map and/or wireframe preview of a page state.
 * Useful for testing the renderer and demonstrating the skill's output.
 */

import { readFileSync } from 'fs';
import { renderFullPreview, renderStructuralMap, renderLayerStatus, renderWireframe } from '../engine/renderer.js';

const args = process.argv.slice(2);

if (args.length === 0) {
  console.error('Usage: node scripts/preview.js <page-state.json> [--map] [--layers] [--wire]');
  process.exit(1);
}

const inputFile = args[0];
const showMap = args.includes('--map');
const showLayers = args.includes('--layers');
const showWire = args.includes('--wire');
const showAll = !showMap && !showLayers && !showWire;

let pageState;
try {
  const raw = readFileSync(inputFile, 'utf-8');
  pageState = JSON.parse(raw);
} catch (e) {
  console.error(`Error reading ${inputFile}: ${e.message}`);
  process.exit(1);
}

if (showAll) {
  console.log(renderFullPreview(pageState));
} else {
  if (showLayers) console.log(renderLayerStatus(pageState));
  if (showMap) {
    console.log('');
    console.log(renderStructuralMap(pageState));
  }
  if (showWire) {
    console.log('');
    console.log(renderWireframe(pageState));
  }
}
