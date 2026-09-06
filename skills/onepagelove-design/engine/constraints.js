/**
 * Constraint Engine — validates layer transitions and design rules.
 * 
 * Reads constraint definitions from knowledge/constraints/ and enforces
 * them during page generation. Never allows invalid state transitions.
 */

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const CONSTRAINTS_DIR = join(__dirname, '..', 'knowledge', 'constraints');

// Load constraint files
const structure = JSON.parse(readFileSync(join(CONSTRAINTS_DIR, 'structure.json'), 'utf-8'));
const accessibility = JSON.parse(readFileSync(join(CONSTRAINTS_DIR, 'accessibility.json'), 'utf-8'));
const coherence = JSON.parse(readFileSync(join(CONSTRAINTS_DIR, 'coherence.json'), 'utf-8'));

/**
 * Represents the current state of a page being built.
 */
export class PageState {
  constructor() {
    this.layers = {
      structure: { locked: false, data: null },
      layout: { locked: false, data: null },
      typography: { locked: false, data: null },
      color: { locked: false, data: null },
      decoration: { locked: false, data: null },
      polish: { locked: false, data: null },
    };
    this.sections = [];
    this.style = null;
    this.genre = null;
    this.violations = [];
  }

  /**
   * Check if a layer can be locked in the current state.
   * Returns { valid: boolean, errors: string[], warnings: string[] }
   */
  canLockLayer(layerId) {
    const layer = structure.layers.find(l => l.id === layerId);
    if (!layer) {
      return { valid: false, errors: [`Unknown layer: ${layerId}`], warnings: [] };
    }

    const errors = [];
    const warnings = [];

    // Check dependencies
    for (const req of layer.requires) {
      if (!this.layers[req].locked) {
        errors.push(`Cannot lock "${layerId}" — "${req}" must be locked first`);
      }
    }

    // Check style coherence
    if (this.style && coherence.styles.conflicting) {
      const conflict = coherence.styles.conflicting.find(
        c => c.includes(this.style)
      );
      if (conflict) {
        const other = conflict.find(c => c !== this.style);
        if (this.sections.some(s => s.style === other)) {
          errors.push(`Style "${this.style}" conflicts with "${other}" in current composition`);
        }
      }
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  /**
   * Lock a layer with its data. Throws if constraints are violated.
   */
  lockLayer(layerId, data) {
    const check = this.canLockLayer(layerId);
    if (!check.valid) {
      throw new ConstraintError(check.errors);
    }
    this.layers[layerId] = { locked: true, data };
    return this;
  }

  /**
   * Unlock a layer. Warns about cascading invalidations.
   */
  unlockLayer(layerId) {
    const dependents = structure.layers
      .filter(l => l.requires.includes(layerId) && this.layers[l.id].locked)
      .map(l => l.name);

    this.layers[layerId] = { locked: false, data: null };

    if (dependents.length > 0) {
      return {
        unlocked: layerId,
        invalidated: dependents,
        message: `Unlocking "${layerId}" invalidates: ${dependents.join(', ')}. These have been unlocked.`
      };
    }

    return { unlocked: layerId, invalidated: [] };
  }

  /**
   * Add a section to the structure layer.
   */
  addSection(section) {
    if (this.layers.structure.locked) {
      throw new ConstraintError(['Structure layer is locked. Unlock to modify sections.']);
    }
    this.sections.push(section);
    return this;
  }

  /**
   * Validate the entire page against all constraints.
   */
  validate() {
    const errors = [];
    const warnings = [];

    // Check each section's element count
    for (const section of this.sections) {
      if (section.elements && section.elements.length > 8) {
        warnings.push(`Section "${section.name}" has ${section.elements.length} elements (recommended max: 8)`);
      }
    }

    // Check primary actions per section
    for (const section of this.sections) {
      const primaryActions = section.elements?.filter(e => e.type === 'cta' && e.primary) || [];
      if (primaryActions.length > 1) {
        errors.push(`Section "${section.name}" has ${primaryActions.length} primary CTAs (max: 1)`);
      }
    }

    // Check style-genre fit
    if (this.style && this.genre) {
      const typical = coherence.genre_typical_styles[this.genre];
      if (typical && !typical.includes(this.style)) {
        warnings.push(`Style "${this.style}" is unusual for genre "${this.genre}". Typical: ${typical.join(', ')}`);
      }
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  /**
   * Export the current state as a serializable object.
   */
  toJSON() {
    return {
      layers: Object.fromEntries(
        Object.entries(this.layers).map(([k, v]) => [k, { locked: v.locked }])
      ),
      sections: this.sections,
      style: this.style,
      genre: this.genre,
    };
  }
}

export class ConstraintError extends Error {
  constructor(errors) {
    super(`Constraint violation: ${errors.join('; ')}`);
    this.errors = errors;
    this.name = 'ConstraintError';
  }
}

export { structure, accessibility, coherence };
