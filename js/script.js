const projects = {
  ladipo: {
    name: 'Ladipo.ng', type: 'Live Project', year: '2024', category: 'Automotive E-commerce',
    description: 'An automotive e-commerce platform for browsing and buying vehicles, spare parts and related products.',
    challenge: 'Help automotive customers move through a broad online buying and selling experience with clear product discovery and transaction steps.',
    objective: 'Bring vehicle and parts discovery, checkout and seller tasks into a connected digital experience.',
    contribution: 'The supplied project description establishes interface design across commerce, support and mobile journeys.',
    features: ['Vehicle and spare parts discovery', 'Product details, cart, checkout and payment', 'Sell vehicles and parts', 'Support, complaints and feedback', 'Desktop and mobile experiences'],
    approach: 'Organised the experience around finding a product, reviewing it, and continuing through the next commerce step. The project materials include desktop and mobile screens.',
    figma: 'https://www.figma.com/design/DAhYaasSoqLZOCbOxWmzHf/Ladipo.ng?node-id=0-1&p=f&t=YE0E66iVonrizNaN-0', source: 'assets/source-projects/ladipo.pdf'
  },
  xreg: {
    name: 'XREG', type: 'Personal Project', year: '2024', category: 'Anti-Fraud / Scam Reporting',
    description: 'A digital solution for reporting and tracking suspicious activities and potential scams.',
    challenge: 'Make scam reporting understandable, accessible and easy to navigate while helping people follow their reports.',
    objective: 'Connect reporting and tracking with education and ways to find further assistance.',
    contribution: 'The supplied design materials show the reporting concept and interfaces for learning, tracking and support.',
    features: ['Scam reporting and report tracking', 'Scam education and community forum', 'Professional assistance and consultation booking', 'Financial crime information', 'Profile, subscriptions and account management'],
    approach: 'Grouped related reporting, learning and support tasks so that the core safety journey sits alongside information and follow-up features.',
    figma: 'https://www.figma.com/design/g4z03U7LZBbKGujJZTkgdP/XREG?node-id=0-1&t=zBTDT6WEDVc1GWdl-1', source: 'assets/source-projects/xreg.pdf'
  },
  cravewave: {
    name: 'Cravewave', type: 'Personal Project', year: '2024', category: 'Food Ordering and Restaurant Booking',
    description: 'A restaurant experience for discovering food, placing orders and booking a table.',
    challenge: 'Connect browsing, ordering and booking tasks in a clear customer journey.',
    objective: 'Help customers progress from food discovery through checkout or table booking.',
    contribution: 'The source CV and project brief establish interface and flow design for ordering, delivery tracking and booking.',
    features: ['Onboarding, sign-up and login', 'Food discovery and categories', 'Cart, checkout and payment', 'Order tracking and delivery', 'Restaurant table booking and profile'],
    approach: 'Mapped the major steps from onboarding to food discovery, order completion and tracking, with booking represented as a related restaurant task.',
    figma: 'https://www.figma.com/design/AkXtylWZllTS34z3KpdihA/Cravewave?node-id=0-1&p=f&t=nLskDfzMrD57e8PR-0', source: 'assets/source-projects/cravewave.pdf'
  },
  kolet: {
    name: 'Kolet', type: 'Class Project', year: '2024', category: 'Mobile Payment / Fintech',
    description: 'A mobile payment concept centred on borderless money transfers.',
    challenge: 'Make the transaction journey easy to follow while giving security a clear place in the interface.',
    objective: 'Simplify the steps involved in sending money through a streamlined mobile experience.',
    contribution: 'The source CV describes transaction-flow design and security-focused interface elements.',
    features: ['Money transfer flow', 'Streamlined transaction steps', 'Security-focused design elements'],
    approach: 'Focused the interface on a concise sequence for completing a transfer and used consistent patterns across transaction steps.',
    figma: 'https://www.figma.com/design/Rj1E3OKqKj5a8hj7sfNUHG/Kolet?node-id=1-1203&t=TZrqZWXKR7fegavo-1', source: 'assets/source-projects/kolet.pdf'
  },
  drinkify: {
    name: 'Drinkify', type: 'Class Project', year: '2024', category: 'Health and Hydration Tracking',
    description: 'A water-tracking experience to help people monitor their daily intake and build hydration habits.',
    challenge: 'Present daily hydration progress in a way that is easy to understand and return to.',
    objective: 'Bring intake tracking, reminders and bottle connection into a straightforward daily flow.',
    contribution: 'The source CV and brief establish the hydration dashboard and tracking experience.',
    features: ['Onboarding and account access', 'Daily intake dashboard and progress', 'Reminders and profile settings', 'Smart bottle and QR code connection'],
    approach: 'Placed progress and intake tracking at the centre of the experience, with setup and reminders supporting regular use.',
    figma: 'https://www.figma.com/design/kxXYjvLa0sstD8BwySZux9/Drinkify?node-id=0-1&t=elmQYYpGgNlvsy3p-1', source: 'assets/source-projects/drinkify.pdf'
  },
  krafftz: {
    name: 'Krafftz Matterz', type: 'Personal Project', year: '2025', category: 'Timber and Lumber E-commerce',
    description: 'A timber and lumber e-commerce experience for browsing products, requesting quotes and managing orders.',
    challenge: 'Support product discovery and purchase-related tasks for customers looking for timber products.',
    objective: 'Connect catalogue browsing with product details, quote requests and order management.',
    contribution: 'The supplied project PDF shows the interface and product flows described here.',
    features: ['Homepage and product catalogue', 'Search, filters and product details', 'Cart and saved items', 'Custom quote request', 'Order history and tracking', 'Contact and information pages'],
    approach: 'Structured the shopping experience around finding a timber product, reviewing options and continuing through a cart or quote request.',
    figma: 'https://www.figma.com/design/cqjPHYgLJ4nZhPp2f638RR/KRAFFTZ-MATTERZ?node-id=0-1&p=f&t=5prDBANXJ4odoWvY-0', source: 'assets/source-projects/krafft.pdf'
  }
};

const caseDialog = document.querySelector('#case-dialog');
const caseContent = document.querySelector('#case-content');
const certificateDialog = document.querySelector('#certificate-dialog');

function showCase(id) {
  const project = projects[id];
  if (!project) return;
  caseContent.innerHTML = `
    <div class="section-label"><span>CASE STUDY</span> ${project.type} · ${project.year}</div>
    <h2 id="case-title">${project.name}</h2>
    <p class="case-meta">${project.category}</p>
    <p>${project.description}</p>
    <h3>Design challenge</h3><p>${project.challenge}</p>
    <h3>Design objective</h3><p>${project.objective}</p>
    <h3>Design contribution</h3><p>${project.contribution}</p>
    <h3>Experience and key flows</h3><ul>${project.features.map(feature => `<li>${feature}</li>`).join('')}</ul>
    <h3>Design approach</h3><p>${project.approach}</p>
    <div class="case-link-row"><a class="case-figma" href="${project.figma}" target="_blank" rel="noreferrer">View Figma project ↗</a><a class="text-link" href="${project.source}" target="_blank" rel="noreferrer">Open original design board PDF ↗</a><div class="case-qr"><div id="qr-code"></div>Scan to view in Figma</div></div>`;
  caseDialog.showModal();
  const qrRoot = document.querySelector('#qr-code');
  if (window.QRCode && qrRoot) new QRCode(qrRoot, { text: project.figma, width: 96, height: 96, colorDark: '#17211b', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.H });
  else if (qrRoot) qrRoot.textContent = 'QR generator unavailable';
}

document.querySelectorAll('.case-open').forEach(button => button.addEventListener('click', () => showCase(button.dataset.case)));
document.querySelectorAll('.project-preview').forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  showCase(link.closest('.project-card')?.dataset.id);
}));
document.querySelectorAll('.filter-button').forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  document.querySelectorAll('.filter-button').forEach(item => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('.project-card').forEach(card => {
    card.hidden = filter !== 'all' && card.dataset.category !== filter;
  });
}));

document.querySelectorAll('.certificate-open').forEach(button => button.addEventListener('click', () => {
  certificateDialog.querySelector('iframe').src = button.dataset.certificate;
  certificateDialog.showModal();
}));
function closeDialog(dialog) {
  dialog.close();
  const frame = dialog.querySelector('iframe');
  if (frame) frame.src = 'about:blank';
}
document.querySelectorAll('.dialog-close').forEach(button => button.addEventListener('click', () => closeDialog(button.closest('dialog'))));
[caseDialog, certificateDialog].forEach(dialog => dialog.addEventListener('click', event => {
  if (event.target === dialog) closeDialog(dialog);
}));

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
  nav.classList.toggle('open', !open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
}));

const sections = [...document.querySelectorAll('main section[id]')];
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    nav.querySelectorAll('a').forEach(link => link.classList.toggle('current', link.getAttribute('href') === `#${entry.target.id}`));
  }), { rootMargin: '-30% 0px -60% 0px' });
  sections.forEach(section => observer.observe(section));
}
document.querySelector('#year').textContent = new Date().getFullYear();
