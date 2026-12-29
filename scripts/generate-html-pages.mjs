import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('src/app/features');

function pascal(slug) {
  return slug
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

function write(slug, config) {
  const dir = path.join(root, slug);
  fs.mkdirSync(dir, { recursive: true });
  const name = pascal(slug);
  const importLines = config.importLines ?? [];
  const ngImports = ['StudioPage', ...(config.ngImports ?? [])];
  const coreExtras = config.core ?? '';
  const ts = `import { ChangeDetectionStrategy, Component${coreExtras} } from '@angular/core';
${importLines.join('\n')}${importLines.length ? '\n' : ''}import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-${slug}',
  imports: [${ngImports.join(', ')}],
  templateUrl: './${slug}.html',
  styleUrl: './${slug}.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ${name} {${config.classBody ? `\n${config.classBody}\n` : ''}}
`;
  fs.writeFileSync(path.join(dir, `${slug}.ts`), ts);
  fs.writeFileSync(path.join(dir, `${slug}.html`), `<app-studio-page>\n${config.html}\n</app-studio-page>\n`);
  fs.writeFileSync(path.join(dir, `${slug}.scss`), config.scss.endsWith('\n') ? config.scss : `${config.scss}\n`);
}

write('typography', {
  html: `  <div class="typography-preview">
    <h2 class="typography-preview__display">Display</h2>
    <h3>Heading three</h3>
    <p>Body copy sits at a comfortable measure. <strong>Strong</strong>, <em>emphasis</em>, and <small>small print</small> stay in the same family.</p>
  </div>`,
  scss: `.typography-preview {
  display: flex;
  max-width: 40rem;
  flex-direction: column;
  gap: 12px;
  color: var(--mat-sys-on-surface);

  &__display {
    font-size: 2rem;
    font-weight: 700;
    line-height: 1.2;
  }
}`,
});

write('quotes', {
  html: `  <blockquote class="quotes-preview">
    <p class="quotes-preview__text">Motion is a decision, not decoration.</p>
    <cite class="quotes-preview__cite">Motion Kit</cite>
  </blockquote>`,
  scss: `.quotes-preview {
  max-width: 36rem;
  padding: 20px 24px;
  border-inline-start: 4px solid var(--mat-sys-primary);
  border-radius: 0 16px 16px 0;
  background-color: var(--mat-sys-surface-container-low);

  &__text {
    color: var(--mat-sys-on-surface);
    font-size: 1.25rem;
    line-height: 1.5;
  }

  &__cite {
    display: block;
    margin-block-start: 12px;
    color: var(--mat-sys-on-surface-variant);
    font-style: normal;
  }
}`,
});

write('code', {
  html: `  <div class="code-preview">
    <p>Use <code class="code-preview__inline">transform</code> over layout properties.</p>
    <pre class="code-preview__block"><code>@keyframes rise {
  from { transform: translateY(8px); opacity: 0; }
}</code></pre>
  </div>`,
  scss: `.code-preview {
  display: flex;
  flex-direction: column;
  gap: 12px;
  color: var(--mat-sys-on-surface);

  &__inline {
    padding: 0 6px;
    border-radius: 6px;
    background-color: var(--mat-sys-surface-container-high);
    font-family: ui-monospace, monospace;
  }

  &__block {
    padding: 16px;
    overflow-x: auto;
    border-radius: 12px;
    background-color: var(--mat-sys-surface-container);
    font-family: ui-monospace, monospace;
    font-size: 0.875rem;
    line-height: 1.5;
  }
}`,
});

write('semantic', {
  html: `  <p class="semantic-preview">
    Shipped <time datetime="2026-12-29">29 Dec 2026</time>.
    <abbr title="User interface">UI</abbr> copy can
    <mark>highlight</mark>,
    <del>strike old</del>
    <ins>insert new</ins>,
    and use H<sub>2</sub>O or 2<sup>nd</sup>.
  </p>`,
  scss: `.semantic-preview {
  max-width: 40rem;
  color: var(--mat-sys-on-surface);
  line-height: 1.7;

  mark {
    padding: 0 4px;
    border-radius: 4px;
    background-color: var(--mat-sys-tertiary-container);
    color: var(--mat-sys-on-tertiary-container);
  }
}`,
});

write('keyboard', {
  html: `  <p class="keyboard-preview">Press <kbd class="keyboard-preview__key">Ctrl</kbd> + <kbd class="keyboard-preview__key">K</kbd> to search.</p>`,
  scss: `.keyboard-preview {
  color: var(--mat-sys-on-surface);

  &__key {
    display: inline-grid;
    min-width: 1.75rem;
    padding: 2px 8px;
    place-items: center;
    border: 1px solid var(--mat-sys-outline-variant);
    border-radius: 6px;
    background-color: var(--mat-sys-surface-container);
    box-shadow: 0 1px 0 var(--mat-sys-outline-variant);
    font-family: ui-monospace, monospace;
    font-size: 0.8125rem;
  }
}`,
});

write('native-lists', {
  html: `  <div class="native-lists-preview">
    <ul class="native-lists-preview__bullets">
      <li>Fade</li>
      <li>Slide</li>
      <li>Scale</li>
    </ul>
    <ol class="native-lists-preview__numbers">
      <li>Intent</li>
      <li>Shape</li>
      <li>Ship</li>
    </ol>
    <dl class="native-lists-preview__terms">
      <dt>Duration</dt>
      <dd>How long the change takes.</dd>
      <dt>Easing</dt>
      <dd>How the change accelerates.</dd>
    </dl>
  </div>`,
  scss: `.native-lists-preview {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 24px;
  color: var(--mat-sys-on-surface);

  &__bullets,
  &__numbers {
    padding-inline-start: 1.25rem;
  }

  &__bullets { list-style: disc; }
  &__numbers { list-style: decimal; }

  dt { font-weight: 500; }
  dd {
    margin-inline-start: 0;
    color: var(--mat-sys-on-surface-variant);
  }
}`,
});

write('details', {
  html: `  <div class="details-preview">
    <details class="details-preview__item" open>
      <summary>Enter</summary>
      <p>Short fade with a 4px rise.</p>
    </details>
    <details class="details-preview__item">
      <summary>Exit</summary>
      <p>Quieter and faster than enter.</p>
    </details>
  </div>`,
  scss: `.details-preview {
  display: flex;
  max-width: 420px;
  flex-direction: column;
  gap: 8px;

  &__item {
    padding: 12px 16px;
    border: 1px solid var(--mat-sys-outline-variant);
    border-radius: 12px;
    background-color: var(--mat-sys-surface-container-low);
    color: var(--mat-sys-on-surface);
  }

  summary {
    cursor: pointer;
    font-weight: 500;
  }
}`,
});

write('meter', {
  html: `  <label class="meter-preview">
    <span>Energy 70%</span>
    <meter min="0" max="100" value="70"></meter>
  </label>`,
  scss: `.meter-preview {
  display: flex;
  max-width: 320px;
  flex-direction: column;
  gap: 8px;
  color: var(--mat-sys-on-surface);

  meter {
    width: 100%;
    height: 12px;
  }
}`,
});

write('breadcrumbs', {
  importLines: [`import { RouterLink } from '@angular/router';`],
  ngImports: ['RouterLink'],
  html: `  <nav class="breadcrumbs-preview" aria-label="Breadcrumb">
    <a routerLink="/overview">Overview</a>
    <span aria-hidden="true">/</span>
    <a routerLink="/cards">Surfaces</a>
    <span aria-hidden="true">/</span>
    <span aria-current="page">Breadcrumbs</span>
  </nav>`,
  scss: `.breadcrumbs-preview {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  color: var(--mat-sys-on-surface-variant);
  font-size: 0.875rem;

  a { color: var(--mat-sys-primary); }

  [aria-current='page'] {
    color: var(--mat-sys-on-surface);
    font-weight: 500;
  }
}`,
});

write('images', {
  html: `  <div class="images-preview">
    <img class="images-preview__frame" alt="Soft gradient stand-in for a photograph" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='480' height='280'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' x2='1'%3E%3Cstop stop-color='%237aa2ff'/%3E%3Cstop offset='1' stop-color='%23b39dff'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='100%25' height='100%25' fill='url(%23g)'/%3E%3C/svg%3E" />
  </div>`,
  scss: `.images-preview {
  &__frame {
    width: min(100%, 480px);
    height: auto;
    border-radius: 16px;
  }
}`,
});

write('figure', {
  html: `  <figure class="figure-preview">
    <div class="figure-preview__media" aria-hidden="true"></div>
    <figcaption class="figure-preview__caption">A still from the enter sequence.</figcaption>
  </figure>`,
  scss: `.figure-preview {
  max-width: 360px;

  &__media {
    height: 180px;
    border-radius: 16px;
    background: linear-gradient(135deg, var(--mat-sys-primary), var(--mat-sys-tertiary));
  }

  &__caption {
    margin-block-start: 8px;
    color: var(--mat-sys-on-surface-variant);
    font-size: 0.875rem;
  }
}`,
});

write('video', {
  html: `  <div class="video-preview">
    <video class="video-preview__player" controls playsinline></video>
    <p class="video-preview__note">Attach a source when you have a clip. Controls stay native.</p>
  </div>`,
  scss: `.video-preview {
  display: flex;
  max-width: 520px;
  flex-direction: column;
  gap: 8px;

  &__player {
    width: 100%;
    min-height: 200px;
    border-radius: 16px;
    background-color: var(--mat-sys-surface-container);
  }

  &__note {
    color: var(--mat-sys-on-surface-variant);
    font-size: 0.875rem;
  }
}`,
});

write('audio', {
  html: `  <div class="audio-preview">
    <audio class="audio-preview__player" controls></audio>
    <p class="audio-preview__note">Native transport for voice or music.</p>
  </div>`,
  scss: `.audio-preview {
  display: flex;
  max-width: 420px;
  flex-direction: column;
  gap: 8px;

  &__player { width: 100%; }
  &__note {
    color: var(--mat-sys-on-surface-variant);
    font-size: 0.875rem;
  }
}`,
});

write('avatar', {
  html: `  <div class="avatar-preview">
    <span class="avatar-preview__face avatar-preview__face--image" aria-hidden="true">MK</span>
    <span class="avatar-preview__face" aria-hidden="true">ZA</span>
    <div class="avatar-preview__stack" aria-label="Three people">
      <span class="avatar-preview__face">A</span>
      <span class="avatar-preview__face">B</span>
      <span class="avatar-preview__face">C</span>
    </div>
  </div>`,
  scss: `.avatar-preview {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;

  &__face {
    display: grid;
    width: 44px;
    height: 44px;
    place-items: center;
    border-radius: 50%;
    background-color: var(--mat-sys-primary-container);
    color: var(--mat-sys-on-primary-container);
    font-size: 0.875rem;
    font-weight: 500;
  }

  &__face--image {
    background: linear-gradient(135deg, var(--mat-sys-primary), var(--mat-sys-tertiary));
    color: var(--mat-sys-on-primary);
  }

  &__stack {
    display: flex;
  }

  &__stack &__face {
    margin-inline-start: -8px;
    border: 2px solid var(--mat-sys-surface-container-lowest);
  }
}`,
});

write('svg', {
  html: `  <svg class="svg-preview" viewBox="0 0 120 80" role="img" aria-label="Rising motion curve">
    <path d="M8 64 C 40 64, 40 16, 112 16" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"></path>
    <circle cx="112" cy="16" r="6" fill="currentColor"></circle>
  </svg>`,
  scss: `.svg-preview {
  width: 180px;
  height: 120px;
  color: var(--mat-sys-primary);
}`,
});

write('iframe', {
  html: `  <iframe class="iframe-preview" title="Nested frame placeholder" src="about:blank"></iframe>`,
  scss: `.iframe-preview {
  width: min(100%, 520px);
  height: 220px;
  border: 1px solid var(--mat-sys-outline-variant);
  border-radius: 16px;
  background-color: var(--mat-sys-surface-container);
}`,
});

write('hero', {
  html: `  <section class="hero-preview">
    <p class="hero-preview__eyebrow">Motion lab</p>
    <h2 class="hero-preview__title">Make the interface feel alive.</h2>
    <p class="hero-preview__copy">A playground for how controls, overlays, and media can move.</p>
    <a class="hero-preview__action" routerLink="/buttons">Start with buttons</a>
  </section>`,
  importLines: [`import { RouterLink } from '@angular/router';`],
  ngImports: ['RouterLink'],
  scss: `.hero-preview {
  display: flex;
  max-width: 40rem;
  flex-direction: column;
  gap: 12px;
  padding: 8px 0 16px;
  color: var(--mat-sys-on-surface);

  &__eyebrow {
    color: var(--mat-sys-primary);
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  &__title {
    font-size: 2rem;
    font-weight: 700;
    line-height: 1.15;
  }

  &__copy { color: var(--mat-sys-on-surface-variant); }

  &__action {
    display: inline-flex;
    width: fit-content;
    margin-block-start: 8px;
    padding: 10px 18px;
    border-radius: 999px;
    background-color: var(--mat-sys-primary);
    color: var(--mat-sys-on-primary);
    font-weight: 500;
  }
}`,
});

write('footer', {
  html: `  <footer class="footer-preview">
    <div class="footer-preview__links">
      <a routerLink="/overview">Overview</a>
      <a routerLink="/buttons">Buttons</a>
      <a routerLink="/forms">Forms</a>
    </div>
    <p class="footer-preview__legal">Motion Kit · playground, not a product.</p>
  </footer>`,
  importLines: [`import { RouterLink } from '@angular/router';`],
  ngImports: ['RouterLink'],
  scss: `.footer-preview {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-block: 8px;
  border-block-start: 1px solid var(--mat-sys-outline-variant);

  &__links {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
  }

  a { color: var(--mat-sys-primary); }

  &__legal {
    color: var(--mat-sys-on-surface-variant);
    font-size: 0.8125rem;
  }
}`,
});

write('stats', {
  html: `  <div class="stats-preview">
    <article class="stats-preview__tile"><p class="stats-preview__value">240ms</p><p class="stats-preview__label">Median duration</p></article>
    <article class="stats-preview__tile"><p class="stats-preview__value">12</p><p class="stats-preview__label">Playgrounds</p></article>
    <article class="stats-preview__tile"><p class="stats-preview__value">+18%</p><p class="stats-preview__label">Perceived speed</p></article>
  </div>`,
  scss: `.stats-preview {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;

  &__tile {
    padding: 16px;
    border: 1px solid var(--mat-sys-outline-variant);
    border-radius: 16px;
    background-color: var(--mat-sys-surface-container-low);
  }

  &__value {
    color: var(--mat-sys-on-surface);
    font-size: 1.5rem;
    font-weight: 700;
  }

  &__label {
    color: var(--mat-sys-on-surface-variant);
    font-size: 0.8125rem;
  }
}`,
});

write('pricing', {
  html: `  <div class="pricing-preview">
    <article class="pricing-preview__plan">
      <h3>Quiet</h3>
      <p class="pricing-preview__price">80–160ms</p>
      <p>Micro-feedback only.</p>
    </article>
    <article class="pricing-preview__plan pricing-preview__plan--featured">
      <h3>Balanced</h3>
      <p class="pricing-preview__price">180–280ms</p>
      <p>Shared-axis between views.</p>
    </article>
  </div>`,
  scss: `.pricing-preview {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;

  &__plan {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 20px;
    border: 1px solid var(--mat-sys-outline-variant);
    border-radius: 16px;
    color: var(--mat-sys-on-surface);
  }

  &__plan--featured {
    border-color: var(--mat-sys-primary);
    background-color: var(--mat-sys-primary-container);
    color: var(--mat-sys-on-primary-container);
  }

  &__price {
    font-size: 1.5rem;
    font-weight: 700;
  }
}`,
});

write('testimonial', {
  html: `  <figure class="testimonial-preview">
    <blockquote>“The button felt like it heard me.”</blockquote>
    <figcaption>
      <strong>Lina</strong>
      <span>Product designer</span>
    </figcaption>
  </figure>`,
  scss: `.testimonial-preview {
  max-width: 28rem;
  padding: 20px;
  border-radius: 16px;
  background-color: var(--mat-sys-surface-container-low);
  color: var(--mat-sys-on-surface);

  blockquote {
    font-size: 1.15rem;
    line-height: 1.5;
  }

  figcaption {
    display: flex;
    flex-direction: column;
    margin-block-start: 16px;
    color: var(--mat-sys-on-surface-variant);
    font-size: 0.875rem;
  }
}`,
});

write('timeline', {
  html: `  <ol class="timeline-preview">
    <li><span>Intent</span><p>Name the change.</p></li>
    <li><span>Shape</span><p>Duration, easing, distance.</p></li>
    <li><span>Ship</span><p>Reduced motion, then release.</p></li>
  </ol>`,
  scss: `.timeline-preview {
  max-width: 360px;
  padding-inline-start: 20px;
  border-inline-start: 2px solid var(--mat-sys-outline-variant);
  color: var(--mat-sys-on-surface);

  li {
    position: relative;
    padding-block: 0 20px;
    padding-inline-start: 16px;
  }

  li::before {
    position: absolute;
    inset-block-start: 6px;
    inset-inline-start: -26px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: var(--mat-sys-primary);
    content: '';
  }

  span { font-weight: 500; }
  p {
    color: var(--mat-sys-on-surface-variant);
    font-size: 0.875rem;
  }
}`,
});

write('alerts', {
  html: `  <div class="alerts-preview">
    <p class="alerts-preview__item alerts-preview__item--info" role="status">Info — motion is ready to preview.</p>
    <p class="alerts-preview__item alerts-preview__item--success" role="status">Success — the easing was saved.</p>
    <p class="alerts-preview__item alerts-preview__item--warn" role="alert">Warning — this duration may feel sluggish.</p>
    <p class="alerts-preview__item alerts-preview__item--danger" role="alert">Error — the sequence failed to play.</p>
  </div>`,
  scss: `.alerts-preview {
  display: flex;
  max-width: 520px;
  flex-direction: column;
  gap: 8px;

  &__item {
    padding: 12px 16px;
    border-radius: 12px;
    font-size: 0.9375rem;
  }

  &__item--info {
    background-color: var(--mat-sys-surface-container-high);
    color: var(--mat-sys-on-surface);
  }

  &__item--success {
    background-color: var(--mat-sys-primary-container);
    color: var(--mat-sys-on-primary-container);
  }

  &__item--warn {
    background-color: var(--mat-sys-tertiary-container);
    color: var(--mat-sys-on-tertiary-container);
  }

  &__item--danger {
    background-color: var(--mat-sys-error-container);
    color: var(--mat-sys-on-error-container);
  }
}`,
});

write('banner', {
  html: `  <div class="banner-preview" role="region" aria-label="Site notice">
    <p>New playgrounds landed. Reduced motion is still respected.</p>
    <button class="banner-preview__action" type="button">Got it</button>
  </div>`,
  scss: `.banner-preview {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-radius: 12px;
  background-color: var(--mat-sys-secondary-container);
  color: var(--mat-sys-on-secondary-container);

  &__action {
    padding: 6px 12px;
    border-radius: 999px;
    background-color: var(--mat-sys-on-secondary-container);
    color: var(--mat-sys-secondary-container);
    font-weight: 500;
  }
}`,
});

write('skeleton', {
  html: `  <div class="skeleton-preview" aria-hidden="true">
    <span class="skeleton-preview__line skeleton-preview__line--title"></span>
    <span class="skeleton-preview__line"></span>
    <span class="skeleton-preview__line skeleton-preview__line--short"></span>
  </div>`,
  scss: `.skeleton-preview {
  display: flex;
  max-width: 360px;
  flex-direction: column;
  gap: 10px;

  &__line {
    display: block;
    height: 12px;
    border-radius: 999px;
    background: linear-gradient(90deg, var(--mat-sys-surface-container), var(--mat-sys-surface-container-highest), var(--mat-sys-surface-container));
    background-size: 200% 100%;
    animation: skeleton-shimmer 1.4s ease infinite;
  }

  &__line--title { width: 40%; height: 18px; }
  &__line--short { width: 70%; }
}

@media (prefers-reduced-motion: reduce) {
  .skeleton-preview__line { animation: none; }
}

@keyframes skeleton-shimmer {
  from { background-position: 100% 0; }
  to { background-position: -100% 0; }
}`,
});

write('empty-state', {
  html: `  <div class="empty-state-preview">
    <p class="empty-state-preview__title">Nothing on the timeline</p>
    <p class="empty-state-preview__copy">When a sequence exists, it will land here.</p>
    <a class="empty-state-preview__action" routerLink="/buttons">Create a button motion</a>
  </div>`,
  importLines: [`import { RouterLink } from '@angular/router';`],
  ngImports: ['RouterLink'],
  scss: `.empty-state-preview {
  display: flex;
  max-width: 28rem;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
  padding: 24px 8px;
  color: var(--mat-sys-on-surface);

  &__title { font-size: 1.15rem; font-weight: 500; }
  &__copy { color: var(--mat-sys-on-surface-variant); }
  &__action {
    margin-block-start: 8px;
    color: var(--mat-sys-primary);
    font-weight: 500;
  }
}`,
});

write('search', {
  html: `  <label class="search-preview">
    <span class="search-preview__label">Search</span>
    <input class="search-preview__field" type="search" placeholder="Buttons, dialogs, timeline…" />
  </label>`,
  scss: `.search-preview {
  display: flex;
  max-width: 360px;
  flex-direction: column;
  gap: 8px;

  &__label {
    color: var(--mat-sys-on-surface-variant);
    font-size: 0.875rem;
  }

  &__field {
    padding: 12px 14px;
    border: 1px solid var(--mat-sys-outline);
    border-radius: 12px;
    background-color: var(--mat-sys-surface);
    color: var(--mat-sys-on-surface);
  }
}`,
});

write('file-upload', {
  html: `  <label class="file-upload-preview">
    <span class="file-upload-preview__button">Choose file</span>
    <input class="file-upload-preview__input" type="file" />
  </label>`,
  scss: `.file-upload-preview {
  position: relative;
  display: inline-flex;

  &__input {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: pointer;
  }

  &__button {
    padding: 10px 16px;
    border-radius: 999px;
    background-color: var(--mat-sys-primary);
    color: var(--mat-sys-on-primary);
    font-weight: 500;
  }
}`,
});

write('color-picker', {
  core: ', signal',
  classBody: `  readonly color = signal('#4c6fff');`,
  html: `  <label class="color-picker-preview">
    <span>Accent</span>
    <input type="color" [value]="color()" (input)="color.set($any($event.target).value)" />
    <span class="color-picker-preview__swatch" [style.background-color]="color()">{{ color() }}</span>
  </label>`,
  scss: `.color-picker-preview {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  color: var(--mat-sys-on-surface);

  &__swatch {
    padding: 6px 10px;
    border-radius: 8px;
    color: var(--mat-sys-on-primary);
    font-family: ui-monospace, monospace;
    font-size: 0.8125rem;
  }
}`,
});

write('bottom-nav', {
  html: `  <nav class="bottom-nav-preview" aria-label="Primary">
    <a class="bottom-nav-preview__item bottom-nav-preview__item--active" routerLink="/overview">Home</a>
    <a class="bottom-nav-preview__item" routerLink="/buttons">Studio</a>
    <a class="bottom-nav-preview__item" routerLink="/forms">Library</a>
  </nav>`,
  importLines: [`import { RouterLink } from '@angular/router';`],
  ngImports: ['RouterLink'],
  scss: `.bottom-nav-preview {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  max-width: 420px;
  border: 1px solid var(--mat-sys-outline-variant);
  border-radius: 16px;
  overflow: hidden;
  background-color: var(--mat-sys-surface-container);

  &__item {
    padding: 12px 8px;
    color: var(--mat-sys-on-surface-variant);
    font-size: 0.8125rem;
    font-weight: 500;
    text-align: center;
  }

  &__item--active {
    background-color: var(--mat-sys-secondary-container);
    color: var(--mat-sys-on-secondary-container);
  }
}`,
});

write('chat', {
  html: `  <div class="chat-preview">
    <p class="chat-preview__bubble chat-preview__bubble--in">Can this button feel faster?</p>
    <p class="chat-preview__bubble chat-preview__bubble--out">Drop the press to 120ms.</p>
  </div>`,
  scss: `.chat-preview {
  display: flex;
  max-width: 420px;
  flex-direction: column;
  gap: 8px;

  &__bubble {
    max-width: 80%;
    padding: 10px 14px;
    border-radius: 16px;
    line-height: 1.4;
  }

  &__bubble--in {
    align-self: flex-start;
    background-color: var(--mat-sys-surface-container-high);
    color: var(--mat-sys-on-surface);
  }

  &__bubble--out {
    align-self: flex-end;
    background-color: var(--mat-sys-primary);
    color: var(--mat-sys-on-primary);
  }
}`,
});

write('comments', {
  html: `  <ul class="comments-preview">
    <li>
      <strong>Nour</strong>
      <p>The enter is too long for a chip.</p>
    </li>
    <li>
      <strong>Sami</strong>
      <p>Agreed — try 160ms.</p>
    </li>
  </ul>`,
  scss: `.comments-preview {
  display: flex;
  max-width: 420px;
  flex-direction: column;
  gap: 12px;
  color: var(--mat-sys-on-surface);

  li {
    padding-block-end: 12px;
    border-block-end: 1px solid var(--mat-sys-outline-variant);
  }

  p {
    color: var(--mat-sys-on-surface-variant);
  }
}`,
});

write('masonry', {
  html: `  <div class="masonry-preview">
    <article class="masonry-preview__card masonry-preview__card--tall">Tall tile</article>
    <article class="masonry-preview__card">Short</article>
    <article class="masonry-preview__card masonry-preview__card--mid">Medium story</article>
    <article class="masonry-preview__card">Chip</article>
  </div>`,
  scss: `.masonry-preview {
  columns: 2;
  gap: 12px;

  &__card {
    display: flex;
    margin-block-end: 12px;
    padding: 16px;
    break-inside: avoid;
    border-radius: 16px;
    background-color: var(--mat-sys-surface-container-high);
    color: var(--mat-sys-on-surface);
  }

  &__card--tall { min-height: 140px; }
  &__card--mid { min-height: 96px; }
}`,
});

write('kanban', {
  html: `  <div class="kanban-preview">
    <section>
      <h3>Ready</h3>
      <article>Button press</article>
    </section>
    <section>
      <h3>Motion</h3>
      <article>Dialog enter</article>
      <article>Tab shared-axis</article>
    </section>
    <section>
      <h3>Done</h3>
      <article>Link underline</article>
    </section>
  </div>`,
  scss: `.kanban-preview {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;

  section {
    display: flex;
    min-height: 180px;
    flex-direction: column;
    gap: 8px;
    padding: 12px;
    border-radius: 16px;
    background-color: var(--mat-sys-surface-container);
  }

  h3 {
    color: var(--mat-sys-on-surface-variant);
    font-size: 0.8125rem;
    font-weight: 500;
    text-transform: uppercase;
  }

  article {
    padding: 10px 12px;
    border-radius: 10px;
    background-color: var(--mat-sys-surface-container-lowest);
    color: var(--mat-sys-on-surface);
  }
}`,
});

console.log(`Wrote static HTML pages into ${root}`);
