/**
 * Composer — assembles final HTML output from locked layers and patterns.
 * 
 * Takes a fully-locked page state and generates the production HTML file.
 * Reads pattern definitions from knowledge/patterns/ and applies style
 * constraints from knowledge/styles/.
 */

import { readFileSync, readdirSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const KNOWLEDGE_DIR = join(__dirname, '..', 'knowledge');

/**
 * Compose a complete HTML page from locked page state.
 * Returns the full HTML string.
 */
export function composePage(pageState) {
  const { sections, style, genre } = pageState;

  // Load style constraints
  const styleConstraints = loadStyle(style);

  // Build each section's HTML
  const sectionHTML = sections.map(section => composeSection(section, styleConstraints)).join('\n\n');

  // Assemble full page
  return buildHTMLDocument(sectionHTML, styleConstraints, pageState);
}

/**
 * Compose a single section based on its type and elements.
 */
function composeSection(section, style) {
  const { type, elements, data } = section;

  switch (type) {
    case 'hero':
      return composeHero(elements, style);
    case 'features':
      return composeFeatures(elements, style);
    case 'testimonials':
      return composeTestimonials(elements, style);
    case 'pricing':
      return composePricing(elements, style);
    case 'faq':
      return composeFAQ(elements, style);
    case 'cta':
      return composeCTA(elements, style);
    case 'footer':
      return composeFooter(elements, style);
    case 'nav':
      return composeNav(elements, style);
    case 'gallery':
      return composeGallery(elements, style);
    case 'team':
      return composeTeam(elements, style);
    case 'contact':
      return composeContact(elements, style);
    case 'social-proof':
      return composeSocialProof(elements, style);
    case 'newsletter':
      return composeNewsletter(elements, style);
    case 'how-it-works':
      return composeHowItWorks(elements, style);
    default:
      return composeGenericSection(section, style);
  }
}

function composeHero(elements, style) {
  const headline = elements?.find(e => e.type === 'headline')?.label || 'Your Headline Here';
  const subhead = elements?.find(e => e.type === 'subhead')?.label || '';
  const cta = elements?.find(e => e.type === 'cta');
  const secondaryCta = elements?.find(e => e.type === 'secondary-cta');

  return `    <!-- HERO -->
    <section class="hero container">
      <h1>${headline}</h1>
      ${subhead ? `<p>${subhead}</p>` : ''}
      <div class="hero-cta">
        ${cta ? `<a href="${cta.url || '#'}" class="btn btn-primary">${cta.label}</a>` : ''}
        ${secondaryCta ? `<a href="${secondaryCta.url || '#'}" class="btn btn-secondary">${secondaryCta.label}</a>` : ''}
      </div>
    </section>`;
}

function composeFeatures(elements, style) {
  const headline = elements?.find(e => e.type === 'headline')?.label || 'Features';
  const cards = elements?.filter(e => e.type === 'feature-card') || [];

  const cardsHTML = cards.map(card => `
        <div class="feature-card">
          ${card.icon ? `<div class="feature-icon">${card.icon}</div>` : ''}
          <h3>${card.title || 'Feature'}</h3>
          <p>${card.body || ''}</p>
        </div>`).join('');

  return `    <!-- FEATURES -->
    <section class="section container">
      <h2>${headline}</h2>
      <div class="features-grid">${cardsHTML}
      </div>
    </section>`;
}

function composeTestimonials(elements, style) {
  const headline = elements?.find(e => e.type === 'headline')?.label || 'What people say';
  const cards = elements?.filter(e => e.type === 'testimonial-card') || [];

  const cardsHTML = cards.map(card => `
        <div class="testimonial-card">
          <blockquote>"${card.quote || ''}"</blockquote>
          <div class="attribution">— ${card.author || ''}${card.role ? `, ${card.role}` : ''}</div>
        </div>`).join('');

  return `    <!-- TESTIMONIALS -->
    <section class="section container">
      <h2>${headline}</h2>
      <div class="testimonials-grid">${cardsHTML}
      </div>
    </section>`;
}

function composePricing(elements, style) {
  const headline = elements?.find(e => e.type === 'headline')?.label || 'Pricing';
  const tiers = elements?.filter(e => e.type === 'pricing-tier') || [];

  const tiersHTML = tiers.map(tier => `
        <div class="pricing-card${tier.featured ? ' featured' : ''}">
          <h3>${tier.name || 'Plan'}</h3>
          <div class="price">${tier.price || '$0'}</div>
          <ul class="pricing-features">
            ${(tier.features || []).map(f => `<li>${f}</li>`).join('\n            ')}
          </ul>
          <a href="${tier.url || '#'}" class="btn ${tier.featured ? 'btn-primary' : 'btn-secondary'}">${tier.cta || 'Choose'}</a>
        </div>`).join('');

  return `    <!-- PRICING -->
    <section class="section container">
      <h2>${headline}</h2>
      <div class="pricing-grid">${tiersHTML}
      </div>
    </section>`;
}

function composeFAQ(elements, style) {
  const headline = elements?.find(e => e.type === 'headline')?.label || 'FAQ';
  const items = elements?.filter(e => e.type === 'faq-item') || [];

  const itemsHTML = items.map(item => `
        <details class="faq-item">
          <summary>${item.question || 'Question?'}</summary>
          <p>${item.answer || ''}</p>
        </details>`).join('');

  return `    <!-- FAQ -->
    <section class="section container">
      <h2>${headline}</h2>
      <div class="faq-list">${itemsHTML}
      </div>
    </section>`;
}

function composeCTA(elements, style) {
  const headline = elements?.find(e => e.type === 'headline')?.label || 'Ready to get started?';
  const subhead = elements?.find(e => e.type === 'subhead')?.label || '';
  const button = elements?.find(e => e.type === 'cta');

  return `    <!-- CTA -->
    <section class="section">
      <div class="cta-section container">
        <h2>${headline}</h2>
        ${subhead ? `<p>${subhead}</p>` : ''}
        ${button ? `<a href="${button.url || '#'}" class="btn btn-primary">${button.label}</a>` : ''}
      </div>
    </section>`;
}

function composeFooter(elements, style) {
  const logo = elements?.find(e => e.type === 'logo')?.label || '';
  const links = elements?.filter(e => e.type === 'footer-link') || [];
  const copyright = elements?.find(e => e.type === 'copyright')?.label || `© ${new Date().getFullYear()}`;

  const linksHTML = links.map(l => `<a href="${l.url || '#'}">${l.label}</a>`).join('\n      ');

  return `    <!-- FOOTER -->
    <footer class="footer container">
      ${logo ? `<div class="footer-logo">${logo}</div>` : ''}
      <nav class="footer-links">
        ${linksHTML}
      </nav>
      <p class="footer-copyright">${copyright}</p>
    </footer>`;
}

function composeNav(elements, style) {
  const logo = elements?.find(e => e.type === 'logo')?.label || '';
  const links = elements?.find(e => e.type === 'nav-links')?.items || [];
  const cta = elements?.find(e => e.type === 'nav-cta');

  const linksHTML = links.map(l => `<li><a href="${l.url || '#'}">${l.label}</a></li>`).join('\n            ');

  return `    <!-- NAVIGATION -->
    <nav class="nav container">
      <div class="nav-logo">${logo}</div>
      <ul class="nav-links">
        ${linksHTML}
      </ul>
      ${cta ? `<a href="${cta.url || '#'}" class="btn btn-primary btn-sm">${cta.label}</a>` : ''}
    </nav>`;
}

function composeGallery(elements, style) {
  const headline = elements?.find(e => e.type === 'headline')?.label || 'Gallery';
  const items = elements?.filter(e => e.type === 'gallery-item') || [];

  const itemsHTML = items.map(item => `
        <div class="gallery-item">
          <img src="${item.image || ''}" alt="${item.alt || ''}" loading="lazy">
          ${item.caption ? `<p class="gallery-caption">${item.caption}</p>` : ''}
        </div>`).join('');

  return `    <!-- GALLERY -->
    <section class="section container">
      <h2>${headline}</h2>
      <div class="gallery-grid">${itemsHTML}
      </div>
    </section>`;
}

function composeTeam(elements, style) {
  const headline = elements?.find(e => e.type === 'headline')?.label || 'Team';
  const members = elements?.filter(e => e.type === 'team-member') || [];

  const membersHTML = members.map(m => `
        <div class="team-member">
          <div class="team-photo">${m.photo ? `<img src="${m.photo}" alt="${m.name}">` : ''}</div>
          <h3>${m.name || ''}</h3>
          <p>${m.role || ''}</p>
        </div>`).join('');

  return `    <!-- TEAM -->
    <section class="section container">
      <h2>${headline}</h2>
      <div class="team-grid">${membersHTML}
      </div>
    </section>`;
}

function composeContact(elements, style) {
  const headline = elements?.find(e => e.type === 'headline')?.label || 'Contact';
  const email = elements?.find(e => e.type === 'email')?.label || '';
  const form = elements?.find(e => e.type === 'contact-form');

  return `    <!-- CONTACT -->
    <section class="section container">
      <h2>${headline}</h2>
      <div class="contact-grid">
        <div class="contact-info">
          ${email ? `<p><a href="mailto:${email}">${email}</a></p>` : ''}
        </div>
        ${form ? `
        <form class="contact-form" action="#" method="POST">
          <input type="text" name="name" placeholder="Name" required>
          <input type="email" name="email" placeholder="Email" required>
          <textarea name="message" placeholder="Message" rows="5" required></textarea>
          <button type="submit" class="btn btn-primary">Send message</button>
        </form>` : ''}
      </div>
    </section>`;
}

function composeSocialProof(elements, style) {
  const stats = elements?.filter(e => e.type === 'stat') || [];
  const logos = elements?.find(e => e.type === 'logo-bar');

  const statsHTML = stats.map(s => `
        <div class="stat">
          <div class="stat-value">${s.value || ''}</div>
          <div class="stat-label">${s.label || ''}</div>
        </div>`).join('');

  return `    <!-- SOCIAL PROOF -->
    <section class="section container">
      <div class="social-proof">
        ${statsHTML}
        ${logos ? `<div class="logo-bar">${logos.items.map(l => `<img src="${l}" alt="" loading="lazy">`).join('')}</div>` : ''}
      </div>
    </section>`;
}

function composeNewsletter(elements, style) {
  const headline = elements?.find(e => e.type === 'headline')?.label || 'Stay updated';
  const subhead = elements?.find(e => e.type === 'subhead')?.label || 'Get the latest news and updates.';

  return `    <!-- NEWSLETTER -->
    <section class="section container">
      <div class="newsletter-card">
        <h2>${headline}</h2>
        <p>${subhead}</p>
        <form class="newsletter-form" action="#" method="POST">
          <input type="email" name="email" placeholder="your@email.com" required>
          <button type="submit" class="btn btn-primary">Subscribe</button>
        </form>
      </div>
    </section>`;
}

function composeHowItWorks(elements, style) {
  const headline = elements?.find(e => e.type === 'headline')?.label || 'How it works';
  const steps = elements?.filter(e => e.type === 'step') || [];

  const stepsHTML = steps.map((step, i) => `
        <div class="step">
          <div class="step-number">${i + 1}</div>
          <h3>${step.title || ''}</h3>
          <p>${step.body || ''}</p>
        </div>`).join('');

  return `    <!-- HOW IT WORKS -->
    <section class="section container">
      <h2>${headline}</h2>
      <div class="steps">${stepsHTML}
      </div>
    </section>`;
}

function composeGenericSection(section, style) {
  const headline = section.elements?.find(e => e.type === 'headline')?.label || section.name;
  const body = section.elements?.find(e => e.type === 'body')?.label || '';

  return `    <!-- ${section.name.toUpperCase()} -->
    <section class="section container">
      <h2>${headline}</h2>
      ${body ? `<p>${body}</p>` : ''}
    </section>`;
}

/**
 * Build the complete HTML document with all styles and structure.
 */
function buildHTMLDocument(sectionHTML, style, pageState) {
  const title = pageState.title || 'One Page Site';
  const description = pageState.description || '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
  <style>
${generateCSS(style)}
  </style>
</head>
<body>
  <div class="page">${sectionHTML}
  </div>
</body>
</html>`;
}

/**
 * Generate CSS based on style constraints.
 */
function generateCSS(style) {
  const baseCSS = `    :root {
      --canvas: ${style?.color?.canvas || '#ffffff'};
      --ink: ${style?.color?.ink || '#000000'};
      --ink-2: ${style?.color?.inkSecondary || 'rgb(0 0 0 / 64%)'};
      --ink-3: ${style?.color?.inkTertiary || 'rgb(0 0 0 / 44%)'};
      --line: ${style?.color?.border || 'rgb(0 0 0 / 10%)'};
      --fill: rgb(0 0 0 / 4%);
      --radius: 8px;
      --font-sans: 'Inter', system-ui, sans-serif;
    }

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: var(--font-sans);
      font-size: 16px;
      font-weight: 400;
      line-height: 1.55;
      color: var(--ink);
      background: var(--canvas);
      -webkit-font-smoothing: antialiased;
    }

    .container { max-width: 1200px; margin-inline: auto; padding-inline: 48px; }
    @media (max-width: 960px) { .container { padding-inline: 24px; } }

    h1, h2, h3 { font-weight: 600; letter-spacing: -0.02em; line-height: 1.1; }
    h1 { font-size: clamp(32px, 5vw, 56px); }
    h2 { font-size: clamp(24px, 3.5vw, 40px); }
    h3 { font-size: 20px; }

    .section { padding-block: 96px; }
    @media (max-width: 960px) { .section { padding-block: 64px; } }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 44px;
      padding-inline: 20px;
      font-size: 15px;
      font-weight: 500;
      border-radius: var(--radius);
      transition: background-color 160ms ease, transform 100ms ease;
    }
    .btn:active { transform: scale(0.97); }
    .btn-primary { background: var(--ink); color: var(--canvas); }
    .btn-secondary { background: transparent; color: var(--ink); border: 1px solid var(--line); }

    .nav { display: flex; align-items: center; justify-content: space-between; padding-block: 24px; }
    .nav-logo { font-weight: 600; font-size: 18px; }
    .nav-links { display: flex; gap: 24px; list-style: none; }
    .nav-links a { font-size: 14px; font-weight: 500; color: var(--ink-2); }

    .hero { text-align: center; padding-block: 120px 96px; }
    .hero p { margin-inline: auto; margin-block-start: 20px; font-size: 18px; color: var(--ink-2); }
    .hero-cta { display: flex; gap: 16px; justify-content: center; margin-block-start: 40px; }

    .features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 32px; margin-block-start: 48px; }
    .feature-card p { margin-block-start: 8px; color: var(--ink-2); }

    .pricing-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; margin-block-start: 48px; }
    .pricing-card { padding: 32px; border: 1px solid var(--line); border-radius: var(--radius); }
    .pricing-card.featured { border-color: var(--ink); }
    .pricing-card .price { font-size: 40px; font-weight: 600; margin-block: 16px; }

    .cta-section { text-align: center; padding-block: 80px; background: var(--fill); border-radius: var(--radius); }
    .cta-section .btn { margin-block-start: 32px; }

    .footer { padding-block: 48px; border-top: 1px solid var(--line); font-size: 13px; color: var(--ink-3); }
    .footer-links { display: flex; gap: 24px; margin-block: 16px; }
    .footer-copyright { margin-block-start: 16px; }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
    }`;

  return baseCSS;
}

/**
 * Load style constraints from knowledge/styles/.
 */
function loadStyle(styleName) {
  if (!styleName) return {};
  try {
    const stylePath = join(KNOWLEDGE_DIR, 'styles', `${styleName}.md`);
    const content = readFileSync(stylePath, 'utf-8');
    // Parse the YAML-like frontmatter (simplified)
    const constraints = {};
    const colorMatch = content.match(/constraints:([\s\S]*?)(?:description:|character:)/);
    if (colorMatch) {
      // Basic extraction — in production, use a proper YAML parser
      const colorSection = colorMatch[1];
      const canvasMatch = colorSection.match(/canvas:\s*["']([^"']+)["']/);
      if (canvasMatch) constraints.color = { canvas: canvasMatch[1] };
    }
    return constraints;
  } catch {
    return {};
  }
}
