/**
 * Renderer — generates wireframe previews and structural maps from page state.
 * 
 * Produces text-based wireframe representations that can be shown in the terminal
 * or rendered to HTML for visual previews. The renderer never generates final
 * production code — only previews and structural representations.
 */

/**
 * Generate a wireframe preview of the current page state.
 * Returns an ASCII/Unicode wireframe representation.
 */
export function renderWireframe(pageState) {
  const sections = pageState.sections || [];
  const lockedLayers = Object.entries(pageState.layers || {})
    .filter(([_, v]) => v.locked)
    .map(([k]) => k);

  let output = '';
  output += '┌─────────────────────────────────────────────────┐\n';

  for (const section of sections) {
    const sectionLabel = section.name.padEnd(20);
    const elements = section.elements || [];

    output += `│ ${sectionLabel}${' '.repeat(28)}│\n`;

    if (elements.length > 0 && lockedLayers.includes('structure')) {
      for (const el of elements.slice(0, 4)) {
        const elLabel = `  ├─ ${el.type}: ${el.label || '(empty)'}`;
        output += `│ ${elLabel.slice(0, 47).padEnd(49)}│\n`;
      }
      if (elements.length > 4) {
        output += `│   └─ ...${elements.length - 4} more${' '.repeat(30)}│\n`;
      }
    } else {
      output += `│   [elements pending]${' '.repeat(29)}│\n`;
    }

    output += '├─────────────────────────────────────────────────┤\n';
  }

  output += '└─────────────────────────────────────────────────┘\n';

  return output;
}

/**
 * Generate the structural map as a navigable tree.
 */
export function renderStructuralMap(pageState) {
  const sections = pageState.sections || [];
  const style = pageState.style || '(none)';
  const genre = pageState.genre || '(none)';

  let output = '';
  output += `📄 Page: ${genre} — ${style}\n`;

  for (let i = 0; i < sections.length; i++) {
    const section = sections[i];
    const isLast = i === sections.length - 1;
    const prefix = isLast ? '└── ' : '├── ';
    const childPrefix = isLast ? '    ' : '│   ';

    const icon = getSectionIcon(section.type);
    output += `${prefix}${icon} ${section.name}\n`;

    if (section.elements) {
      for (let j = 0; j < section.elements.length; j++) {
        const el = section.elements[j];
        const elIsLast = j === section.elements.length - 1;
        const elPrefix = elIsLast ? '└── ' : '├── ';
        output += `${childPrefix}${elPrefix}${el.type}: ${el.label || '(empty)'}\n`;
      }
    }
  }

  return output;
}

/**
 * Generate a layer status display.
 */
export function renderLayerStatus(pageState) {
  const layers = ['structure', 'layout', 'typography', 'color', 'decoration', 'polish'];
  const layerNames = ['Structure', 'Layout', 'Typography', 'Color', 'Decoration', 'Polish'];

  let output = 'LAYERS:\n';

  for (let i = 0; i < layers.length; i++) {
    const layer = layers[i];
    const name = layerNames[i];
    const state = pageState.layers?.[layer];

    if (state?.locked) {
      output += `  🔒 ${name}\n`;
    } else {
      const reqs = getLayerRequirements(layer);
      const reqMet = reqs.every(r => pageState.layers?.[r]?.locked);
      if (reqMet) {
        output += `  ○ ${name} (ready)\n`;
      } else {
        output += `  ○ ${name} (requires: ${reqs.join(', ')})\n`;
      }
    }
  }

  return output;
}

function getSectionIcon(type) {
  const icons = {
    nav: '🧭',
    hero: '🏔️',
    features: '✨',
    testimonials: '💬',
    pricing: '💰',
    faq: '❓',
    cta: '📣',
    footer: '🦶',
    gallery: '🖼️',
    team: '👥',
    'how-it-works': '⚙️',
    newsletter: '📬',
    'social-proof': '📊',
    contact: '📞',
    schedule: '📅',
    speakers: '🎤',
    changelog: '📝',
  };
  return icons[type] || '📦';
}

function getLayerRequirements(layer) {
  const reqs = {
    structure: [],
    layout: ['structure'],
    typography: ['layout'],
    color: ['typography'],
    decoration: ['color'],
    polish: ['decoration'],
  };
  return reqs[layer] || [];
}

/**
 * Render a full preview combining all views.
 */
export function renderFullPreview(pageState) {
  const parts = [
    renderLayerStatus(pageState),
    '',
    renderStructuralMap(pageState),
    '',
    'PREVIEW:',
    renderWireframe(pageState),
  ];

  if (pageState.style) {
    parts.push('');
    parts.push(`Style: ${pageState.style}`);
  }
  if (pageState.genre) {
    parts.push(`Genre: ${pageState.genre}`);
  }

  return parts.join('\n');
}
