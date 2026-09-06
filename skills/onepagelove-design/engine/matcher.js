/**
 * Matcher — maps user intent to taxonomy coordinates.
 * 
 * Decomposes a user's request into independent, verifiable primitives:
 * genre, audience, style, sections, layout, tone.
 * Each can be independently overridden by the user.
 */

import { readFileSync, readdirSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const KNOWLEDGE_DIR = join(__dirname, '..', 'knowledge');

/**
 * Available genres mapped from One Page Love taxonomy
 */
const GENRES = [
  'portfolio', 'landing-page', 'product', 'saas', 'app', 'service',
  'personal', 'event', 'startup', 'e-commerce', 'informational',
  'music-related', 'photography', 'game', 'sport', 'restaurant', 'finance'
];

/**
 * Available styles loaded from knowledge/styles/
 */
function loadStyles() {
  const stylesDir = join(KNOWLEDGE_DIR, 'styles');
  const files = readdirSync(stylesDir).filter(f => f.endsWith('.md') && f !== '_base.md');
  return files.map(f => f.replace('.md', ''));
}

const STYLES = loadStyles();

/**
 * Match user intent to taxonomy coordinates.
 * Returns a result with confidence scores for each primitive.
 */
export function matchIntent(description, context = {}) {
  const lower = description.toLowerCase();

  // Genre detection
  const genre = detectGenre(lower, context);

  // Audience inference
  const audience = inferAudience(lower, genre, context);

  // Style inference
  const style = inferStyle(lower, genre, audience, context);

  // Section recommendations
  const sections = recommendSections(genre, context);

  // Layout pattern
  const layout = inferLayout(genre, style, context);

  // Tone
  const tone = inferTone(lower, genre, audience, context);

  return {
    genre,
    audience,
    style,
    sections,
    layout,
    tone,
    confidence: calculateConfidence({ genre, audience, style, sections, layout, tone }),
    overridable: ['genre', 'audience', 'style', 'sections', 'layout', 'tone'],
  };
}

function detectGenre(text, context) {
  if (context.genre) return context.genre;

  const signals = {
    portfolio: ['portfolio', 'work', 'projects', 'showcase', 'designer', 'developer', 'creative'],
    saas: ['saas', 'software', 'tool', 'platform', 'dashboard', 'app', 'subscription', 'b2b'],
    'landing-page': ['landing', 'launch', 'product launch', 'signup', 'waitlist', 'beta'],
    'e-commerce': ['shop', 'store', 'sell', 'product', 'buy', 'ecommerce', 'e-commerce'],
    event: ['event', 'conference', 'summit', 'meetup', 'workshop', 'festival'],
    personal: ['personal', 'blog', 'resume', 'cv', 'about me', 'freelance'],
    startup: ['startup', 'founder', 'venture', 'seed', 'series'],
    restaurant: ['restaurant', 'cafe', 'food', 'menu', 'reservation'],
    photography: ['photo', 'photographer', 'gallery', 'wedding photo'],
  };

  let bestGenre = 'landing-page'; // default
  let bestScore = 0;

  for (const [genre, keywords] of Object.entries(signals)) {
    const score = keywords.filter(kw => text.includes(kw)).length;
    if (score > bestScore) {
      bestScore = score;
      bestGenre = genre;
    }
  }

  return bestGenre;
}

function inferAudience(text, genre, context) {
  if (context.audience) return context.audience;

  const signals = {
    enterprise: ['enterprise', 'b2b', 'fortune', 'corporation', 'team', 'companies'],
    consumer: ['consumer', 'people', 'everyone', 'public', 'users', 'customers'],
    developer: ['developer', 'engineer', 'code', 'api', 'technical', 'docs'],
    designer: ['designer', 'creative', 'artist', 'studio', 'agency'],
    professional: ['professional', 'freelancer', 'consultant', 'coach'],
    general: [],
  };

  let bestAudience = 'general';
  let bestScore = 0;

  for (const [audience, keywords] of Object.entries(signals)) {
    const score = keywords.filter(kw => text.includes(kw)).length;
    if (score > bestScore) {
      bestScore = score;
      bestAudience = audience;
    }
  }

  return bestAudience;
}

function inferStyle(text, genre, audience, context) {
  if (context.style) return context.style;

  const signals = {
    minimal: ['minimal', 'clean', 'simple', 'quiet', 'elegant', 'refined'],
    brutalist: ['brutal', 'raw', 'bold', 'edgy', 'aggressive', 'striking'],
    typographic: ['type', 'typographic', 'text-led', 'headline', 'editorial'],
    'flat-design': ['flat', 'modern', 'colorful', 'friendly'],
    illustrative: ['illustrated', 'illustration', 'hand-drawn', 'artistic'],
    'scroll-effects': ['scroll', 'animated', 'parallax', 'motion', 'interactive'],
    retro: ['retro', 'vintage', 'nostalgia', 'classic', '80s', '90s'],
    luxury: ['luxury', 'premium', 'high-end', 'exclusive', 'sophisticated'],
    fun: ['fun', 'playful', 'colorful', 'quirky', 'friendly'],
    '3d': ['3d', 'three-dimensional', 'immersive', 'depth'],
  };

  let bestStyle = 'minimal'; // safe default
  let bestScore = 0;

  for (const [style, keywords] of Object.entries(signals)) {
    const score = keywords.filter(kw => text.includes(kw)).length;
    if (score > bestScore) {
      bestScore = score;
      bestStyle = style;
    }
  }

  return bestStyle;
}

function recommendSections(genre, context) {
  if (context.sections) return context.sections;

  const defaults = {
    portfolio: ['hero', 'work-grid', 'about', 'testimonials', 'contact', 'footer'],
    saas: ['hero', 'features', 'social-proof', 'pricing', 'faq', 'cta', 'footer'],
    'landing-page': ['hero', 'features', 'testimonials', 'pricing', 'cta', 'footer'],
    'e-commerce': ['hero', 'product-grid', 'features', 'testimonials', 'faq', 'footer'],
    event: ['hero', 'speakers', 'schedule', 'venue', 'pricing', 'faq', 'footer'],
    personal: ['hero', 'about', 'work', 'writing', 'contact', 'footer'],
    startup: ['hero', 'problem', 'solution', 'team', 'metrics', 'cta', 'footer'],
    restaurant: ['hero', 'menu', 'about', 'gallery', 'reservation', 'footer'],
    photography: ['hero', 'gallery', 'about', 'services', 'contact', 'footer'],
  };

  return defaults[genre] || defaults['landing-page'];
}

function inferLayout(genre, style, context) {
  if (context.layout) return context.layout;

  if (style === 'brutalist') return 'hard-edge-chapters';
  if (style === 'typographic') return 'type-dominant';
  if (genre === 'portfolio') return 'editorial-asymmetric';
  if (genre === 'saas') return 'full-width-chapters';

  return 'full-width-chapters';
}

function inferTone(text, genre, audience, context) {
  if (context.tone) return context.tone;

  if (text.includes('fun') || text.includes('playful')) return 'playful';
  if (text.includes('serious') || text.includes('professional')) return 'authoritative';
  if (text.includes('friendly') || text.includes('warm')) return 'conversational';
  if (audience === 'developer') return 'technical';
  if (audience === 'enterprise') return 'authoritative';

  return 'neutral';
}

function calculateConfidence(match) {
  // Simple confidence: higher when more primitives were explicitly detected
  const primitives = [match.genre, match.audience, match.style, match.layout, match.tone];
  const detected = primitives.filter(p => p && p !== 'general' && p !== 'neutral' && p !== 'minimal' && p !== 'full-width-chapters').length;
  return Math.min(detected / primitives.length + 0.3, 1.0);
}

export { GENRES, STYLES };
