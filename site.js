(() => {
  'use strict';

  const cfg = window.PRISM_CONFIG || {
    brandName: 'Prism AI',
    contactEmail: 'shuliuxuan@gmail.com',
    formSubmitEndpoint: 'https://formsubmit.co/ajax/shuliuxuan@gmail.com',
    checkoutLinks: {}
  };

  const products = [
    {
      id: 'rank',
      group: 'growth',
      category: 'SEO & AI Search (GEO)',
      name: 'PrismRank',
      accent: '#215dd9',
      headline: 'Rank on Google. Get cited by AI answers.',
      summary: 'Discover commercial search intent, run technical SEO & GEO audits, publish structured briefs, and track brand citations across ChatGPT, Perplexity, and Google.',
      description: 'PrismRank is an end-to-end SEO and Generative Engine Optimization (GEO) workbench built for global websites competing in both classic search results and AI-generated answers.'
    },
    {
      id: 'ads',
      group: 'growth',
      category: 'Ad Attribution',
      name: 'PrismAds',
      accent: '#0068b7',
      headline: 'Pay for qualified buyers—not vanity form fills.',
      summary: 'Connect Google, Meta, and TikTok ad spend directly to sales-verified qualified leads so you scale the channels that actually close.',
      description: 'PrismAds matches raw campaign spend against sales-verified qualified leads. Toggle between raw form fills and qualified pipeline below to see how true channel CAC shifts.'
    },
    {
      id: 'pick',
      group: 'growth',
      category: 'Product & Margin Intel',
      name: 'PrismPick',
      accent: '#b04e06',
      headline: 'Spot breakout SKUs. Verify factory unit margins.',
      summary: 'Track fast-rising US marketplace winners, compare spec-matched supplier quotes, and stress-test landed unit economics in seconds.',
      description: 'PrismPick links marketplace velocity signals with verified factory quotes and landed cost calculators so cross-border sellers validate net profit before placing an MOQ.'
    },
    {
      id: 'frame',
      group: 'creative',
      category: 'AI Motion Editor',
      name: 'QFrame',
      accent: '#bc2a57',
      headline: 'Click any object in frame. Edit motion in plain English.',
      summary: 'Select titles, layers, or scenes directly on canvas, describe the look or keyframe change in natural language, and preview live.',
      description: 'QFrame combines direct on-canvas object selection with natural-language motion and color commands. Test live prompt presets and scrub the multi-layer timeline below.'
    },
    {
      id: 'desk',
      group: 'creative',
      category: 'Multi-Channel Studio',
      name: 'PrismDesk',
      accent: '#6044ce',
      headline: 'One master video. Native cuts for YouTube, Reels & TikTok.',
      summary: 'Reframe aspect ratios, hooks, cover typography, and descriptions for every global social video platform from a single workspace.',
      description: 'PrismDesk keeps scripting, aspect-ratio reframing, thumbnail text, and channel packaging in one studio. Switch target platforms below to preview adaptive framing.'
    },
    {
      id: 'leads',
      group: 'growth',
      category: 'Social Intent Mining',
      name: 'PrismLeads',
      accent: '#047755',
      headline: 'Find high-intent buyers inside public comment streams.',
      summary: 'Filter thousands of comments across TikTok, Reddit, YouTube, and Instagram to isolate people actively asking for pricing and availability.',
      description: 'PrismLeads classifies noisy social comment threads into active buying inquiries versus early pain-point signals—linking straight back to the original post.'
    },
    {
      id: 'brief',
      group: 'creative',
      category: 'Daily Creator Intel',
      name: 'PrismBrief',
      accent: '#344cc4',
      headline: 'Turn GitHub, Hacker News & YouTube signals into your next hit.',
      summary: 'Automated morning and evening intelligence digests delivered to Obsidian and PrismDesk with ready-to-shoot creator angles.',
      description: 'PrismBrief monitors GitHub releases, Hacker News discussions, and creator channels twice daily, distilling breakout tech stories into concrete video hooks.'
    }
  ];

  const byId = new Map(products.map(p => [p.id, p]));
  const $ = selector => document.querySelector(selector);
  const $$ = selector => Array.from(document.querySelectorAll(selector));
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 760px)');
  const dock = $('.dock');
  const pager = $('.pager');
  const cards = $('#cards');
  const modal = $('#experience');
  const iconPath = id => 'assets/' + id + '.webp';
  const icon = product => '<img src="' + iconPath(product.id) + '" alt="' + product.name + ' icon" draggable="false" width="720" height="720">';
  const arrangement = ['ads', 'pick', 'rank', 'frame', 'desk', 'leads', 'brief'];
  const tilt = [-16, -8, -11, 1, 10, 12, 17];
  let focused = 3;
  let activeModalProductId = 'rank';
  let annualBilling = true;

  // Render Hero 7-App Interactive Dock
  arrangement.forEach((id, i) => {
    const product = byId.get(id);
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'app';
    item.dataset.open = id;
    item.setAttribute('aria-label', 'Launch interactive demo for ' + product.name);
    item.setAttribute('aria-haspopup', 'dialog');
    item.style.cssText = '--pos:' + (i - 3) + ';--level:' + Math.abs(i - 3) + ';--tilt:' + tilt[i] + 'deg;--accent:' + product.accent;
    item.innerHTML = '<span class="lift"><span class="float">' + icon(product) +
      '</span><span class="label">' + product.name + '</span></span>';
    dock.append(item);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', 'Focus ' + product.name);
    dot.addEventListener('click', () => center(i, !still.matches));
    pager.append(dot);
  });

  const apps = Array.from(dock.children);
  function mark(i) {
    focused = i;
    apps.forEach((app, j) => {
      app.classList.toggle('selected', j === i);
      pager.children[j].setAttribute('aria-pressed', i === j);
    });
  }
  function center(index, smoothly) {
    mark(index);
    if (!compact.matches) return;
    const item = apps[index];
    const left = item.offsetLeft - (dock.clientWidth - item.offsetWidth) / 2;
    dock.scrollTo({left, behavior: smoothly ? 'smooth' : 'instant'});
  }
  dock.addEventListener('scroll', () => {
    if (!compact.matches) return;
    const middle = dock.scrollLeft + dock.clientWidth / 2;
    const closest = apps.reduce((nearest, el, i) =>
      Math.abs(el.offsetLeft + el.offsetWidth / 2 - middle) <
      Math.abs(apps[nearest].offsetLeft + apps[nearest].offsetWidth / 2 - middle) ? i : nearest, 0);
    if (focused !== closest) mark(closest);
  }, {passive: true});
  dock.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const next = (apps.indexOf(event.target) + (event.key === 'ArrowRight' ? 1 : -1) + apps.length) % apps.length;
    apps[next].focus({preventScroll: true});
    center(next, !still.matches);
  });
  center(focused, false);
  window.addEventListener('resize', () => center(focused, false));

  // Render Product Bento Grid
  const view = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('visible');
      view.unobserve(entry.target);
    }
  }, {threshold: 0.06});

  function renderCards(group) {
    const list = products.filter(p => group === 'all' || p.group === group);
    for (const child of cards.children) view.unobserve(child);
    cards.replaceChildren();
    list.forEach((product, index) => {
      const tile = document.createElement('article');
      tile.className = 'tile tile-' + product.id;
      if (index === 0 && list.length % 2 === 1) tile.classList.add('wide');
      tile.style.setProperty('--accent', product.accent);
      tile.innerHTML =
        '<div class="copy">' +
          '<div class="copy-top"><h3>' + icon(product) + product.name + '</h3><span class="cat-tag">' + product.category + '</span></div>' +
          '<p class="headline">' + product.headline + '</p>' +
          '<p class="summary">' + product.summary + '</p>' +
        '</div>' +
        '<div class="art" aria-hidden="true"></div>' +
        '<button type="button" class="open-card" aria-haspopup="dialog" data-open="' + product.id + '" aria-label="Open interactive sandbox for ' + product.name + '">' +
          '<span class="demo-pill">Interactive Demo →</span>' +
        '</button>';
      tile.querySelector('.art').append($('#art-' + product.id).content.cloneNode(true));
      cards.append(tile);
      view.observe(tile);
    });
    $('#results').textContent = 'Showing ' + list.length + ' products';
  }

  $('.filters').addEventListener('click', event => {
    const target = event.target.closest('[data-group]');
    if (!target || target.getAttribute('aria-pressed') === 'true') return;
    for (const button of $('.filters').children) button.setAttribute('aria-pressed', button === target);
    renderCards(target.dataset.group);
  });
  renderCards('all');

  // Interactive Sandbox Modal & Hash Routing
  let dispose;
  function route() {
    const slug = location.hash.slice(1).toLowerCase();
    const product = products.find(p => p.name.toLowerCase() === slug);
    if (!product) {
      if (modal.open) modal.close();
      return;
    }
    activeModalProductId = product.id;
    dispose?.();
    modal.style.setProperty('--accent', product.accent);
    $('#product-title').textContent = product.name;
    $('.identity img').src = iconPath(product.id);
    $('.identity img').alt = product.name + ' icon';
    $('#description').textContent = product.description;
    $('#modal-cta-label').textContent = 'Want to run ' + product.name + ' on your own workflow?';
    $('#modal-trial-btn').textContent = 'Request Free Trial for ' + product.name + ' →';
    dispose = window.mountDemo($('#demo'), product.id);
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
  }

  document.addEventListener('click', event => {
    const target = event.target.closest('[data-open]');
    if (!target || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const prod = byId.get(target.dataset.open);
    if (!prod) return;
    history.pushState({product: prod.id}, '', '#' + prod.name.toLowerCase());
    route();
  });

  function dismissModal() {
    if (history.state?.product) history.back();
    else {
      history.replaceState(null, '', location.pathname + location.search);
      modal.close();
    }
  }
  modal.addEventListener('cancel', event => { event.preventDefault(); dismissModal(); });
  modal.addEventListener('click', event => {
    if (event.target === modal || event.target.closest('.close')) dismissModal();
  });
  modal.addEventListener('close', () => {
    if (!modal.open) { dispose?.(); dispose = null; }
  });
  window.addEventListener('hashchange', route);
  route();

  // Modal bottom CTA -> Pre-select that product in Lead Capture Form
  $('#modal-trial-btn').addEventListener('click', () => {
    const targetId = activeModalProductId;
    history.replaceState(null, '', location.pathname + location.search);
    modal.close();
    selectProductsInForm([targetId], false);
    $('#get-access').scrollIntoView({behavior: still.matches ? 'instant' : 'smooth'});
    setTimeout(() => $('#lead-name')?.focus({preventScroll: true}), 350);
  });

  // Pricing Billing Toggle (Monthly vs Annual -20%)
  function updatePricingUI() {
    $$('[data-billing]').forEach(btn => {
      btn.setAttribute('aria-pressed', (btn.dataset.billing === 'annual') === annualBilling);
    });
    $('#price-single').textContent = annualBilling ? '$15' : '$19';
    $('#period-single').textContent = annualBilling ? '/ mo · billed annually' : '/ month';
    $('#price-suite').textContent = annualBilling ? '$39' : '$49';
    $('#period-suite').textContent = annualBilling ? '/ mo · billed annually' : '/ month';
  }
  $('.billing-toggle').addEventListener('click', event => {
    const btn = event.target.closest('[data-billing]');
    if (!btn) return;
    annualBilling = btn.dataset.billing === 'annual';
    updatePricingUI();
  });
  updatePricingUI();

  // Pricing Plan CTAs -> Checkout URL (if configured) or Pre-filled Access Form
  $$('[data-plan-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.planAction;
      const links = cfg.checkoutLinks || {};
      let checkoutUrl = '';
      if (action === 'starter') checkoutUrl = links.starter;
      if (action === 'single') checkoutUrl = annualBilling ? links.singleAnnual : links.singleMonthly;
      if (action === 'suite') checkoutUrl = annualBilling ? links.suiteAnnual : links.suiteMonthly;

      if (checkoutUrl) {
        window.open(checkoutUrl, '_blank', 'noopener');
        return;
      }

      const planSelect = $('#lead-plan');
      if (action === 'starter') {
        planSelect.value = '14-Day Free Trial ($0)';
      } else if (action === 'single') {
        planSelect.value = annualBilling ? 'Single App Pro ($15/mo Annual)' : 'Single App Pro ($19/mo Monthly)';
      } else if (action === 'suite') {
        planSelect.value = annualBilling ? 'Prism Full Suite — All 7 Apps ($39/mo Annual)' : 'Prism Full Suite — All 7 Apps ($49/mo Monthly)';
        selectProductsInForm(products.map(p => p.id), true);
      } else if (action === 'custom') {
        planSelect.value = 'Team / Custom Enterprise Deployment';
        selectProductsInForm(products.map(p => p.id), true);
      }

      $('#get-access').scrollIntoView({behavior: still.matches ? 'instant' : 'smooth'});
      setTimeout(() => $('#lead-name')?.focus({preventScroll: true}), 350);
    });
  });

  // Render Multi-Product Selector Pills in Lead Capture Form
  const pillsRoot = $('#product-pills');
  products.forEach((product, idx) => {
    const label = document.createElement('label');
    label.className = 'prod-pill';
    const checked = idx === 0 || product.id === 'frame' ? ' checked' : '';
    label.innerHTML =
      '<input type="checkbox" name="products" value="' + product.name + '" data-prod-id="' + product.id + '"' + checked + '>' +
      '<span>' + product.name + '</span>';
    pillsRoot.append(label);
  });

  function selectProductsInForm(ids, replaceAll = false) {
    const boxes = $$('#product-pills input[type="checkbox"]');
    boxes.forEach(box => {
      if (replaceAll) box.checked = ids.includes(box.dataset.prodId);
      else if (ids.includes(box.dataset.prodId)) box.checked = true;
    });
    syncSelectAllLabel();
  }

  const selectAllBtn = $('#select-all-products');
  function syncSelectAllLabel() {
    const boxes = $$('#product-pills input[type="checkbox"]');
    const allChecked = boxes.every(b => b.checked);
    selectAllBtn.textContent = allChecked ? 'Clear Selection' : 'Select All 7 Apps';
  }
  pillsRoot.addEventListener('change', syncSelectAllLabel);
  selectAllBtn.addEventListener('click', () => {
    const boxes = $$('#product-pills input[type="checkbox"]');
    const allChecked = boxes.every(b => b.checked);
    boxes.forEach(b => { b.checked = !allChecked; });
    syncSelectAllLabel();
  });
  syncSelectAllLabel();

  // Direct Email Copy Button
  $$('[data-copy-email]').forEach(btn => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(cfg.contactEmail);
        const orig = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = orig; }, 2000);
      } catch {
        window.location.href = 'mailto:' + cfg.contactEmail;
      }
    });
  });

  // Zero-Backend Dual-Delivery Lead Form Submission
  const form = $('#access-form');
  const statusBox = $('#form-status');
  const submitBtn = $('#submit-btn');

  function buildMailSummary(fields) {
    return [
      'Hi Prism AI Team,',
      '',
      'I would like to request access / onboarding details:',
      '• Name: ' + fields.name,
      '• Email: ' + fields.email,
      '• Plan: ' + fields.plan,
      '• Products: ' + fields.products.join(', '),
      fields.website ? '• Website / Channel: ' + fields.website : null,
      fields.goal ? '• Primary Use Case: ' + fields.goal : null,
      '',
      'Thanks!'
    ].filter(line => line !== null).join('\n');
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (form.querySelector('[name="_honey"]').value) return;

    const selected = $$('#product-pills input:checked').map(i => i.value);
    if (selected.length === 0) {
      statusBox.hidden = false;
      statusBox.className = 'form-status is-fallback';
      statusBox.innerHTML = '<strong>Please select at least one product above</strong>Pick the tool(s) you want to evaluate so we can send the right trial build and setup guide.';
      return;
    }

    const fields = {
      name: $('#lead-name').value.trim(),
      email: $('#lead-email').value.trim(),
      plan: $('#lead-plan').value,
      website: $('#lead-website').value.trim(),
      goal: $('#lead-goal').value.trim(),
      products: selected
    };

    const subject = '[Prism AI Access] ' + fields.plan + ' — ' + fields.products.join(', ');
    const summaryText = buildMailSummary(fields);
    const mailtoHref = 'mailto:' + encodeURIComponent(cfg.contactEmail) +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(summaryText);

    submitBtn.disabled = true;
    const origLabel = submitBtn.textContent;
    submitBtn.textContent = 'Submitting Request...';

    let deliveredViaAjax = false;
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 8500);
      const res = await fetch(cfg.formSubmitEndpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/json', 'Accept': 'application/json'},
        signal: controller.signal,
        body: JSON.stringify({
          _subject: subject,
          _template: 'table',
          _captcha: 'false',
          Name: fields.name,
          Email: fields.email,
          replyto: fields.email,
          Plan: fields.plan,
          Selected_Products: fields.products.join(', '),
          Website_or_Channel: fields.website || 'Not provided',
          Primary_Use_Case: fields.goal || 'Not provided',
          Submitted_At: new Date().toISOString()
        })
      });
      clearTimeout(timer);
      const data = await res.json().catch(() => ({}));
      deliveredViaAjax = res.ok && (data.success === true || data.success === 'true');
    } catch {
      deliveredViaAjax = false;
    }

    submitBtn.disabled = false;
    submitBtn.textContent = origLabel;
    statusBox.hidden = false;

    if (deliveredViaAjax) {
      statusBox.className = 'form-status';
      statusBox.innerHTML =
        '<strong>Request received! Check ' + escapeHtml(fields.email) + ' within 24 hours.</strong>' +
        'Your trial & onboarding request for <b>' + escapeHtml(fields.products.join(', ')) + '</b> has been sent to our team (' + escapeHtml(cfg.contactEmail) + ').' +
        '<div class="fallback-actions">' +
          '<a class="fb-secondary" href="' + mailtoHref + '">Send a Copy via Email App</a>' +
          '<button type="button" class="fb-secondary" id="copy-inquiry-btn">Copy Request Details</button>' +
        '</div>';
      form.reset();
      selectProductsInForm(['rank', 'frame'], true);
    } else {
      statusBox.className = 'form-status is-fallback';
      statusBox.innerHTML =
        '<strong>Ready to send direct to ' + escapeHtml(cfg.contactEmail) + '</strong>' +
        'Your request details are formatted and ready. Click below to send directly via your email client in one click, or copy the message:' +
        '<div class="fallback-actions">' +
          '<a class="fb-primary" href="' + mailtoHref + '">Open Pre-Filled Email →</a>' +
          '<button type="button" class="fb-secondary" id="copy-inquiry-btn">Copy Message & Email</button>' +
        '</div>';
    }

    $('#copy-inquiry-btn')?.addEventListener('click', async e => {
      const btn = e.currentTarget;
      try {
        await navigator.clipboard.writeText('To: ' + cfg.contactEmail + '\nSubject: ' + subject + '\n\n' + summaryText);
        btn.textContent = 'Copied to Clipboard!';
      } catch {
        btn.textContent = cfg.contactEmail;
      }
    });
  });

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // Legal & Payment-Gateway KYC Compliance Dialog
  const legalModal = $('#legal-modal');
  const legalContent = {
    privacy: `
      <h3>Privacy Policy</h3>
      <p><strong>Effective Date:</strong> December 2026 · <strong>Controller:</strong> Prism AI Studio (${cfg.contactEmail})</p>
      <p>Prism AI builds local-first and cloud-assisted software workbenches. We collect only the contact and workflow details you voluntarily submit through our access request form or direct email (${cfg.contactEmail})—specifically your name, email address, optional website URL, and selected products.</p>
      <p><strong>How We Use Your Data:</strong> Your contact information is used solely to provision trial builds, deliver onboarding documentation, respond to support or licensing inquiries, and send essential product updates. We never sell, rent, or broker personal data to third parties.</p>
      <p><strong>Local-First Product Architecture:</strong> Desktop and local-pipeline tools in the Prism AI Suite (including QFrame, PrismDesk, and PrismBrief) process project media and notes locally on your machine unless you explicitly connect an external cloud API key.</p>
      <p><strong>Data Deletion & GDPR/CCPA Rights:</strong> Email <a href="mailto:${cfg.contactEmail}">${cfg.contactEmail}</a> at any time to request access to, correction of, or permanent deletion of your contact record within 72 hours.</p>
    `,
    terms: `
      <h3>Terms of Service</h3>
      <p><strong>1. License & Permitted Use:</strong> Upon trial activation or paid subscription, Prism AI Studio grants you a non-exclusive, non-transferable license to install and use the subscribed Prism AI software tools for your internal business or creator workflows according to your selected seat tier.</p>
      <p><strong>2. Ownership of Output:</strong> You retain 100% intellectual property ownership and commercial rights over all videos, motion graphics, SEO briefs, product research sheets, and analytics generated using Prism AI tools.</p>
      <p><strong>3. Acceptable Use:</strong> You agree not to reverse-engineer, redistribute paid license keys, or use automated scraping features in violation of applicable laws or third-party platform rate limits.</p>
      <p><strong>4. Support & SLA:</strong> Commercial Pro and Full Suite customers receive priority email support via <a href="mailto:${cfg.contactEmail}">${cfg.contactEmail}</a> with a 1-business-day response target.</p>
    `,
    refund: `
      <h3>Trial, Cancellation & Refund Policy</h3>
      <p><strong>14-Day Free Evaluation:</strong> Every customer can evaluate Prism AI tools free for 14 days with zero credit card required before making a purchase decision.</p>
      <p><strong>14-Day Money-Back Guarantee:</strong> Paid subscriptions (Single App Pro and Prism Full Suite) are backed by a no-questions-asked 14-day refund window from your initial charge date. Simply email <a href="mailto:${cfg.contactEmail}">${cfg.contactEmail}</a> with your order email for a full refund.</p>
      <p><strong>Cancel Anytime:</strong> Monthly and annual plans can be canceled at any time prior to the next renewal cycle with no cancellation fees.</p>
    `
  };

  function openLegal(tab) {
    $$('[data-legal-tab]').forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.legalTab === tab));
    $('#legal-body').innerHTML = legalContent[tab] || legalContent.privacy;
    if (!legalModal.open) legalModal.showModal();
  }
  $$('[data-open-legal]').forEach(trigger => {
    trigger.addEventListener('click', e => {
      e.preventDefault();
      openLegal(trigger.dataset.openLegal);
    });
  });
  $$('[data-legal-tab]').forEach(btn => {
    btn.addEventListener('click', () => openLegal(btn.dataset.legalTab));
  });
  legalModal.addEventListener('click', e => {
    if (e.target === legalModal || e.target.closest('.close')) legalModal.close();
  });

  // Sticky Nav Scroll Spy
  const header = $('#bar');
  const menu = $$('nav a.nav-link');
  const sections = menu.map(link => $(link.getAttribute('href')));
  let current = -1;
  function highlight() {
    const offset = header.offsetHeight + innerHeight * 0.24;
    let selected = sections.findLastIndex(section => section && section.getBoundingClientRect().top <= offset);
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) selected = sections.length - 1;
    if (current !== selected) {
      current = selected;
      menu.forEach((link, i) => {
        if (i === selected) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
    header.classList.toggle('scrolled', scrollY > 12);
  }
  window.addEventListener('scroll', highlight, {passive: true});
  window.addEventListener('resize', highlight);
  highlight();
})();
