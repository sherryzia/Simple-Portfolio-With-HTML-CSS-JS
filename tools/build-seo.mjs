// Run after editing js/project.js or the pages below:  node tools/build-seo.mjs
// Writes the project cards and structured data into index.html, the detail pages, and sitemap.xml.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (f) => readFileSync(fileURLToPath(new URL(f, root)), 'utf8');
const write = (f, s) => writeFileSync(fileURLToPath(new URL(f, root)), s);
const SITE = 'https://www.shaheerzia.dev';
const UPDATED = '2026-12-31'; // Change when page content really changes.

const person = {
  '@type': 'Person',
  '@id': `${SITE}/#person`,
  name: 'Shaheer Zia Qazi',
  givenName: 'Shaheer',
  familyName: 'Qazi',
  alternateName: ['Shaheer Zia', 'sherryzia'],
  url: `${SITE}/`,
  image: `${SITE}/image/shaheer-headshot.jpg`,
  jobTitle: 'Full Stack Mobile & Web AI Engineer',
  description: 'AI engineer and full stack mobile and web developer building AI voice agents, Flutter apps and web platforms.',
  worksFor: { '@type': 'Organization', name: 'Blackstone Data AI', url: 'https://www.blackstonedata.ai/' },
  address: { '@type': 'PostalAddress', addressLocality: 'Rawalpindi', addressCountry: 'PK' },
  knowsAbout: ['Artificial intelligence', 'AI voice agents', 'LLM integration', 'CRM automation', 'Flutter', 'Android development', 'iOS development', 'React', 'Next.js', 'Node.js', 'Python'],
  sameAs: ['https://www.linkedin.com/in/shaheerziaqazi/', 'https://github.com/sherryzia', 'https://instagram.com/shaheerzia22', 'https://www.facebook.com/sherryzia22'],
};
const ld = (graph) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;

const pages = [
  {
    slug: 'ai-engineer',
    crumb: 'AI Engineer',
    title: 'AI Engineer in Pakistan: Voice Agents & LLM Apps | Shaheer Zia',
    description: 'Shaheer Zia Qazi is an AI engineer in Pakistan who builds voice agents, chatbots and CRM automation with OpenAI, Anthropic, ElevenLabs and Retell AI.',
    h1: 'AI engineer for voice agents, chatbots and automation',
    service: 'AI engineering',
    body: `
<p class="detail__lead">I'm Shaheer Zia Qazi, an AI engineer based in Rawalpindi, Pakistan, working remotely. I connect language models and voice agents to the systems a business already runs on: its CRM, calendar, phone lines and apps.</p>

<h2>AI systems I have worked on</h2>
<h3>Voice agents for outbound calls</h3>
<p>At Spinwheel Assist I built a GoHighLevel Marketplace integration for ElevenLabs conversational agents. It handled outbound lead qualification, batch campaigns, scheduling, voicemail and retries. OAuth and webhooks kept call transcripts, notes, tags and outcomes in sync with the CRM.</p>
<h3>AI voice-powered sales platform</h3>
<p>I integrated Retell AI voice agents with Supabase, Calendly, Cal.com and GoHighLevel, so a conversation could end in a booked appointment and an updated CRM record.</p>
<h3>WizMark AI calling agent</h3>
<p>A calling product across web and mobile, built with Next.js, FastAPI and Flutter. It covers contact management, campaign scheduling and call analytics.</p>
<h3>FranAgent at Blackstone Data AI</h3>
<p>I implemented CRM and conversational AI workflows spanning voice agents, campaigns, surveys and reservations. There is more on the <a href="/blackstone-data-ai">Blackstone Data AI page</a>.</p>
<h3>Interactive Speech Therapist</h3>
<p>My final year project, an Android app with speech assessment, guided exercises and an AI chatbot built on the OpenAI API. It took second place in the project showcase.</p>

<h2>What I use</h2>
<ul>
<li><b>Language models:</b> OpenAI, Gemini and Anthropic APIs, with prompt engineering</li>
<li><b>Voice:</b> ElevenLabs, Retell AI and Twilio</li>
<li><b>Automation:</b> GoHighLevel, webhooks, OAuth, Calendly and Cal.com</li>
<li><b>Backend:</b> Python with Flask and FastAPI, Node.js, Supabase, PostgreSQL and MongoDB</li>
<li><b>Interfaces:</b> Next.js, React and <a href="/flutter-developer">Flutter</a></li>
</ul>

<h2>Why the integration work matters</h2>
<p>A voice agent is only useful if what happens on the call reaches the rest of the business. Most of the work above is in that layer: authentication, webhooks, retries, scheduling rules and a clean record of each conversation. Because I also build the mobile and web side, one person can follow a feature from the model to the screen.</p>`,
  },
  {
    slug: 'flutter-developer',
    crumb: 'Flutter Developer',
    title: 'Flutter Developer in Pakistan | Shaheer Zia Qazi',
    description: 'Shaheer Zia Qazi is a Flutter developer in Pakistan. See his Android and iOS work: SwimStrive, Grato, Taqwa Companion, 4Us, AfriStich and more.',
    h1: 'Flutter developer for Android and iOS apps',
    service: 'Flutter app development',
    body: `
<p class="detail__lead">I'm Shaheer Zia Qazi, a Flutter developer based in Rawalpindi, Pakistan. I build cross-platform apps, the backends behind them, and the release pipelines that get them into the stores.</p>

<h2>Flutter apps I have worked on</h2>
<h3>SwimStrive</h3>
<p>A training platform for swimmers and coaches. I developed athlete and coach workflows, workout scheduling, performance tracking and RevenueCat subscriptions, and supported mobile releases.</p>
<h3>Taqwa Companion</h3>
<p>An Islamic lifestyle app with Quran audio, prayer times and push notifications, updated for Android 15 edge-to-edge display.</p>
<h3>Grato</h3>
<p>An employee recognition app with role-based access, real-time interactions, push notifications and deep linking, built on Supabase.</p>
<h3>4Us</h3>
<p>A volunteering platform for students in the UK. It uses Hydrated BLoC, Google and Apple sign-in, maps and push notifications.</p>
<h3>Marketplace and media apps</h3>
<p>At <a href="/zencloud-technologies">ZenCloud Technologies</a> I worked on AfriStich, VuPoP, LoopedIn and Subterraneous. At Duseca Software I built booking, payment and chat modules for the GreenPages service marketplace.</p>

<h2>What I use</h2>
<ul>
<li><b>App architecture:</b> Dart, BLoC, Hydrated BLoC and GetX</li>
<li><b>Native code:</b> Kotlin and Java on Android, Swift and SwiftUI on iOS</li>
<li><b>Backend:</b> Firebase, Supabase, Node.js, Python and REST APIs</li>
<li><b>Payments:</b> Stripe and RevenueCat</li>
<li><b>Releases:</b> GitHub Actions, Fastlane, Play Console and TestFlight</li>
</ul>

<h2>Adding AI to a mobile app</h2>
<p>I also work as an <a href="/ai-engineer">AI engineer</a>, so chat, voice and automation features can be built alongside the app. You can browse more apps in the <a href="/#projects">project list</a>.</p>`,
  },
  {
    slug: 'blackstone-data-ai',
    crumb: 'Blackstone Data AI',
    title: 'Shaheer Zia Qazi at Blackstone Data AI | AI Engineer',
    description: 'Shaheer Zia Qazi is a Full Stack Mobile & Web AI Engineer at Blackstone Data AI, working on PiSuite, FranAgent and PiSign.',
    h1: 'Shaheer Zia Qazi at Blackstone Data AI',
    body: `
<p class="detail__lead">I work remotely as a Full Stack Mobile &amp; Web AI Engineer at <a href="https://www.blackstonedata.ai/">Blackstone Data AI</a>, a company in Virginia that builds AI products and custom software platforms. I joined in mid-2026.</p>

<h2>Products I work on</h2>
<h3>PiSuite</h3>
<p>An operations platform for multi-location businesses. I engineered lead booking and production workflows, including store-specific email routing, staff automation and lead lifecycle rules.</p>
<h3>FranAgent</h3>
<p>Software for franchise consultants. I implemented CRM and conversational AI workflows spanning voice agents, campaigns, surveys and reservations, and connected customer interactions to booking operations.</p>
<h3>PiSign</h3>
<p>Electronic signatures on web and mobile. I developed features for document preparation, reusable templates, envelope management and recipient signing.</p>

<h2>My role</h2>
<p>I contribute across the whole engineering process: understanding requirements, shaping features, building them, testing, and improving them after release. That spans user interfaces, backend services and the AI integrations between them.</p>
<p>This is my personal site. To talk to the company about its products or services, visit <a href="https://www.blackstonedata.ai/">blackstonedata.ai</a>. For my own background, see my <a href="/ai-engineer">AI engineering work</a> or <a href="/#experience">full experience</a>.</p>`,
  },
  {
    slug: 'zencloud-technologies',
    crumb: 'ZenCloud Technologies',
    title: 'Shaheer Zia Qazi at ZenCloud Technologies | Full Stack & Flutter',
    description: 'What Shaheer Zia Qazi built at ZenCloud Technologies in Islamabad: AfriStich, VuPoP, LoopedIn and Subterraneous, with Flutter, Next.js and Node.js.',
    h1: 'Shaheer Zia Qazi at ZenCloud Technologies',
    body: `
<p class="detail__lead">I worked at <a href="https://www.zencloudtechnologies.com/">ZenCloud Technologies</a> in Islamabad, Pakistan, from early 2026 until October 2026, as a full stack engineer and Flutter developer.</p>

<h2>Products I worked on</h2>
<h3>AfriStich</h3>
<p>A multi-sided fashion marketplace across Flutter, Next.js, Node.js and MongoDB. I integrated custom measurements, quote requests and order lifecycle APIs.</p>
<h3>VuPoP and LoopedIn</h3>
<p>Content-sharing and location-based discovery features, engineered with Flutter and BLoC on top of REST APIs.</p>
<h3>Subterraneous</h3>
<p>A music app published on Google Play and the App Store. I integrated music catalogue APIs, artist discovery and audio streaming.</p>

<h2>Web, backend and releases</h2>
<p>I also developed Next.js frontends and REST services with Node.js, Express, Python and Flask, and automated Android and iOS releases with GitHub Actions and Fastlane.</p>
<p>I now work at <a href="/blackstone-data-ai">Blackstone Data AI</a>. More of my mobile work is on the <a href="/flutter-developer">Flutter developer page</a>.</p>`,
  },
];

// index.html
const ctx = { window: {}, console };
vm.runInNewContext(read('js/project.js'), ctx);
const cards = ctx.window.projectsData
  .map((p, i) => `<article class="projects__card" data-project-index="${i}">${ctx.window.renderProjectCard(p)}</article>`)
  .join('\n').replace(/^\s*\n/gm, '');
const fill = (html, name, content) => {
  const re = new RegExp(`<!-- build:${name} -->[\\s\\S]*?<!-- /build:${name} -->`);
  if (!re.test(html)) throw new Error(`Missing build:${name} marker in index.html`);
  return html.replace(re, () => `<!-- build:${name} -->\n${content}\n<!-- /build:${name} -->`);
};
let index = read('index.html').replace(/\r\n/g, '\n');
index = fill(index, 'projects', cards);
index = fill(index, 'jsonld', ld([
  { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Shaheer Zia Qazi', alternateName: 'Shaheer Zia', publisher: { '@id': person['@id'] } },
  { '@type': 'ProfilePage', '@id': `${SITE}/#profile`, url: `${SITE}/`, name: 'Shaheer Zia Qazi', dateModified: `${UPDATED}T00:00:00+05:00`, isPartOf: { '@id': `${SITE}/#website` }, mainEntity: { '@id': person['@id'] } },
  person,
]));
write('index.html', index);

// Detail pages reuse the stylesheet links from index.html.
const styles = index.match(/<!-- font awesome -->[\s\S]*?<!-- css linked -->/)[0].replace('href="css/', 'href="/css/');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
for (const p of pages) {
  const url = `${SITE}/${p.slug}`;
  const graph = [
    { '@type': 'WebPage', '@id': url, url, name: p.title, description: p.description, dateModified: UPDATED, isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': person['@id'] } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Shaheer Zia Qazi', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: p.crumb, item: url }] },
    person,
  ];
  if (p.service) graph.push({ '@type': 'Service', name: p.service, serviceType: p.service, description: p.description, url, provider: { '@id': person['@id'] } });
  write(`${p.slug}.html`, `<!DOCTYPE html>
<!-- Generated by tools/build-seo.mjs. Edit the content there. -->
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(p.title)}</title>
    <meta name="description" content="${esc(p.description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <meta name="author" content="Shaheer Zia Qazi" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Shaheer Zia Qazi" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${esc(p.title)}" />
    <meta property="og:description" content="${esc(p.description)}" />
    <meta property="og:image" content="${SITE}/image/portfolio-preview-2026.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <link rel="icon" href="/image/favicon-192.png" type="image/png" sizes="192x192" />
    <link rel="apple-touch-icon" href="/image/apple-touch-icon.png" />
    ${styles}
    ${ld(graph)}
  </head>
  <body>
    <header class="header" id="header">
      <nav class="nav container" aria-label="Main">
        <a href="/" class="nav__logo">
          <span class="nav__logo-circle" aria-hidden="true">SZ</span>
          <span class="nav__logo-name">Shaheer Zia Qazi</span>
        </a>
        <div class="nav__menu" id="nav-menu">
          <span class="nav__title">Menu</span>
          <p class="nav__name">Shaheer Zia Qazi</p>
          <ul class="nav__list">
            <li class="nav__item"><a href="/" class="nav__link">Home</a></li>
            <li class="nav__item"><a href="/#about" class="nav__link">About Me</a></li>
            <li class="nav__item"><a href="/#experience" class="nav__link">Experience</a></li>
            <li class="nav__item"><a href="/#projects" class="nav__link">Projects</a></li>
            <li class="nav__item"><a href="/#contact" class="nav__link nav__link-button">Contact Me</a></li>
          </ul>
          <button class="nav__close" id="nav-close" type="button" aria-label="Close navigation"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
        </div>
        <div class="nav__buttons">
          <button class="change-theme" id="theme-button" type="button" aria-label="Switch to dark mode"><i class="ri-moon-line" aria-hidden="true"></i></button>
          <button class="nav__toggle" id="nav-toggle" type="button" aria-label="Open navigation" aria-controls="nav-menu" aria-expanded="false"><i class="fa-solid fa-bars" aria-hidden="true"></i></button>
        </div>
      </nav>
    </header>
    <main class="main detail">
      <article class="detail__body container">
        <p class="detail__crumbs"><a href="/">Shaheer Zia Qazi</a> / ${p.crumb}</p>
        <h1>${p.h1}</h1>${p.body}
        <div class="detail__actions">
          <a href="/#contact" class="button">Contact Me</a>
          <a href="/#projects" class="projects__link">See projects</a>
        </div>
      </article>
    </main>
    <footer class="footer">
      <div class="footer__container container grid">
        <ul class="footer__links">
          <li><a href="/" class="footer__link">Home</a></li>
          ${pages.filter((q) => q !== p).map((q) => `<li><a href="/${q.slug}" class="footer__link">${q.crumb}</a></li>`).join('\n          ')}
        </ul>
        <span class="footer__copy">Copyright &#169; 2026 <a href="/">Shaheer Zia Qazi</a></span>
      </div>
    </footer>
    <script src="/js/navigation.js"></script>
    <script src="/js/theme.js"></script>
    <script>window.initNavigation(); window.initTheme();</script>
  </body>
</html>
`);
}

write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['', ...pages.map((p) => p.slug)].map((s) => `  <url><loc>${SITE}/${s}</loc><lastmod>${UPDATED}</lastmod></url>`).join('\n')}
</urlset>
`);
console.log(`Built index.html, ${pages.length} pages and sitemap.xml`);
