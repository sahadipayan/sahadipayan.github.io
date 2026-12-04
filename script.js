const sidebar = document.querySelector('.sidebar');
const menuToggle = document.querySelector('.menu-toggle');
const content = portfolioContent;

// Web3Forms accepts submissions in place; success is shown only after its API confirms.
const contactForm = document.querySelector('#contact-form');
const contactStatus = document.querySelector('#contact-status');
const contactSend = contactForm.querySelector('button[type="submit"]');
const contactKey = (content.contact?.accessKey || '').trim();
const contactReady = contactKey.length > 0 && !/YOUR_ACCESS_KEY|PLACEHOLDER/i.test(contactKey);
const contactKeyInput = contactForm.querySelector('[name="access_key"]');
contactKeyInput.value = contactKey;
contactKeyInput.defaultValue = contactKey;
contactSend.disabled = !contactReady;
contactStatus.hidden = contactReady;
let contactSending = false;
let contactCaptchaId = null;
let contactCaptchaLoading = false;
const contactCaptchaStatus = document.querySelector('#contact-captcha-status');
function resetContactCaptcha() {
  if (contactCaptchaId !== null && window.hcaptcha) window.hcaptcha.reset(contactCaptchaId);
  contactCaptchaStatus.textContent = 'Complete the security check before sending another message.';
}
window.onPortfolioCaptchaReady = () => {
  if (!window.hcaptcha || contactCaptchaId !== null) return;
  contactCaptchaId = window.hcaptcha.render('contact-captcha', {
    // Web3Forms' documented shared site key; verification happens at Web3Forms.
    sitekey: '50b2fe65-b00b-4b9e-ad62-3ba471098be2',
    size: 'compact',
    callback: () => {contactCaptchaStatus.textContent = 'Security check complete.';},
    'expired-callback': () => {contactCaptchaStatus.textContent = 'Security check expired. Please complete it again.';},
    'error-callback': () => {contactCaptchaStatus.textContent = 'The security check could not load. Please reload or email me directly.';}
  });
  contactCaptchaStatus.textContent = 'Complete the security check before sending.';
};
function prepareContactCaptcha() {
  if (contactCaptchaLoading || !contactReady) return;
  contactCaptchaLoading = true;
  const sdk = document.createElement('script');
  sdk.src = 'https://js.hcaptcha.com/1/api.js?onload=onPortfolioCaptchaReady&render=explicit&recaptchacompat=off';
  sdk.async = true;
  sdk.addEventListener('error', () => {
    contactCaptchaStatus.textContent = 'The security check could not load. Please reload or email me directly.';
  });
  document.head.append(sdk);
}
contactForm.addEventListener('input', event => {
  if (event.target.matches('input,textarea')) event.target.setCustomValidity('');
});
contactForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (contactSending) return;
  if (!contactReady) {
    contactStatus.hidden = false;
    return;
  }
  const required = [...contactForm.querySelectorAll('input[required],textarea[required]')];
  required.forEach(field => field.setCustomValidity(field.value.trim() ? '' : 'Please complete this field.'));
  if (!contactForm.reportValidity()) return;
  if (contactForm.elements.botcheck.checked) return;
  const captchaToken = contactCaptchaId !== null && window.hcaptcha?.getResponse(contactCaptchaId);
  if (!captchaToken) {
    contactStatus.hidden = false;
    contactStatus.dataset.state = 'error';
    contactStatus.textContent = 'Please complete the security check before sending your message.';
    document.querySelector('#contact-captcha').scrollIntoView({block: 'nearest'});
    return;
  }
  const payload = Object.fromEntries(new FormData(contactForm));
  payload.access_key = contactKey;
  payload['h-captcha-response'] = captchaToken;
  payload.name = payload.name.trim();
  payload.email = payload.email.trim();
  payload.message = payload.message.trim();
  const fields = [...contactForm.querySelectorAll('input:not([type="hidden"]),textarea')];
  const originalLabel = [...contactSend.childNodes].map(node => node.cloneNode(true));
  contactSending = true;
  contactSend.disabled = true;
  contactSend.textContent = 'Sending...';
  fields.forEach(field => { field.disabled = true; });
  contactForm.setAttribute('aria-busy', 'true');
  contactStatus.hidden = false;
  contactStatus.dataset.state = 'sending';
  contactStatus.textContent = 'Sending your message...';
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      headers: {'Content-Type': 'application/json', Accept: 'application/json'},
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    const result = await response.json();
    if (!response.ok || result.success !== true) throw new Error('Submission not confirmed');
    contactForm.reset();
    contactStatus.dataset.state = 'success';
    contactStatus.textContent = 'Thank you. Your message has been sent.';
  } catch (error) {
    contactStatus.dataset.state = 'error';
    contactStatus.textContent = error.name === 'AbortError'
      ? 'We could not confirm your message was sent. Please try again or email me directly below.'
      : 'Your message could not be sent. Please try again or email me directly below.';
  } finally {
    window.clearTimeout(timeout);
    contactSending = false;
    fields.forEach(field => { field.disabled = false; });
    contactSend.disabled = false;
    contactSend.replaceChildren(...originalLabel);
    contactForm.removeAttribute('aria-busy');
    resetContactCaptcha();
  }
});

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function sectionDivider(pattern = 'sweep', compact = false) {
  const paths = {
    sweep: ['M0 8 C340 42 790 48 1200 40'],
    wave: ['M0 28 C190 4 340 5 520 28 S920 49 1200 17'],
    arc: ['M0 41 Q600 -12 1200 41'],
    double: ['M0 18 C360 2 810 48 1200 27', 'M30 29 C410 10 820 53 1170 38']
  };
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', `section-divider section-divider--${pattern}${compact ? ' section-divider--compact' : ''}`);
  svg.setAttribute('viewBox', '0 0 1200 52');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  (paths[pattern] || paths.sweep).forEach((shape, index) => {
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', shape);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', index ? '1.5' : '2');
    path.setAttribute('vector-effect', 'non-scaling-stroke');
    if (index) path.setAttribute('opacity', '.5');
    svg.append(path);
  });
  return svg;
}

document.querySelectorAll('img').forEach(image => {
  image.addEventListener('error', () => {image.hidden = true;});
  if (image.complete && !image.naturalWidth) image.hidden = true;
});

function link(text, href, className = '') {
  const node = element('a', className, text);
  node.href = href;
  if (href.startsWith('https://')) {
    node.target = '_blank';
    node.rel = 'noopener noreferrer';
  }
  return node;
}

const referenceLinks = [
  {pattern: /\bSVx\b/g, href: 'https://caspiatechnologies.com/svx/', description: 'Caspia\u2019s AI-powered hardware security verification tool. Identifies critical design assets and generates security test plans and SystemVerilog Assertions for formal verification.'},
  {pattern: /\bCODAx\b/g, href: 'https://caspiatechnologies.com/codax/', description: 'Caspia\u2019s static security analysis tool for RTL designs. Detects insecure coding patterns and hardware vulnerabilities, with reports and suggested fixes.'},
  {pattern: /\bChandra\s+Bhagavatula\b/g, href: 'https://www.chandrab.page/'},
  {pattern: /\b(?:(?:Prof(?:essor)?\.?|Dr\.?)\s+)?Farimah\s+Farahmandi\b|\bProf(?:essor)?\.?\s+Farahmandi\b/g, href: 'https://farimah.ece.ufl.edu/'},
  {pattern: /\b(?:(?:Prof(?:essor)?\.?|Dr\.?)\s+)?Sujan(?:\s+Kumar)?\s+Saha\b/g, href: 'https://sujansaha05.github.io/'},
  {pattern: /\b(?:(?:Prof(?:essor)?\.?|Dr\.?)\s+)?Mark(?:\s+M\.?)?\s+Tehranipoor\b/g, href: 'https://tehranipoor.ece.ufl.edu/'},
  {pattern: /\bFlorida Institute for Cybersecurity(?: Research)?(?:\s*\(FICS\))?|\bFICS(?:\s+Research(?:\s+Institute)?)?\b/gi, href: 'https://fics.institute.ufl.edu/'},
  {pattern: /\bChipStack\b(?:\s+Inc\.?)?/gi, href: 'https://www.cadence.com/en_US/home/tools/system-design-and-verification/chipstack-ai-superagent.html'},
  {pattern: /\bCaspia\s+Technologies\b(?:\s+Inc\.?)?/gi, href: 'https://caspiatechnologies.com/'}
];

let toolPreviewCount = 0;
let activeToolPreview = null;
function attachToolPreview(anchor, description) {
  const preview = element('span', 'tool-preview');
  preview.id = `tool-preview-${++toolPreviewCount}`;
  preview.setAttribute('role', 'tooltip');
  preview.hidden = true;
  preview.append(element('strong', 'tool-preview-title', anchor.textContent), element('span', 'tool-preview-description', description));
  document.body.append(preview);
  anchor.classList.add('tool-preview-link');
  anchor.setAttribute('aria-describedby', preview.id);
  let closeTimer;
  function hide() {
    clearTimeout(closeTimer);
    preview.hidden = true;
    if (activeToolPreview?.preview === preview) activeToolPreview = null;
  }
  function show() {
    clearTimeout(closeTimer);
    if (activeToolPreview?.preview !== preview) activeToolPreview?.hide();
    preview.hidden = false;
    const rect = anchor.getBoundingClientRect();
    const width = preview.offsetWidth;
    const height = preview.offsetHeight;
    preview.style.left = `${Math.max(12, Math.min(rect.left, window.innerWidth - width - 12))}px`;
    const below = rect.bottom + 10;
    preview.style.top = `${Math.max(12, below + height <= window.innerHeight - 12 ? below : rect.top - height - 10)}px`;
    activeToolPreview = {preview, hide, show, anchor};
  }
  function scheduleHide() {
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => {
      if (!anchor.matches(':hover, :focus') && !preview.matches(':hover')) hide();
    }, 180);
  }
  anchor.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') show(); });
  anchor.addEventListener('pointerleave', scheduleHide);
  anchor.addEventListener('focus', show);
  anchor.addEventListener('blur', scheduleHide);
  preview.addEventListener('pointerenter', () => clearTimeout(closeTimer));
  preview.addEventListener('pointerleave', scheduleHide);
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') activeToolPreview?.hide();
});
function repositionToolPreview() {
  if (!activeToolPreview) return;
  const rect = activeToolPreview.anchor.getBoundingClientRect();
  if (rect.bottom < 0 || rect.top > window.innerHeight) activeToolPreview.hide();
  else activeToolPreview.show();
}
window.addEventListener('scroll', repositionToolPreview, true);
window.addEventListener('resize', repositionToolPreview);
window.addEventListener('hashchange', () => activeToolPreview?.hide());

function linkKnownMentions(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => {
    if (node.parentElement.closest('a,button,script,style,textarea,select,option,svg')) return;
    const text = node.nodeValue;
    const matches = referenceLinks.flatMap(reference =>
      [...text.matchAll(reference.pattern)].map(match => ({index: match.index, text: match[0], href: reference.href, description: reference.description}))
    ).sort((first, second) => first.index - second.index || second.text.length - first.text.length);
    if (!matches.length) return;
    const fragment = document.createDocumentFragment();
    let offset = 0;
    matches.forEach(match => {
      if (match.index < offset) return;
      fragment.append(document.createTextNode(text.slice(offset, match.index)));
      const anchor = link(match.text, match.href);
      if (match.description) attachToolPreview(anchor, match.description);
      fragment.append(anchor);
      offset = match.index + match.text.length;
    });
    fragment.append(document.createTextNode(text.slice(offset)));
    node.replaceWith(fragment);
  });
}

function resourceLinks(project) {
  const resources = element('div', 'project-links');
  project.links.forEach(resource => resources.append(link(resource.label, resource.href)));
  return resources;
}

// Full-size viewing is shared by research figures and gallery photographs.
const viewer = element('dialog', 'image-viewer');
viewer.setAttribute('aria-labelledby', 'image-viewer-title');
const closeViewer = element('button', 'viewer-close', 'Close image');
closeViewer.type = 'button';
const viewerTitle = element('h2', '', 'Image');
viewerTitle.id = 'image-viewer-title';
const viewerImage = element('img');
const viewerCaption = element('p', 'viewer-caption');
const viewerViewport = element('div', 'viewer-viewport');
viewerViewport.tabIndex = 0;
viewerViewport.setAttribute('role', 'region');
viewerViewport.setAttribute('aria-label', 'Zoomable image');
viewerViewport.setAttribute('aria-describedby', 'viewer-help');
viewerImage.draggable = false;
viewerViewport.append(viewerImage);
const viewerTools = element('div', 'viewer-tools');
viewerTools.setAttribute('role', 'group');
viewerTools.setAttribute('aria-label', 'Image zoom controls');
const zoomOut = element('button', 'viewer-tool', '\u2212');
const zoomIn = element('button', 'viewer-tool', '+');
const fitImage = element('button', 'viewer-tool viewer-fit', 'Fit image');
zoomOut.setAttribute('aria-label', 'Zoom out');
zoomIn.setAttribute('aria-label', 'Zoom in');
[zoomOut, zoomIn, fitImage].forEach(button => {button.type = 'button';});
const zoomLevel = element('output', 'viewer-zoom-level', '100%');
zoomLevel.setAttribute('aria-live', 'polite');
zoomLevel.setAttribute('aria-label', 'Image zoom');
viewerTools.append(zoomOut, zoomLevel, zoomIn, fitImage);
const viewerHelp = element('p', 'viewer-help', 'Scroll or pinch to zoom. Drag to explore. Keyboard: + / \u2212 to zoom, 0 to fit, arrow keys to move.');
viewerHelp.id = 'viewer-help';
viewer.append(closeViewer, viewerTitle, viewerTools, viewerViewport, viewerHelp, viewerCaption);
document.body.append(viewer);
closeViewer.addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });

const imageView = {scale: 1, x: 0, y: 0, width: 0, height: 0};
const imagePointers = new Map();
let imagePinch = null;
function renderImageView() {
  const maxX = Math.max(0, (imageView.width * imageView.scale - viewerViewport.clientWidth) / 2);
  const maxY = Math.max(0, (imageView.height * imageView.scale - viewerViewport.clientHeight) / 2);
  imageView.x = Math.max(-maxX, Math.min(maxX, imageView.x));
  imageView.y = Math.max(-maxY, Math.min(maxY, imageView.y));
  viewerImage.style.transform = `translate(-50%, -50%) translate(${imageView.x}px, ${imageView.y}px) scale(${imageView.scale})`;
  zoomLevel.textContent = `${Math.round(imageView.scale * 100)}%`;
  zoomOut.disabled = viewerImage.hidden || !imageView.width || imageView.scale <= 1;
  zoomIn.disabled = viewerImage.hidden || !imageView.width || imageView.scale >= 6;
  fitImage.disabled = viewerImage.hidden || !imageView.width;
  viewerViewport.classList.toggle('is-zoomed', imageView.scale > 1);
}
function sizeViewerImage() {
  if (!viewer.open || !viewerImage.naturalWidth || !viewerImage.naturalHeight) return;
  const fit = Math.min(viewerViewport.clientWidth / viewerImage.naturalWidth, viewerViewport.clientHeight / viewerImage.naturalHeight, 1);
  imageView.width = viewerImage.naturalWidth * fit;
  imageView.height = viewerImage.naturalHeight * fit;
  viewerImage.style.width = `${imageView.width}px`;
  viewerImage.style.height = `${imageView.height}px`;
  viewerImage.hidden = false;
  renderImageView();
}
function zoomImageTo(scale, clientX, clientY) {
  if (!imageView.width || viewerImage.hidden) return;
  const rect = viewerViewport.getBoundingClientRect();
  const x = clientX === undefined ? 0 : clientX - rect.left - rect.width / 2;
  const y = clientY === undefined ? 0 : clientY - rect.top - rect.height / 2;
  const next = Math.max(1, Math.min(6, scale));
  const ratio = next / imageView.scale;
  imageView.x = x - (x - imageView.x) * ratio;
  imageView.y = y - (y - imageView.y) * ratio;
  imageView.scale = next;
  renderImageView();
}
function fitViewerImage() {
  imageView.scale = 1;
  imageView.x = imageView.y = 0;
  renderImageView();
}
function openImageViewer() {
  imagePointers.clear();
  imagePinch = null;
  imageView.scale = 1;
  imageView.x = imageView.y = imageView.width = imageView.height = 0;
  viewerImage.hidden = true;
  viewerHelp.textContent = 'Scroll or pinch to zoom. Drag to explore. Keyboard: + / \u2212 to zoom, 0 to fit, arrow keys to move.';
  viewerCaption.hidden = !viewerCaption.textContent || viewerCaption.textContent === viewerTitle.textContent;
  if (!viewer.open) viewer.showModal();
  sizeViewerImage();
  renderImageView();
}
viewerImage.addEventListener('load', sizeViewerImage);
viewerImage.addEventListener('error', () => {
  viewerImage.hidden = true;
  viewerHelp.textContent = 'This image could not be loaded. Please close the viewer and try again.';
  renderImageView();
});
viewer.addEventListener('close', () => {
  imagePointers.clear();
  imagePinch = null;
  viewerViewport.classList.remove('is-dragging');
});
zoomIn.addEventListener('click', () => zoomImageTo(imageView.scale * 1.5));
zoomOut.addEventListener('click', () => zoomImageTo(imageView.scale / 1.5));
fitImage.addEventListener('click', fitViewerImage);
viewerViewport.addEventListener('wheel', event => {
  event.preventDefault();
  zoomImageTo(imageView.scale * Math.exp(-Math.max(-100, Math.min(100, event.deltaY)) * .003), event.clientX, event.clientY);
}, {passive: false});
viewerViewport.addEventListener('dblclick', event => {
  if (imageView.scale > 1) fitViewerImage();
  else zoomImageTo(2.5, event.clientX, event.clientY);
});
viewerViewport.addEventListener('pointerdown', event => {
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  imagePointers.set(event.pointerId, {x: event.clientX, y: event.clientY});
  viewerViewport.setPointerCapture(event.pointerId);
  viewerViewport.classList.add('is-dragging');
  if (imagePointers.size === 2) {
    const [a, b] = [...imagePointers.values()];
    imagePinch = {distance: Math.hypot(b.x - a.x, b.y - a.y), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2};
  }
});
viewerViewport.addEventListener('pointermove', event => {
  const previous = imagePointers.get(event.pointerId);
  if (!previous) return;
  imagePointers.set(event.pointerId, {x: event.clientX, y: event.clientY});
  if (imagePointers.size === 2 && imagePinch) {
    const [a, b] = [...imagePointers.values()];
    const distance = Math.hypot(b.x - a.x, b.y - a.y);
    const x = (a.x + b.x) / 2, y = (a.y + b.y) / 2;
    if (imagePinch.distance > 0) zoomImageTo(imageView.scale * distance / imagePinch.distance, imagePinch.x, imagePinch.y);
    imageView.x += x - imagePinch.x;
    imageView.y += y - imagePinch.y;
    imagePinch = {distance, x, y};
  } else if (imagePointers.size === 1 && imageView.scale > 1) {
    imageView.x += event.clientX - previous.x;
    imageView.y += event.clientY - previous.y;
  }
  renderImageView();
});
function releaseImagePointer(event) {
  imagePointers.delete(event.pointerId);
  if (imagePointers.size < 2) imagePinch = null;
  if (!imagePointers.size) viewerViewport.classList.remove('is-dragging');
}
viewerViewport.addEventListener('pointerup', releaseImagePointer);
viewerViewport.addEventListener('pointercancel', releaseImagePointer);
viewerViewport.addEventListener('lostpointercapture', releaseImagePointer);
viewer.addEventListener('keydown', event => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (['+', '='].includes(event.key)) zoomImageTo(imageView.scale * 1.5);
  else if (['-', '\u2212'].includes(event.key)) zoomImageTo(imageView.scale / 1.5);
  else if (['0', 'Home'].includes(event.key)) fitViewerImage();
  else if (event.target === viewerViewport && event.key.startsWith('Arrow')) {
    if (event.key === 'ArrowLeft') imageView.x += 60;
    if (event.key === 'ArrowRight') imageView.x -= 60;
    if (event.key === 'ArrowUp') imageView.y += 60;
    if (event.key === 'ArrowDown') imageView.y -= 60;
    renderImageView();
  } else return;
  event.preventDefault();
});
new ResizeObserver(sizeViewerImage).observe(viewerViewport);

function figure(item) {
  const node = element('figure', 'research-figure');
  const button = element('button', 'figure-zoom');
  button.type = 'button';
  button.setAttribute('aria-label', `Enlarge image: ${item.alt}`);
  const image = element('img');
  image.src = item.src;
  image.alt = item.alt;
  image.loading = 'lazy';
  button.append(image);
  button.addEventListener('click', () => {
    viewerImage.src = item.src;
    viewerImage.alt = item.alt;
    viewerTitle.textContent = item.caption || 'Image detail';
    viewerCaption.textContent = item.caption || '';
    viewerCaption.hidden = !item.caption;
    openImageViewer();
  });
  node.append(button);
  if (item.caption) node.append(element('figcaption', '', item.caption));
  if (item.date) node.append(element('p', 'photo-date', item.date));
  return node;
}

// Research directions: why each direction matters and how the publications address it.
function linkedParagraph(text, links = {}) {
  const paragraph = element('p');
  const names = Object.keys(links).sort((first, second) => second.length - first.length);
  if (!names.length) {
    paragraph.textContent = text;
    return paragraph;
  }
  const pattern = new RegExp(names.map(name => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g');
  const used = new Set();
  let offset = 0;
  for (const match of text.matchAll(pattern)) {
    if (used.has(match[0])) continue;
    used.add(match[0]);
    paragraph.append(document.createTextNode(text.slice(offset, match.index)));
    const target = links[match[0]];
    paragraph.append(link(match[0], target.startsWith('https://') ? target : `#/publications/${target}`, 'direction-link'));
    offset = match.index + match[0].length;
  }
  paragraph.append(document.createTextNode(text.slice(offset)));
  return paragraph;
}

function directionEntry(direction, index) {
  const article = element('article', `direction-entry direction-${direction.theme}`);
  article.id = `direction-${direction.id}`;
  const heading = element('div', 'direction-heading');
  heading.append(element('p', 'direction-number', `Direction ${index + 1}`), element('h2', '', direction.title));
  const why = element('div', 'direction-part');
  why.append(element('h3', '', 'Why it matters'), element('p', '', direction.why));
  const how = element('div', 'direction-part');
  how.append(element('h3', '', 'How we addressed it'), linkedParagraph(direction.how, direction.links));
  const papers = element('ul', 'direction-papers');
  papers.setAttribute('aria-label', `Publications for ${direction.title}`);
  direction.papers.forEach(paper => {
    const item = element('li');
    const anchor = link('', `#/publications/${paper.slug}`, 'direction-paper');
    anchor.append(element('span', 'direction-paper-name', paper.label), element('span', 'direction-paper-venue', paper.venue));
    item.append(anchor);
    papers.append(item);
  });
  article.append(heading, why, how, papers);
  return article;
}

const projectIndex = document.querySelector('#project-index');
projectIndex.className = 'research-directions';
projectIndex.replaceChildren(...content.researchDirections.map(directionEntry));

const main = document.querySelector('main');
const footer = document.querySelector('.site-footer');
document.querySelector('#copyright-year').textContent = String(new Date().getFullYear());

const publicationTypes = {journal: 'Journal article', conference: 'Conference paper', preprint: 'Preprint', patent: 'Patent application', manuscript: 'Manuscript'};
const publications = [...content.publications].sort((first, second) =>
  second.year - first.year || (second.date || '').localeCompare(first.date || '')
);

function publicationAuthors(paper, complete = false) {
  const line = element('p', 'publication-authors');
  const names = complete ? (paper.authors || []) : (paper.authors || []).slice(0, 4);
  names.forEach((name, index) => {
    if (index) line.append(document.createTextNode(', '));
    line.append(name === 'Dipayan Saha' ? element('strong', '', name) : document.createTextNode(name));
  });
  if (paper.authorsEtAl || (!complete && paper.authors.length > names.length)) line.append(document.createTextNode(', et al.'));
  return line;
}

function publicationStatus(paper) {
  return element('span', `publication-type ${paper.type}`, publicationTypes[paper.type]);
}

function publicationResourceLabel(paper) {
  return paper.resourceLabel || (paper.urlLabel ? 'View program' : 'View manuscript');
}

function researchThemes(themes) {
  const list = element('ul', 'research-themes');
  list.setAttribute('aria-label', 'Research themes');
  themes.forEach(theme => list.append(element('li', 'research-theme', theme)));
  return list;
}

function publicationAbstract(paper) {
  const body = element('div', 'publication-abstract');
  paper.abstract.split(/\n\s*\n/).forEach(paragraph => body.append(element('p', '', paragraph)));
  if (paper.abstractSource) {
    const source = link(paper.abstractSourceLabel || 'Abstract source', paper.abstractSource, 'abstract-source');
    source.setAttribute('aria-label', `${paper.abstractSourceLabel || 'Abstract source'} for ${paper.title} (opens in a new tab)`);
    body.append(source);
  }
  return body;
}

function publicationEntry(paper) {
  const entry = element('article', 'publication-entry');
  entry.dataset.slug = paper.slug;
  const label = element('div', 'publication-label');
  label.append(publicationStatus(paper));
  if (paper.award) label.append(element('span', 'publication-award', paper.award));
  if (paper.status) label.append(element('span', 'publication-status', paper.status));
  const heading = element('h3');
  heading.append(link(paper.title, `#/publications/${paper.slug}`));
  const titleRow = element('div', 'publication-title-row');
  titleRow.append(heading);
  if (paper.url) {
    const sourceButton = link(publicationResourceLabel(paper) + ' ↗', paper.url, 'manuscript-link');
    sourceButton.setAttribute('aria-label', `${publicationResourceLabel(paper)}: ${paper.title} (opens in a new tab)`);
    titleRow.append(sourceButton);
  }
  entry.append(titleRow, label);
  if (paper.authors?.length) entry.append(publicationAuthors(paper, true));
  const venue = element('p', 'publication-venue');
  venue.append(document.createTextNode(paper.venue || `Manuscript in the ${content.publicationRecord} record; venue not supplied.`));
  const date = element('p', 'publication-date');
  date.append(element('span', 'citation-label', `${paper.type === 'manuscript' ? 'Record year' : 'Publication year'}: `));
  date.append(document.createTextNode(String(paper.year)));
  if (paper.dateLabel) date.append(document.createTextNode(` · ${paper.dateKind || 'Published'}: ${paper.dateLabel}`));
  entry.append(venue, date);
  if (paper.themes?.length) entry.append(researchThemes(paper.themes));
  if (paper.patentNumber) entry.append(element('p', 'publication-identifier', paper.patentNumber));
  if (paper.previewFigure) {
    entry.classList.add('has-framework');
    const body = element('div', 'publication-body');
    const metadata = element('div', 'publication-metadata');
    [...entry.children].filter(child => child !== titleRow).forEach(child => metadata.append(child));
    const preview = figure(paper.previewFigure);
    preview.classList.add('publication-framework');
    preview.querySelector('button').append(element('span', 'framework-zoom-hint', 'View larger \u2197'));
    body.append(metadata, preview);
    entry.append(body);
  }
  const expansion = element('div', 'publication-expansion');
  expansion.id = `publication-abstract-${paper.slug}`;
  expansion.hidden = true;
  if (paper.abstract) expansion.append(publicationAbstract(paper));
  const toggle = element('button', 'publication-toggle');
  toggle.type = 'button';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', expansion.id);
  toggle.setAttribute('aria-label', `Show abstract for ${paper.title}`);
  const toggleLabel = element('span', '', 'View abstract');
  const icon = element('span', 'publication-toggle-icon');
  icon.setAttribute('aria-hidden', 'true');
  toggle.append(toggleLabel, icon);
  toggle.addEventListener('click', () => {
    const expanded = expansion.hidden;
    expansion.hidden = !expanded;
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.setAttribute('aria-label', `${expanded ? 'Hide' : 'Show'} abstract for ${paper.title}`);
    toggleLabel.textContent = expanded ? 'Hide abstract' : 'View abstract';
    entry.classList.toggle('is-expanded', expanded);
  });
  const cardFooter = element('div', 'publication-card-footer');
  if (paper.abstract) cardFooter.append(toggle);
  cardFooter.append(link(paper.type === 'patent' ? 'Patent details →' : 'Paper details →', `#/publications/${paper.slug}`, 'publication-details-link'));
  entry.append(expansion, cardFooter);
  return entry;
}

const publicationList = document.querySelector('#publication-list');
const publicationSearch = document.querySelector('#publication-search');
const publicationYear = document.querySelector('#publication-year');
const publicationType = document.querySelector('#publication-type');
const publicationCount = document.querySelector('#publication-count');
[...new Set(publications.map(paper => paper.year))].forEach(year => {
  const option = element('option', '', String(year));
  option.value = String(year);
  publicationYear.append(option);
});

function renderPublications() {
  const query = publicationSearch.value.trim().toLocaleLowerCase();
  const matching = publications.filter(paper => {
    const searchable = [paper.title, paper.venue, paper.summary, paper.abstract, paper.patentNumber, paper.doi, paper.citation, paper.status, ...(paper.authors || []), ...(paper.themes || [])].join(' ').toLocaleLowerCase();
    return (!publicationYear.value || paper.year === Number(publicationYear.value)) &&
      (!publicationType.value || paper.type === publicationType.value) && (!query || searchable.includes(query));
  });
  publicationCount.textContent = `${matching.length} ${matching.length === 1 ? 'record' : 'records'} · Newest year first`;
  publicationList.replaceChildren();
  let currentYear;
  let group;
  matching.forEach(paper => {
    if (paper.year !== currentYear) {
      currentYear = paper.year;
      group = element('section', 'publication-year-group');
      const heading = element('h2', 'publication-year-heading', String(currentYear));
      heading.id = `publication-year-${currentYear}`;
      group.setAttribute('aria-labelledby', heading.id);
      if (publicationList.childElementCount) group.append(sectionDivider('arc', true));
      group.append(heading);
      publicationList.append(group);
    }
    group.append(publicationEntry(paper));
  });
  if (!matching.length) {
    const empty = element('div', 'publication-empty');
    empty.append(element('p', '', 'No publications match these filters.'));
    const reset = element('button', 'btn secondary', 'Show all publications');
    reset.type = 'button';
    reset.addEventListener('click', () => {
      publicationSearch.value = publicationYear.value = publicationType.value = '';
      renderPublications();
      publicationSearch.focus();
    });
    empty.append(reset);
    publicationList.append(empty);
  }
  linkKnownMentions(publicationList);
}
document.querySelector('#publication-filters').addEventListener('submit', event => event.preventDefault());
publicationSearch.addEventListener('input', renderPublications);
publicationYear.addEventListener('change', renderPublications);
publicationType.addEventListener('change', renderPublications);
renderPublications();

publications.forEach((paper, index) => {
  const page = element('section', 'page publication-detail');
  page.dataset.route = `/publications/${paper.slug}`;
  page.dataset.description = `${paper.title}. ${paper.venue}. ${paper.year}. ${paper.summary || ''}`;
  page.dataset.parentRoute = '/publications';
  page.hidden = true;
  const heading = element('div', 'page-heading publication-heading');
  heading.append(link('← All publications', '#/publications', 'back-link'));
  const label = element('div', 'publication-label');
  label.append(publicationStatus(paper), element('span', 'publication-date', String(paper.year)));
  if (paper.status) label.append(element('span', 'publication-status', paper.status));
  heading.append(label, element('h1', '', paper.title));
  if (paper.authors?.length) heading.append(publicationAuthors(paper, true));
  const actions = element('div', 'hero-links');
  if (paper.url) actions.append(link(publicationResourceLabel(paper) + ' ↗', paper.url, 'btn'));
  if (paper.project) actions.append(link('Related project →', `#/projects/${paper.project}`, 'btn secondary'));
  if (actions.childElementCount) heading.append(actions);
  page.append(heading);
  const facts = element('dl', 'publication-facts');
  const fact = (name, value) => {
    const row = element('div');
    row.append(element('dt', '', name));
    const detail = element('dd');
    detail.append(typeof value === 'string' ? document.createTextNode(value) : value);
    row.append(detail);
    facts.append(row);
  };
  fact(paper.type === 'preprint' ? 'Archive' : 'Venue', paper.venue || 'Publication venue not supplied');
  fact('Type', publicationTypes[paper.type]);
  fact(paper.type === 'manuscript' ? 'Record year' : 'Publication year', String(paper.year));
  if (paper.dateLabel) fact(paper.dateKind || 'Published', paper.dateLabel);
  if (paper.citation) fact('Citation', paper.citation);
  if (paper.patentNumber) fact('Publication number', paper.patentNumber);
  if (paper.doi) fact('DOI', link(paper.doi, `https://doi.org/${paper.doi}`));
  if (paper.award) fact('Recognition', paper.award);
  page.append(facts);
  if (paper.themes?.length) page.append(researchThemes(paper.themes));
  if (paper.type === 'manuscript') page.append(element('p', 'publication-record-note', `This manuscript was listed in the ${content.publicationRecord} portfolio record. Its current venue, publication date, and public URL have not been supplied.`));
  const abstract = element('div', 'project-section');
  abstract.append(element('h2', '', 'Abstract'));
  abstract.append(paper.abstract ? publicationAbstract(paper) : element('p', 'abstract-unavailable', 'Abstract not yet available here.'));
  page.append(abstract);
  if (paper.description?.length) {
    const description = element('div', 'project-section');
    description.append(element('h2', '', 'About this paper'));
    paper.description.forEach(paragraph => description.append(element('p', '', paragraph)));
    page.append(description);
  }
  (paper.figures || []).forEach(item => page.append(figure(item)));
  (paper.sections || []).forEach(section => {
    const block = element('div', 'project-section');
    block.append(element('h2', '', section.title));
    (section.paragraphs || []).forEach(paragraph => block.append(element('p', '', paragraph)));
    (section.figures || []).forEach(item => block.append(figure(item)));
    page.append(block);
  });
  const pagination = element('nav', 'project-pagination');
  pagination.setAttribute('aria-label', 'Other publications');
  pagination.append(link('All publications', '#/publications'));
  const next = publications[(index + 1) % publications.length];
  pagination.append(link('Next publication →', `#/publications/${next.slug}`));
  page.append(pagination);
  main.insertBefore(page, footer);
});

content.projects.forEach((project, index) => {
  const page = element('section', 'page project-detail');
  page.dataset.route = `/projects/${project.slug}`;
  page.dataset.description = `${project.title}: ${project.summary}`;
  page.dataset.parentRoute = '/projects';
  page.hidden = true;
  const heading = element('div', 'page-heading project-heading');
  heading.append(link('← All research', '#/projects', 'back-link'));
  heading.append(element('p', 'research-meta', project.area), element('h1', '', project.title));
  if (project.publication) heading.append(element('p', 'publication-note', project.publication));
  if (project.links.length) heading.append(resourceLinks(project));
  page.append(heading);
  if (project.themes?.length) page.append(researchThemes(project.themes));
  const overview = element('div', 'project-section');
  overview.append(element('h2', '', 'Overview'), element('p', '', project.overview));
  page.append(overview);
  project.figures.forEach(item => page.append(figure(item)));
  const focus = element('div', 'project-section');
  focus.append(element('h2', '', 'Research focus'));
  const focusList = element('ul', 'focus-list');
  project.focus.forEach(item => focusList.append(element('li', '', item)));
  focus.append(focusList);
  page.append(focus);
  // Detailed contributions, methodology, and results appear when supplied.
  project.sections.forEach(section => {
    const block = element('div', 'project-section');
    block.append(element('h2', '', section.title));
    (section.paragraphs || []).forEach(text => block.append(element('p', '', text)));
    (section.figures || []).forEach(item => block.append(figure(item)));
    page.append(block);
  });
  const related = element('nav', 'project-pagination');
  related.setAttribute('aria-label', 'Other research projects');
  related.append(link('All research', '#/projects'));
  const next = content.projects[(index + 1) % content.projects.length];
  related.append(link(`Next: ${next.title} →`, `#/projects/${next.slug}`));
  page.append(related);
  main.insertBefore(page, footer);
});

if (content.gallery.length) {
  const gallery = element('section', 'page');
  gallery.dataset.route = '/gallery';
  gallery.hidden = true;
  const heading = element('h1', 'sr-only', 'Gallery');
  const grid = element('div', 'gallery-grid');
  content.gallery.forEach(item => grid.append(figure(item)));
  gallery.append(heading, grid);
  main.insertBefore(gallery, footer);
  document.querySelector('#gallery-navigation').hidden = false;
}

const aboutPhotos = content.aboutMoments || [];
if (aboutPhotos.length) {
  const moments = element('section', 'about-moments');
  moments.setAttribute('aria-labelledby', 'about-moments-heading');
  const heading = element('h2', '', 'A few moments along the way');
  heading.id = 'about-moments-heading';
  const strip = element('div', `about-photo-strip${aboutPhotos.length === 1 ? ' single-moment' : ''}`);
  aboutPhotos.forEach(photo => strip.append(figure(photo)));
  moments.append(heading, strip);
  moments.prepend(sectionDivider('double'));
  document.querySelector('.landing-news').after(moments);
}

// List items with a supplied photo show a thumbnail that opens in the image viewer.
document.querySelectorAll('li[data-photo-src]').forEach(item => {
  const photo = figure({src: item.dataset.photoSrc, alt: item.dataset.photoAlt, caption: item.textContent.trim()});
  photo.classList.add('item-photo');
  photo.querySelector('figcaption').remove();
  if (item.dataset.photoPosition) photo.querySelector('img').style.objectPosition = item.dataset.photoPosition;
  const label = element('span', 'item-photo-label');
  label.append(...item.childNodes);
  item.classList.add('has-photo');
  item.append(photo, label);
});

// Talks with an abstract get a "Learn more" toggle, styled like the publication abstracts.
document.querySelectorAll('.talk-entry .talk-abstract').forEach((abstract, index) => {
  const title = abstract.parentElement.querySelector('h3').textContent.trim();
  abstract.id = `talk-abstract-${index + 1}`;
  const toggle = element('button', 'publication-toggle talk-toggle');
  toggle.type = 'button';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', abstract.id);
  toggle.setAttribute('aria-label', `Show abstract for ${title}`);
  const toggleLabel = element('span', '', 'Learn more');
  const icon = element('span', 'publication-toggle-icon');
  icon.setAttribute('aria-hidden', 'true');
  toggle.append(toggleLabel, icon);
  toggle.addEventListener('click', () => {
    const expanded = abstract.hidden;
    abstract.hidden = !expanded;
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.setAttribute('aria-label', `${expanded ? 'Hide' : 'Show'} abstract for ${title}`);
    toggleLabel.textContent = expanded ? 'Show less' : 'Learn more';
  });
  abstract.before(toggle);
});

document.querySelector('.landing-news').before(sectionDivider('sweep'));
document.querySelector('.education-earlier-degrees').before(sectionDivider('arc'));
document.querySelectorAll('#experience .experience-section').forEach((section, index) => {
  if (index) section.before(sectionDivider(index === 1 ? 'wave' : 'double'));
});
['membership-heading', 'volunteering-heading'].forEach((heading, index) => {
  const section = document.querySelector(`[aria-labelledby="${heading}"]`);
  section?.before(sectionDivider(index ? 'sweep' : 'wave', true));
});
document.querySelector('#contact .contact-message-card').after(sectionDivider('sweep', true));

linkKnownMentions(main);

const pages = [...document.querySelectorAll('.page')];
const navigation = [...document.querySelectorAll('.navlink, .footer-page-link')];
const routes = new Map(pages.map(page => [page.dataset.route, page]));
// Routes that open a section of another page, e.g. About lives on Home.
const sectionRoutes = new Map([['/about', '#home-about']]);
// Former pages whose content moved, so old links still land in the right place.
const routeAliases = new Map([['/achievements', '/awards'], ['/reviews', '/services']]);


// Homepage research questions: one at a time, in a new spot each time, away from the slideshow side.
(function heroQuestions() {
  const stage = document.querySelector('#hero-questions');
  const questions = content.heroQuestions || [];
  if (!stage || !questions.length) return;
  const list = document.querySelector('#hero-questions-list');
  if (list) list.replaceChildren(...questions.map(text => element('li', '', text)));
  const wide = [[0, 2], [46, 8], [16, 40], [52, 50], [2, 74], [34, 80]];
  const narrow = [[0, 4], [8, 38], [0, 70]];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const home = document.querySelector('#home');
  let index = 0, lastSlot = -1, timer = null;
  function slots() { return window.matchMedia('(max-width: 700px)').matches ? narrow : wide; }
  function show(text, animate) {
    const places = slots();
    let slot;
    do { slot = Math.floor(Math.random() * places.length); } while (places.length > 1 && slot === lastSlot);
    lastSlot = slot;
    const node = element('p', 'hero-question');
    node.style.left = `${places[slot][0]}%`;
    node.style.top = `${places[slot][1]}%`;
    node.append(element('span', 'hero-question-star', '\u2726'), document.createTextNode(text));
    stage.replaceChildren(...[...stage.children].filter(child => child.classList.contains('is-leaving')), node);
    if (!animate) { node.classList.add('is-visible'); return; }
    requestAnimationFrame(() => requestAnimationFrame(() => node.classList.add('is-visible')));
    setTimeout(() => { node.classList.remove('is-visible'); node.classList.add('is-leaving'); }, 2600);
    setTimeout(() => node.remove(), 3800);
  }
  function tick() {
    if (document.hidden || home.hidden || !home.classList.contains('active')) return;
    show(questions[index % questions.length], true);
    index += 1;
  }
  function start() {
    clearInterval(timer);
    stage.replaceChildren();
    if (reduce.matches) { show(questions[0], false); return; }
    tick();
    timer = setInterval(tick, 3000);
  }
  reduce.addEventListener('change', start);
  start();
})();

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

// Ph.D. photos crossfade beside the doctoral heading; reduced motion keeps the first photo.
const doctoralPhotos = content.doctoralPhotos || [];
const doctoralCard = document.querySelector('.education-feature');
if (doctoralCard && doctoralPhotos.length) {
  const gallery = element('div', 'doctoral-photos');
  gallery.setAttribute('role', 'region');
  gallery.setAttribute('aria-roledescription', 'carousel');
  gallery.setAttribute('aria-label', 'Ph.D. graduation photographs');
  const slides = doctoralPhotos.map((photo, index) => {
    const slide = figure(photo);
    const image = slide.querySelector('img');
    slide.classList.add('doctoral-slide');
    slide.classList.toggle('active', index === 0);
    slide.inert = index !== 0;
    if (index === 0) image.loading = 'eager';
    if (photo.objectPosition) image.style.objectPosition = photo.objectPosition;
    return slide;
  });
  const toggle = element('button', 'doctoral-photos-toggle');
  toggle.type = 'button';
  toggle.hidden = slides.length < 2;
  gallery.append(...slides, toggle);
  doctoralCard.querySelector('.education-institution').after(gallery);
  let index = 0, paused = motionPreference.matches, hovered = false, visible = false, timer;
  function schedule() {
    clearTimeout(timer);
    toggle.textContent = paused ? 'Play photos' : 'Pause photos';
    toggle.setAttribute('aria-pressed', String(paused));
    if (slides.length < 2 || paused || hovered || !visible || document.hidden || !doctoralCard.closest('.page').classList.contains('active')) return;
    timer = setTimeout(() => show(index + 1), 4500);
  }
  function show(position) {
    slides[index].classList.remove('active');
    slides[index].inert = true;
    index = position % slides.length;
    slides[index].classList.add('active');
    slides[index].inert = false;
    schedule();
  }
  toggle.addEventListener('click', () => {paused = !paused; schedule();});
  gallery.addEventListener('pointerenter', event => {if (event.pointerType === 'mouse') {hovered = true; schedule();}});
  gallery.addEventListener('pointerleave', () => {hovered = false; schedule();});
  document.addEventListener('visibilitychange', schedule);
  motionPreference.addEventListener('change', () => {paused = motionPreference.matches; schedule();});
  if ('IntersectionObserver' in window) new IntersectionObserver(entries => {visible = entries[0].isIntersecting; schedule();}).observe(gallery);
  else {visible = true; schedule();}
}

const heroSlideshow = document.querySelector('#hero-slideshow');
const slideshowPhotos = [...(content.slideshow || [])];
if (content.portrait) slideshowPhotos.unshift({...content.portrait, title: 'Dipayan Saha', placeholder: false});
const slideshowState = {index: 0, paused: motionPreference.matches, visible: true, timer: null};
const heroSlides = [];
const slideDots = [];
let slideshowPlay;
let slideshowTitle;
let slideshowCaption;
let slideshowCount;
let slideshowPlaceholder;
let slideshowAnnouncement;

function scheduleHeroSlideshow() {
  clearTimeout(slideshowState.timer);
  slideshowState.timer = null;
  if (!slideshowPlay) return;
  slideshowPlay.textContent = slideshowState.paused ? 'Play slideshow' : 'Pause slideshow';
  slideshowPlay.setAttribute('aria-pressed', String(slideshowState.paused));
  slideshowPlay.hidden = motionPreference.matches || slideshowPhotos.length < 2;
  if (slideshowPhotos.length < 2 || slideshowState.paused || !slideshowState.visible ||
      motionPreference.matches || document.hidden || document.body.dataset.route !== '/') return;
  slideshowState.timer = setTimeout(() => setHeroSlide(slideshowState.index + 1), 5000);
}

function setHeroSlide(index, manual = false) {
  if (!slideshowPhotos.length) return;
  slideshowState.index = (index + slideshowPhotos.length) % slideshowPhotos.length;
  if (manual) slideshowState.paused = true;
  const current = slideshowPhotos[slideshowState.index];
  heroSlides.forEach((slide, position) => {
    const active = position === slideshowState.index;
    slide.classList.toggle('active', active);
    slide.setAttribute('aria-hidden', String(!active));
    slide.inert = !active;
    slideDots[position].setAttribute('aria-pressed', String(active));
  });
  slideshowTitle.textContent = current.title || 'Photograph';
  slideshowCaption.textContent = current.caption || '';
  slideshowCaption.hidden = !current.caption;
  slideshowCount.textContent = `${String(slideshowState.index + 1).padStart(2, '0')} / ${String(slideshowPhotos.length).padStart(2, '0')}`;
  slideshowPlaceholder.hidden = !current.placeholder;
  if (manual) slideshowAnnouncement.textContent = `Photo ${slideshowState.index + 1} of ${slideshowPhotos.length}: ${current.title || current.alt}`;
  scheduleHeroSlideshow();
}

if (slideshowPhotos.length) {
  heroSlideshow.replaceChildren();
  const stage = element('div', 'hero-slides');
  slideshowPhotos.forEach((photo, index) => {
    const slide = element('figure', 'hero-slide');
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', `${index + 1} of ${slideshowPhotos.length}: ${photo.title || photo.alt}`);
    const image = element('img');
    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = index === 0 ? 'eager' : 'lazy';
    image.decoding = 'async';
    image.draggable = false;
    image.width = 1122;
    image.height = 1402;
    if (index === 0) image.fetchPriority = 'high';
    if (photo.objectPosition) image.style.objectPosition = photo.objectPosition;
    slide.append(image);
    stage.append(slide);
    heroSlides.push(slide);
  });
  slideshowPlaceholder = element('span', 'photo-placeholder', 'Placeholder photo');
  const caption = element('div', 'slideshow-caption');
  const captionText = element('div');
  slideshowTitle = element('p', 'slideshow-title');
  slideshowCaption = element('p', 'slideshow-description');
  slideshowCount = element('span', 'slideshow-count');
  captionText.append(slideshowTitle, slideshowCaption);
  caption.append(captionText, slideshowCount);
  const controls = element('div', 'slideshow-controls');
  const dots = element('div', 'slideshow-dots');
  dots.setAttribute('role', 'group');
  dots.setAttribute('aria-label', 'Choose a photograph');
  slideshowPhotos.forEach((photo, index) => {
    const dot = element('button', 'slideshow-dot');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Show photo ${index + 1}: ${photo.title || photo.alt}`);
    dot.addEventListener('click', () => setHeroSlide(index, true));
    dots.append(dot);
    slideDots.push(dot);
  });
  const navigation = element('div', 'slideshow-navigation');
  const previous = element('button', 'slideshow-arrow', '←');
  previous.type = 'button';
  previous.setAttribute('aria-label', 'Previous photograph');
  previous.disabled = slideshowPhotos.length < 2;
  previous.addEventListener('click', () => setHeroSlide(slideshowState.index - 1, true));
  slideshowPlay = element('button', 'slideshow-play', 'Pause slideshow');
  slideshowPlay.type = 'button';
  slideshowPlay.addEventListener('click', () => {
    slideshowState.paused = !slideshowState.paused;
    scheduleHeroSlideshow();
  });
  const next = element('button', 'slideshow-arrow', '→');
  next.type = 'button';
  next.setAttribute('aria-label', 'Next photograph');
  next.disabled = slideshowPhotos.length < 2;
  next.addEventListener('click', () => setHeroSlide(slideshowState.index + 1, true));
  navigation.append(previous, slideshowPlay, next);
  controls.append(dots, navigation);
  slideshowAnnouncement = element('p', 'sr-only');
  slideshowAnnouncement.setAttribute('role', 'status');
  slideshowAnnouncement.setAttribute('aria-live', 'polite');
  heroSlideshow.append(stage, slideshowPlaceholder, caption, controls, slideshowAnnouncement);
  heroSlideshow.addEventListener('focusin', event => {
    if (!heroSlideshow.contains(event.relatedTarget)) {
      slideshowState.paused = true;
      scheduleHeroSlideshow();
    }
  });
  heroSlideshow.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      setHeroSlide(slideshowState.index + (event.key === 'ArrowRight' ? 1 : -1), true);
    }
  });
  let touchStart;
  const heroSurface = heroSlideshow.closest('.landing-hero');
  heroSurface.addEventListener('pointerdown', event => {if (event.pointerType !== 'mouse' && !event.target.closest('a,button')) touchStart = event.clientX;});
  heroSurface.addEventListener('pointerup', event => {
    if (touchStart !== undefined && Math.abs(event.clientX - touchStart) > 50) setHeroSlide(slideshowState.index + (event.clientX < touchStart ? 1 : -1), true);
    touchStart = undefined;
  });
  heroSurface.addEventListener('pointercancel', () => {touchStart = undefined;});
  if ('IntersectionObserver' in window) new IntersectionObserver(entries => {
    slideshowState.visible = entries[0].isIntersecting;
    scheduleHeroSlideshow();
  }).observe(heroSlideshow);
  motionPreference.addEventListener('change', () => {slideshowState.paused = true; scheduleHeroSlideshow();});
  document.addEventListener('visibilitychange', scheduleHeroSlideshow);
  setHeroSlide(0);
} else {
  heroSlideshow.hidden = true;
  document.querySelector('.landing-hero').classList.add('without-slideshow');
}

// Award photographs have their own sequence, independent of the homepage.
const awardMoments = document.querySelector('#award-moments');
const awardPhotos = content.awardMoments || [];
if (awardMoments && awardPhotos.length) {
  awardMoments.setAttribute('aria-roledescription', 'carousel');
  const stage = element('figure', 'award-moment');
  const enlarge = element('button', 'award-moment-photo');
  enlarge.type = 'button';
  const image = element('img');
  image.decoding = 'async';
  enlarge.append(image, element('span', 'award-photo-hint', 'View photo \u2197'));
  const caption = element('figcaption', 'award-moment-caption');
  const year = element('span', 'award-moment-year');
  const title = element('h2');
  const description = element('p');
  caption.append(year, title, description);
  stage.append(enlarge, caption);
  const controls = element('div', 'award-moments-controls');
  controls.hidden = awardPhotos.length < 2;
  const counter = element('span', 'award-moments-count');
  const navigation = element('div', 'slideshow-navigation');
  const previous = element('button', 'slideshow-arrow', '\u2190');
  const play = element('button', 'slideshow-play');
  const next = element('button', 'slideshow-arrow', '\u2192');
  [previous, play, next].forEach(button => {button.type = 'button';});
  previous.setAttribute('aria-label', 'Previous award photo');
  next.setAttribute('aria-label', 'Next award photo');
  navigation.append(previous, play, next);
  controls.append(counter, navigation);
  const announcement = element('p', 'sr-only');
  announcement.setAttribute('role', 'status');
  awardMoments.replaceChildren(stage, controls, announcement);
  let index = 0, paused = motionPreference.matches, hovered = false, visible = false, timer;
  function schedule() {
    clearTimeout(timer);
    play.textContent = paused ? 'Play slideshow' : 'Pause slideshow';
    play.setAttribute('aria-pressed', String(paused));
    if (awardPhotos.length < 2 || paused || hovered || !visible || document.hidden || !awardMoments.closest('.page').classList.contains('active') || awardMoments.contains(document.activeElement)) return;
    timer = setTimeout(() => show(index + 1), 6500);
  }
  function show(position, manual = false) {
    index = (position + awardPhotos.length) % awardPhotos.length;
    const photo = awardPhotos[index];
    if (manual) paused = true;
    image.src = photo.src;
    image.alt = photo.alt;
    image.style.objectPosition = photo.objectPosition || 'center';
    title.textContent = photo.title;
    description.textContent = photo.caption || '';
    description.hidden = !photo.caption;
    year.textContent = photo.year || '';
    year.hidden = !photo.year;
    counter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(awardPhotos.length).padStart(2, '0')}`;
    enlarge.setAttribute('aria-label', `View full photo: ${photo.title}`);
    if (manual) announcement.textContent = `Photo ${index + 1} of ${awardPhotos.length}: ${photo.title}`;
    schedule();
  }
  enlarge.addEventListener('click', () => {
    const photo = awardPhotos[index];
    paused = true;
    schedule();
    viewerImage.src = photo.src;
    viewerImage.alt = photo.alt;
    viewerTitle.textContent = photo.title;
    viewerCaption.textContent = [photo.year, photo.caption].filter(Boolean).join(' \u00b7 ');
    viewerCaption.hidden = !viewerCaption.textContent;
    openImageViewer();
  });
  previous.addEventListener('click', () => show(index - 1, true));
  next.addEventListener('click', () => show(index + 1, true));
  play.addEventListener('click', () => {paused = !paused; schedule();});
  awardMoments.addEventListener('pointerenter', event => {if (event.pointerType === 'mouse') {hovered = true; schedule();}});
  awardMoments.addEventListener('pointerleave', () => {hovered = false; schedule();});
  awardMoments.addEventListener('focusin', schedule);
  awardMoments.addEventListener('focusout', () => setTimeout(schedule, 0));
  awardMoments.addEventListener('keydown', event => {
    if (awardPhotos.length > 1 && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault();
      show(index + (event.key === 'ArrowRight' ? 1 : -1), true);
    }
  });
  if ('IntersectionObserver' in window) new IntersectionObserver(entries => {visible = entries[0].isIntersecting; schedule();}).observe(awardMoments);
  else visible = true;
  motionPreference.addEventListener('change', () => {paused = true; schedule();});
  document.addEventListener('visibilitychange', schedule);
  window.addEventListener('hashchange', schedule);
  show(0);
} else if (awardMoments) awardMoments.hidden = true;

const newsPanel = document.querySelector('.news-panel');
const newsViewport = newsPanel.querySelector('.news-viewport');
const newsList = newsPanel.querySelector('.news-list');
if (content.news?.length) {
  // Only the six newest updates are shown.
  const updates = [...content.news].sort((first, second) => second.date.localeCompare(first.date)).slice(0, 6);
  newsList.replaceChildren(...updates.map(update => {
    const item = element('li');
    const date = element('time', '', update.dateLabel);
    date.dateTime = update.date;
    const message = element('p');
    if (update.tag) message.append(element('span', 'news-tag', update.tag));
    message.append(element('span', 'news-text', update.text));
    if (update.links?.length) {
      const links = element('span', 'news-links');
      update.links.forEach(resource => links.append(link(resource.label + ' \u2192', resource.href)));
      message.append(links);
    }
    item.append(date, message);
    return item;
  }));
  const years = updates.map(update => Number(update.date.slice(0, 4)));
  const newest = Math.max(...years), oldest = Math.min(...years);
  newsPanel.querySelector('.news-period').textContent = newest === oldest ? String(newest) : `${oldest}\u2013${newest}`;
}
linkKnownMentions(newsList);

const newsTrack = element('div', 'news-track');
newsList.replaceWith(newsTrack);
// A hidden copy follows the list, so the ticker can move past the last update and restart seamlessly.
const newsClone = newsList.cloneNode(true);
newsClone.classList.add('news-clone');
newsClone.setAttribute('aria-hidden', 'true');
newsClone.querySelectorAll('a').forEach(anchor => anchor.tabIndex = -1);
newsTrack.append(newsList, newsClone);
const newsRows = 4;
let newsIndex = 0;
newsPanel.classList.add('is-enhanced');
const pauseNews = newsPanel.querySelector('.news-toggle');
const expandNews = newsPanel.querySelector('.news-expand');
// Expanding and pausing only matter when there are more updates than fit in the window.
expandNews.hidden = newsList.children.length <= newsRows;

function updateNewsMotion() {
  pauseNews.hidden = motionPreference.matches || newsList.children.length <= newsRows;
  pauseNews.disabled = newsPanel.dataset.expanded === 'true';
  if (motionPreference.matches || newsPanel.dataset.expanded === 'true') resetNews();
  else moveNews(newsIndex, false);
}

function newsOffset(index) {
  return index < newsList.children.length ? newsList.children[index].offsetTop : newsClone.offsetTop;
}
// The window fits exactly the four updates starting at `index`, so no fifth row peeks in.
function newsWindowHeight(index) {
  const items = [...newsList.children];
  if (!items.length || newsList.offsetHeight === 0) return null;
  const rows = Math.min(newsRows, items.length);
  return Array.from({length: rows}, (_, offset) => items[(index + offset) % items.length].offsetHeight)
    .reduce((total, height) => total + height, 0);
}
function moveNews(index, animate) {
  newsIndex = index;
  const easing = animate ? '.9s cubic-bezier(.45,0,.2,1)' : '0s';
  newsTrack.style.transition = `transform ${easing}`;
  newsTrack.style.transform = `translateY(-${newsOffset(index)}px)`;
  const height = newsWindowHeight(index % Math.max(1, newsList.children.length));
  if (height) {
    newsViewport.style.transition = `height ${easing}`;
    newsPanel.style.setProperty('--news-window-height', `${Math.ceil(height)}px`);
  }
}
function resetNews() {
  newsIndex = 0;
  newsTrack.style.transition = 'none';
  newsTrack.style.transform = '';
  const height = newsWindowHeight(0);
  if (height) newsPanel.style.setProperty('--news-window-height', `${Math.ceil(height)}px`);
}
// Step up one update at a time; after the last one, the copy's first row lines up with the
// original first row, so the list jumps back to the start without a visible change.
function restartNewsIfPastEnd() {
  if (newsIndex >= newsList.children.length) moveNews(0, false);
}
newsTrack.addEventListener('transitionend', event => {
  if (event.target === newsTrack) restartNewsIfPastEnd();
});
setInterval(() => {
  const idle = newsPanel.dataset.paused === 'true' || newsPanel.dataset.expanded === 'true'
    || newsPanel.dataset.visible === 'false' || motionPreference.matches || document.hidden
    || newsViewport.contains(document.activeElement)
    || !newsPanel.closest('.page')?.classList.contains('active');
  if (!idle && newsList.children.length > newsRows) {
    moveNews(newsIndex + 1, true);
    // Fallback in case transitionend does not fire (e.g. the tab was backgrounded mid-move).
    setTimeout(restartNewsIfPastEnd, 1000);
  }
}, 4500);

pauseNews.addEventListener('click', () => {
  const paused = newsPanel.dataset.paused !== 'true';
  newsPanel.dataset.paused = String(paused);
  pauseNews.setAttribute('aria-pressed', String(paused));
  pauseNews.textContent = paused ? 'Play news' : 'Pause news';
});
expandNews.addEventListener('click', () => {
  const expanded = newsPanel.dataset.expanded !== 'true';
  newsPanel.dataset.expanded = String(expanded);
  expandNews.setAttribute('aria-expanded', String(expanded));
  expandNews.textContent = expanded ? 'Show less news ↑' : 'Show all news ↓';
  updateNewsMotion();
});
new ResizeObserver(updateNewsMotion).observe(newsList);
window.addEventListener('resize', updateNewsMotion);
document.fonts?.ready.then(updateNewsMotion);
motionPreference.addEventListener('change', updateNewsMotion);
updateNewsMotion();

if ('IntersectionObserver' in window) {
  const newsVisibility = new IntersectionObserver(entries => {
    newsPanel.dataset.visible = String(entries[0].isIntersecting);
  });
  newsVisibility.observe(newsPanel);

  const reveals = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('reveal-pending');
        entry.target.classList.add('reveal-visible');
        reveals.unobserve(entry.target);
      }
    });
  }, {threshold: 0.08});
  document.querySelectorAll('.home-overview,.research-entry,.publication-entry,.career-entry,.education-feature,.education-degree,.service-card,.about-layout,.about-moments,.award-moments,.contact-strip,.contact-message-card').forEach(node => {
    if (!motionPreference.matches) node.classList.add('reveal-pending');
    reveals.observe(node);
  });
  document.addEventListener('focusin', event => {
    const section = event.target.closest('.reveal-pending');
    if (section) {
      section.classList.remove('reveal-pending');
      section.classList.add('reveal-visible');
      reveals.unobserve(section);
    }
  });
  motionPreference.addEventListener('change', event => {
    if (!event.matches) return;
    reveals.disconnect();
    document.querySelectorAll('.reveal-pending').forEach(node => node.classList.remove('reveal-pending'));
  });
}

function showRoute(moveFocus = false) {
  const hashRoute = location.hash.slice(1) || '/';
  const requested = routeAliases.get(hashRoute) || hashRoute;
  const section = sectionRoutes.has(requested) ? document.querySelector(sectionRoutes.get(requested)) : null;
  const route = routes.has(requested) ? requested : '/';
  const current = routes.get(route);
  if (route === '/contact') prepareContactCaptcha();
  document.body.dataset.route = route;
  document.body.classList.add('site-theme');
  document.body.classList.toggle('education-view', route === '/education');
  scheduleHeroSlideshow();
  pages.forEach(page => {
    page.hidden = page !== current;
    page.classList.toggle('active', page === current);
  });
  const navigationRoute = section ? requested : current.dataset.parentRoute || route;
  navigation.forEach(anchor => {
    const active = anchor.getAttribute('href') === `#${navigationRoute}`;
    anchor.classList.toggle('active', active);
    if (active) anchor.setAttribute('aria-current', route === navigationRoute ? 'page' : 'location');
    else anchor.removeAttribute('aria-current');
  });
  const heading = section ? section.querySelector('h2') : current.querySelector('h1');
  document.title = `${section ? 'About' : route === '/' ? 'Home' : heading.textContent} | Dipayan Saha — AI & Hardware Security`;
  const rawDescription = current.dataset.description || current.querySelector('.page-heading p')?.textContent || 'Research, publications, and professional activities of Dipayan Saha.';
  const description = rawDescription.replace(/\s+/g, ' ').trim();
  const previewDescription = description.length > 180 ? description.slice(0, 177).replace(/\s+\S*$/, '') + '...' : description;
  document.querySelector('meta[name="description"]').content = previewDescription;
  document.querySelector('meta[property="og:description"]').content = previewDescription;
  document.querySelector('meta[name="twitter:description"]').content = previewDescription;
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelector('meta[name="twitter:title"]').content = document.title;
  sidebar.classList.remove('menu-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  if (section) section.scrollIntoView();
  else window.scrollTo(0, 0);
  if (viewer.open) viewer.close();
  if (moveFocus) {
    heading.setAttribute('tabindex', '-1');
    heading.focus({preventScroll: true});
  }
}

menuToggle.addEventListener('click', () => {
  const expanded = sidebar.classList.toggle('menu-open');
  menuToggle.setAttribute('aria-expanded', String(expanded));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && sidebar.classList.contains('menu-open')) {
    sidebar.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.focus();
  }
});
document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
document.querySelectorAll('[data-scroll-to]').forEach(button => {
  button.addEventListener('click', () => {
    const section = document.getElementById(button.dataset.scrollTo);
    const heading = section.querySelector('h2');
    section.scrollIntoView({behavior: motionPreference.matches ? 'auto' : 'smooth', block: 'start'});
    heading.setAttribute('tabindex', '-1');
    heading.focus({preventScroll: true});
  });
});
document.addEventListener('click', event => {
  const anchor = event.target.closest('a[href^="#/"]');
  if (anchor && (anchor.hash === location.hash || (anchor.hash === '#/' && !location.hash))) showRoute(true);
});
window.addEventListener('hashchange', () => showRoute(true));
showRoute();

// Close the mobile menu when a visitor tabs away from it.
sidebar.addEventListener('focusout', event => {
  if (event.relatedTarget && !sidebar.contains(event.relatedTarget)) {
    sidebar.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});
