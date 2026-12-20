(() => {
  'use strict';

  // Interactive product sandboxes run 100% client-side with zero external network calls.
  function choices(root, label, labels, update, initial = 0) {
    const group = document.createElement('div');
    group.className = 'dm-options';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', label);
    const buttons = labels.map((text, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = text;
      button.addEventListener('click', () => select(index));
      group.append(button);
      return button;
    });
    function select(index) {
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === index));
      update(index);
    }
    root.prepend(group);
    select(initial);
    return select;
  }

  function walkthrough(root, label, steps) {
    const panel = document.createElement('section');
    panel.className = 'dm-stage';
    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'dm-next';
    root.append(panel, next);
    let active = 0;
    const select = choices(root, label, steps.map(step => step.label), i => {
      active = i;
      const step = steps[i];
      panel.replaceChildren();
      step.show(panel);
      next.textContent = steps[i + 1] ? 'Next: ' + steps[i + 1].label + ' →' : 'Back to ' + steps[0].label;
    });
    next.addEventListener('click', () => {
      const i = (active + 1) % steps.length;
      select(i);
      const control = root.querySelector('.dm-options [aria-pressed=true]');
      control?.focus({preventScroll: true});
      const modal = root.closest('dialog');
      if (modal && modal.scrollTop) modal.scrollTop = 0;
    });
  }

  function rank(root) {
    const features = [
      {
        tab: 'Topics',
        title: 'Buyer-Intent Keyword & Topic Discovery',
        detail: 'Uncover high-converting search queries and unanswered questions global buyers ask on Google and AI engines.',
        metric: '42 low-competition commercial clusters detected · Avg. KD 18',
        icon: '<circle cx="20" cy="21" r="11"/><path d="m28 29 10 10M35 6v10m-5-5h10"/>'
      },
      {
        tab: 'GEO Audit',
        title: 'Technical SEO & AI Readiness Audit',
        detail: 'Diagnose schema gaps, entity clarity, crawl bottlenecks, and citation-readiness for ChatGPT, Perplexity, and Google AI Overviews.',
        metric: 'GEO Readiness Score: 94 / 100 · JSON-LD & Entity Graph verified',
        icon: '<rect x="6" y="8" width="36" height="32" rx="6"/><path d="M6 17h36M12 12.5h1m4 0h1M12 29h7l4-7 5 12 3-5h5"/>'
      },
      {
        tab: 'Studio',
        title: 'Structured Content Briefs & Publishing',
        detail: 'Draft comparison pages, technical guides, and landing pages with verified data tables before shipping straight to your CMS.',
        metric: '3x faster editorial shipping · Built-in factual citation checks',
        icon: '<path d="M23 10H12a5 5 0 0 0-5 5v21a5 5 0 0 0 5 5h21a5 5 0 0 0 5-5V25M17 31l2-8L35 7a4.3 4.3 0 0 1 6 6L25 29l-8 2ZM31 11l6 6"/>'
      },
      {
        tab: 'AI Citations',
        title: 'Live AI Answer & Brand Citation Tracker',
        detail: 'Monitor which AI search prompts mention your brand, cite your domain URLs, or recommend competitors instead.',
        metric: '+68% share-of-voice across 120 tracked AI buyer prompts',
        icon: '<path d="M9 12h11v13c0 7-4 11-11 12m0-25v12h11M28 12h11v13c0 7-4 11-11 12m0-25v12h11"/>'
      },
      {
        tab: 'Attribution',
        title: 'Search-to-Pipeline Attribution',
        detail: 'Tie organic clicks and AI referral landings directly to trial signups and qualified buyer inquiries.',
        metric: '31 qualified leads attributed to organic & AI search this month',
        icon: '<path d="M7 40h34M12 33v-8m11 8V21m12 12V17M8 18l11-8 8 4 12-8"/>'
      }
    ];
    const preview = document.createElement('div');
    preview.className = 'dm-feature';
    preview.setAttribute('aria-live', 'polite');
    preview.setAttribute('aria-atomic', 'true');
    root.append(preview);
    choices(root, 'PrismRank capabilities', features.map(f => f.tab), index => {
      const {title, detail, metric, icon} = features[index];
      preview.innerHTML = `
        <div>
          <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.8"
            stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${icon}</svg>
          <h4>${title}</h4>
          <p>${detail}</p>
          <span class="dm-pill-metric">${metric}</span>
        </div>`;
    });
  }

  function ads(root) {
    const channels = [
      {name: 'Google Ads', spend: 900, forms: 30, qualified: 18},
      {name: 'Meta Ads', spend: 900, forms: 45, qualified: 12},
      {name: 'TikTok Ads', spend: 900, forms: 75, qualified: 6}
    ];
    const total = key => channels.reduce((sum, row) => sum + row[key], 0);
    root.innerHTML = `
      <div class="dm-compare" aria-live="polite">
        <div class="dm-average"></div>
        <div class="dm-bars">${channels.map(({name}) => `
          <div><span>${name}</span><small></small><strong></strong><div><i></i></div></div>`).join('')}
        </div>
      </div>`;
    choices(root, 'Attribution metric', ['Cost per Raw Form', 'Cost per Qualified Lead'], i => {
      const key = i ? 'qualified' : 'forms';
      const count = total(key);
      const spend = total('spend');
      root.querySelector('.dm-average').innerHTML = `
        Avg. ${i ? 'Cost / Qualified Lead' : 'Cost / Raw Form'}
        <strong>$${Math.round(spend / count)}</strong>
        <span>Total Spend $${spend.toLocaleString('en-US')}</span>
        <span>${count} ${i ? 'Sales-Qualified Leads' : 'Raw Form Fills'}</span>`;
      const costs = channels.map(item => Math.round(item.spend / item[key]));
      const max = Math.max(...costs);
      root.querySelectorAll('.dm-bars > div').forEach((row, j) => {
        row.querySelector('strong').textContent = '$' + costs[j];
        row.querySelector('small').textContent = `$${channels[j].spend} / ${channels[j][key]} ${i ? 'SQLs' : 'forms'}`;
        row.querySelector('i').style.width = (costs[j] / max * 100) + '%';
      });
    }, 1);
  }

  function pick(root) {
    const catalog = [
      {
        name: 'Insulated Travel Tumbler', art: 'tumbler', spec: '20 oz · 304 Steel', sales: 2860, growth: 38,
        revenue: 28, fixedCosts: 14,
        offers: [
          {supplier: 'Apex Drinkware Co.', price: 5.5, min: 50},
          {supplier: 'Evergreen Home Mfg.', price: 4.8, min: 300},
          {supplier: 'LiteCup Factory', price: 3.6, min: 100, spec: '12 oz (Spec Mismatch)'}
        ]
      },
      {
        name: 'Non-Slip Ceramic Pet Bowl', art: 'bowl', spec: '6.3 in · Weighted', sales: 1940, growth: 86,
        revenue: 22, fixedCosts: 11,
        offers: [
          {supplier: 'WildPaw Ceramics', price: 3.8, min: 30},
          {supplier: 'JoyPet Industrial', price: 3.1, min: 200},
          {supplier: 'DailyWare Works', price: 2.2, min: 80, spec: '4.7 in (Spec Mismatch)'}
        ]
      },
      {
        name: 'Cordless Mushroom Lamp', art: 'lamp', spec: '7.1 in · USB-C Dimmer', sales: 1230, growth: 62,
        revenue: 34, fixedCosts: 17,
        offers: [
          {supplier: 'LumenCraft Studio', price: 8.5, min: 20},
          {supplier: 'AuraLight Factory', price: 7.4, min: 80},
          {supplier: 'MiniGlow Plastics', price: 5.2, min: 100, spec: '4.7 in (Spec Mismatch)'}
        ]
      }
    ];
    let item = catalog[0];
    let offer = item.offers[0];
    let byGrowth = false;
    walkthrough(root, 'Sourcing & margin pipeline', [
      {
        label: '1. Trend Radar',
        show(panel) {
          panel.innerHTML = `
            <div class="dm-market-title"><h4>US Marketplace Movers</h4><div></div></div>
            <div class="dm-list dm-goods"></div>`;
          const list = panel.querySelector('.dm-list');
          function paint() {
            const key = byGrowth ? 'growth' : 'sales';
            const sorted = [...catalog].sort((a, b) => b[key] - a[key]);
            list.replaceChildren();
            sorted.forEach(row => {
              const button = document.createElement('button');
              button.type = 'button';
              button.setAttribute('aria-pressed', row === item);
              button.innerHTML = `
                <i class="dm-product dm-${row.art}"></i>
                <span><b>${row.name}</b><small>${row.spec}</small></span>
                <span><strong>+${row.growth}% WoW</strong><small>${row.sales.toLocaleString('en-US')} / wk</small></span>`;
              button.addEventListener('click', () => {
                if (item !== row) {
                  item = row;
                  offer = row.offers[0];
                }
                for (const el of list.children) el.setAttribute('aria-pressed', el === button);
              });
              list.append(button);
            });
          }
          choices(panel.querySelector('.dm-market-title div'), 'Sort products', ['Top Volume', 'Fastest Growth'], i => {
            if (byGrowth !== Boolean(i)) {
              byGrowth = Boolean(i);
              const key = byGrowth ? 'growth' : 'sales';
              item = catalog.reduce((best, row) => row[key] > best[key] ? row : best);
              offer = item.offers[0];
            }
            paint();
          }, Number(byGrowth));
        }
      },
      {
        label: '2. Factory Quotes',
        show(panel) {
          panel.innerHTML = `
            <div class="dm-item-title">
              <i class="dm-product dm-${item.art}"></i>
              <div><h4>Verified Supplier Quotes</h4><p>${item.name} · ${item.spec}</p></div>
            </div>
            <div class="dm-list dm-quotes"></div>`;
          const list = panel.querySelector('.dm-list');
          item.offers.forEach(row => {
            const button = document.createElement('button');
            const match = !row.spec;
            button.type = 'button';
            button.setAttribute('aria-pressed', row === offer);
            button.disabled = !match;
            button.innerHTML = `
              <span><b>${row.supplier}</b><small>${row.spec || item.spec} · MOQ ${row.min} pcs</small></span>
              <span><b>$${row.price.toFixed(2)} / unit</b><small>${match ? 'Exact Spec Match' : 'Filtered Out'}</small></span>`;
            button.addEventListener('click', () => {
              offer = row;
              for (const el of list.children) el.setAttribute('aria-pressed', el === button);
            });
            list.append(button);
          });
        }
      },
      {
        label: '3. Margin Sim',
        show(panel) {
          estimate(panel, item, offer);
        }
      }
    ]);
  }

  function estimate(root, item, offer) {
    const {revenue, fixedCosts} = item;
    const price = offer.price;
    const threshold = revenue - fixedCosts;
    root.innerHTML = `
      <h4>${item.name}</h4><p>${offer.supplier} · Single-Unit Economics (USD)</p>
      <div class="dm-profit">
        <div aria-live="polite">Net Profit / Unit<strong></strong><span></span></div>
        <div class="dm-costs">
          <div>Retail Selling Price<b>$${revenue.toFixed(2)}</b></div>
          <div>Shipping, Fees & Ads<b>−$${fixedCosts.toFixed(2)}</b></div>
          <div>Unit Landed Cost<b></b></div>
        </div>
      </div>
      <label class="dm-purchase">
        <span>Drag to stress-test unit cost</span><b></b>
        <input type="range" aria-label="Unit landed cost in USD" min="2" max="20" step="0.5" value="${price}">
      </label>
      <div class="dm-scale"><span>$2</span><span>Break-even $${threshold.toFixed(0)}</span><span>$20</span></div>`;
    const slider = root.querySelector('input');
    const position = val => (val - slider.min) / (slider.max - slider.min);
    root.style.setProperty('--dm-breakeven', position(threshold));
    function calculate() {
      const current = Number(slider.value);
      const profit = threshold - current;
      const ratio = (profit / revenue * 100).toFixed(1);
      root.querySelector('.dm-profit strong').textContent = (profit < 0 ? '−' : '') + '$' + Math.abs(profit).toFixed(2);
      root.querySelector('.dm-profit span').textContent = 'Net Margin ' + ratio + '%';
      root.querySelector('.dm-costs > div:last-child b').textContent = '−$' + current.toFixed(2);
      root.querySelector('.dm-purchase b').textContent = '$' + current.toFixed(2);
      root.classList.toggle('dm-loss', profit < 0);
      slider.style.setProperty('--dm-fill', position(current) * 100 + '%');
      slider.setAttribute('aria-valuetext', '$' + current.toFixed(2));
    }
    slider.addEventListener('input', calculate);
    calculate();
  }

  function desk(root) {
    const variants = [
      {
        platform: 'TikTok & Reels',
        ratio: '3 / 4',
        cover: 'WAIT FOR GOLDEN HOUR',
        title: 'Don’t press shutter on coastal sunsets yet',
        description: 'Pan 15° left so the lighthouse and sun reflection lock into the vertical safe zone.'
      },
      {
        platform: 'Instagram Feed',
        ratio: '4 / 3',
        cover: 'COASTAL FRAMING',
        title: 'My 3-step coastal composition checklist',
        description: 'Anchor the lighthouse on the right third and wait for a sailboat to cross the reflection path.'
      },
      {
        platform: 'YouTube 16:9',
        ratio: '16 / 9',
        cover: 'GOLDEN HOUR BREAKDOWN',
        title: 'Coastal Sunset Cinematography: Comparing 3 Camera Angles',
        description: 'See how foreground rocks, water reflections, and negative space transform the exact same coastline.'
      }
    ];
    root.innerHTML = `
      <div class="dm-draft" aria-live="polite">
        <div class="dm-poster">
          <svg aria-hidden="true" viewBox="0 0 380 300" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="dm-dusk" x2="0" y2="1">
                <stop stop-color="#174994"/><stop offset=".45" stop-color="#b8c9ff"/>
                <stop offset=".7" stop-color="#ffad98"/><stop offset="1" stop-color="#ffdfab"/>
              </linearGradient>
              <linearGradient id="dm-coast" x2="0" y2="1">
                <stop stop-color="#818ec8"/><stop offset="1" stop-color="#133368"/>
              </linearGradient>
            </defs>
            <path fill="url(#dm-dusk)" d="M0 0H380V190H0Z"/>
            <circle cx="155" cy="161" r="36" fill="#fff5c4"/>
            <path fill="#9d8da9" d="M0 146 70 165 89 165 138 190H0Z"/>
            <path fill="#5f6396" d="M0 126 61 154 74 171 108 190H0Z"/>
            <path fill="url(#dm-coast)" d="M0 188H380V300H0Z"/>
            <path fill="#ffe4b8" d="M128 189h56l-8 4h-50zM138 197h35l-8 3h-34zM140 205h39l-18 4h-19zM138 213h26l12 3h-30zM150 221h23l-3 3h-24zM151 232h14l-4 3h-10zM155 246h14l-3 2h-16z"/>
            <path fill="#f5d1ad" d="M119 185v22h-12l12-22Zm2 4v18h7Z"/>
            <path fill="#1e3858" d="M105 208h26l-4 5h-16Z"/>
            <path fill="#ffecbc" d="M238 124h9l6 56h-22Z"/>
            <path fill="#e14f3d" d="M236 139h13l1 9h-15Zm-3 19h18l1 10h-20Z"/>
            <path fill="#493f54" d="M234 121h17v6h-17zm8-18 10 9h-19z"/>
            <path fill="#ffdf74" stroke="#754048" stroke-width="2" d="M237 112h11v9h-11Z"/>
            <path fill="#363862" d="m183 203 32-22 28-7 16 1 14-14 35 6 72-41v84Z"/>
            <path fill="#132445" d="M0 266 30 249 48 251 79 240 115 261 167 268 225 223 263 218 290 188 380 142V300H0Z"/>
            <path d="M171 109q6 0 9 4 3-6 10-7m7-7q5 0 7 3 2-5 7-5" stroke="#21284d" stroke-width="2" fill="none"/>
          </svg>
          <strong></strong>
        </div>
        <div class="dm-draft-copy"><small></small><strong></strong><p></p></div>
      </div>`;
    choices(root, 'Target channel', variants.map(v => v.platform), i => {
      const {platform, ratio, cover, title, description} = variants[i];
      const poster = root.querySelector('.dm-poster');
      poster.style.aspectRatio = ratio;
      poster.classList.toggle('dm-portrait', ratio.startsWith('3'));
      poster.classList.toggle('dm-wide', ratio.startsWith('16'));
      poster.querySelector('strong').textContent = cover;
      root.querySelector('.dm-draft-copy small').textContent = platform + ' Draft · ' + ratio.replace(' / ', ':') + ' Safe Frame';
      root.querySelector('.dm-draft-copy strong').textContent = title;
      root.querySelector('.dm-draft-copy p').textContent = description;
    });
  }

  function leads(root) {
    const rows = [
      {platform: 'TikTok', comment: 'Do you still have 7-seat SUVs this weekend? What’s the daily rate?', type: 'High Intent'},
      {platform: 'Reddit', comment: 'Planning a mountain trip with my parents, getting there without a car is rough.', type: 'Pain Point'},
      {platform: 'YouTube', comment: 'Can I pick up at SFO and drop off in San Diego on Sunday?', type: 'High Intent'},
      {platform: 'Instagram', comment: 'That Pacific Coast Highway drone shot is unreal!', type: 'Casual'}
    ];
    const filters = ['All Comments', 'High Intent', 'Pain Point'];
    const notes = [
      'Scanning public social threads for active car-rental demand',
      '2 commenters asked directly about pricing, availability, or drop-off logistics.',
      'Early-stage prospect expressing travel friction before requesting a quote.'
    ];
    root.innerHTML = '<div class="dm-comments" aria-live="polite"></div>';
    choices(root, 'Filter comments by buying intent', filters, i => {
      const matches = rows.filter(row => i === 0 || row.type === filters[i]);
      root.querySelector('.dm-comments').innerHTML = `
        <div class="dm-summary">${notes[i]}</div>
        ${matches.map(({platform, comment, type}) => `
          <div class="dm-comment">
            <span>${platform}</span><q>${comment}</q>
            <strong data-type="${type}">${type}</strong>
          </div>`).join('')}`;
    });
  }

  function frame(root) {
    root.innerHTML = `
      <div class="dm-film">
        <svg viewBox="0 0 660 230" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="dm-sky" x2="0" y2="1">
              <stop style="stop-color:var(--dm-sky)"/>
              <stop offset=".57" style="stop-color:var(--dm-glow)"/>
              <stop offset="1" style="stop-color:var(--dm-peak)"/>
            </linearGradient>
            <linearGradient id="dm-sea" x2="0" y2="1">
              <stop style="stop-color:var(--dm-glow)"/><stop offset="1" style="stop-color:var(--dm-sea)"/>
            </linearGradient>
          </defs>
          <path d="M0 0H660V230H0z" fill="url(#dm-sky)"/>
          <circle class="dm-sun" cx="413" cy="80" r="43" fill="#fff7d9" opacity=".92"/>
          <path fill="#fff" opacity=".22" d="M0 52h132l41-4 29 5 45-2 9 4H0ZM423 72l30-3 53 1 32-3 122 3v4H433Z"/>
          <path fill="var(--dm-peak)" opacity=".65" d="M0 123 119 79 146 85 202 37 237 78 247 72 304 114 336 128 360 120 383 123 431 97 442 99 468 78 545 47 603 92 660 69V162H0Z"/>
          <path fill="#fff" opacity=".56" d="M145 85 202 37 237 78 218 65 213 73 199 54 186 71 182 66ZM468 78 545 47 588 80 545 59 531 75 534 61Z"/>
          <path fill="url(#dm-sea)" d="M0 136H660V230H0z"/>
          <path fill="#fffbdc" opacity=".62" d="M386 138h62l-19 2h-58ZM386 144h50l-8 2h-49ZM406 150h38l-10 2h-41ZM376 157h51l-24 2h-37ZM390 165h36l-9 1h-35ZM389 175h25l13 2h-43ZM402 191h22l-3 2h-26Z"/>
          <g class="dm-hills">
            <path fill="var(--dm-mid)" d="M-90 69 27 80 63 74 123 112 185 88 202 100 238 117 287 126 305 144H-90Z"/>
            <path fill="var(--dm-mid)" d="M759 43 596 90 580 99 563 77 538 105 487 123 466 137 441 145H759Z"/>
            <path fill="var(--dm-mid)" opacity=".23" d="M-90 144H305L222 169 170 165 91 204-90 223ZM441 145H759V214L553 191Z"/>
          </g>
          <g class="dm-near">
            <path fill="var(--dm-dark)" d="M-95 28 30 79 76 123 151 149 204 183H-95ZM765 77 584 118 519 161 475 182 430 205H765Z"/>
            <path d="M30 210 124 198 312 219 337 226 435 215 485 207 744 153V250H-90v-53Z" fill="#091631" opacity=".8"/>
          </g>
          <path d="M285 63q6-2 10 3 3-5 10-6m-42 10q4-2 8 2 2-4 7-5m30-12q4 0 7 3 3-5 8-5" fill="none" stroke="var(--dm-dark)" stroke-width="1.5"/>
        </svg>
        <strong>BEYOND THE FJORD</strong>
      </div>
      <label class="dm-scrub">
        <span></span><input type="range" min="0" max="8" step=".1" value="3" aria-label="Timeline playhead"><span>00:08</span>
      </label>`;
    const film = root.querySelector('.dm-film');
    choices(root, 'Natural-language edit command', ['Original Shot', 'Scale Title 1.6x', 'Warm Sunset Grade'], i => {
      film.classList.toggle('dm-large', i === 1);
      film.classList.toggle('dm-warm', i === 2);
    });
    const slider = root.querySelector('input');
    function scrub() {
      const time = Number(slider.value);
      const t = time / 8;
      film.querySelector('.dm-sun').setAttribute('cy', 70 + t * 66);
      film.querySelector('.dm-hills').setAttribute('transform', 'translate(' + (t * 26 - 13) + ' 0)');
      film.querySelector('.dm-near').setAttribute('transform', 'translate(' + (t * 125 - 62.5) + ' 0)');
      film.querySelector('strong').style.translate = `0 ${6 - t * 12}px`;
      root.querySelector('.dm-scrub span').textContent = '00:0' + Math.floor(time);
      slider.style.setProperty('--dm-fill', (t * 100) + '%');
      slider.setAttribute('aria-valuetext', time.toFixed(1) + ' seconds');
    }
    slider.addEventListener('input', scrub);
    scrub();
  }

  function brief(root) {
    const editions = [
      [
        {
          from: 'GitHub Trending',
          title: 'Turn Spare Phones into Wireless Lav Mics',
          topic: 'Hook idea: Record a 2-person street interview on two old iPhones—does latency hold up without sync drift?'
        },
        {
          from: 'YouTube Creators',
          title: 'Local Whisper Bilingual Subtitle Benchmark',
          topic: 'Hook idea: Feed a fast code-switching tech podcast into offline models and count every missed jargon term.'
        },
        {
          from: 'Hacker News',
          title: 'Zero-Tag Local Photo Semantic Search',
          topic: 'Hook idea: Search 40,000 raw camera-roll photos with one natural sentence—no cloud upload required.'
        }
      ],
      [
        {
          from: 'YouTube Tech',
          title: 'AI Low-Light Video Denoise Shootout',
          topic: 'Hook idea: Zoom 400% into a night skyline clip—does AI denoise erase real stars along with sensor grain?'
        },
        {
          from: 'GitHub Releases',
          title: 'Auto Jump-Cut Silence Remover CLI',
          topic: 'Hook idea: Strip every pause out of a stand-up story—does automated pacing ruin comedic timing?'
        },
        {
          from: 'Hacker News',
          title: 'Voice Memo to Actionable Tasks Pipeline',
          topic: 'Hook idea: Dump a week of messy walking voice notes into an local agent and see how many forgotten tasks surface.'
        }
      ]
    ];
    root.innerHTML = `
      <div class="dm-digest">
        <div class="dm-stories" role="group" aria-label="Select intelligence item"></div>
        <div class="dm-angle" aria-live="polite"><small>Generated Video Angle</small><strong></strong></div>
      </div>`;
    const list = root.querySelector('.dm-stories');
    const angle = root.querySelector('.dm-angle strong');
    choices(root, 'Brief edition', ['Morning Brief', 'Evening Brief'], i => {
      root.classList.toggle('dm-evening', i === 1);
      const stories = editions[i];
      const items = stories.map(({from, title}, j) => {
        const item = document.createElement('button');
        item.type = 'button';
        item.innerHTML = `<small>${from}</small>${title}`;
        item.addEventListener('click', () => pickStory(j));
        return item;
      });
      function pickStory(j) {
        items.forEach((button, pos) => button.setAttribute('aria-pressed', j === pos));
        angle.textContent = stories[j].topic;
      }
      list.replaceChildren(...items);
      pickStory(0);
    });
  }

  const demos = {rank, ads, pick, desk, leads, frame, brief};
  window.mountDemo = (root, id) => {
    const card = document.createElement('div');
    card.className = 'dm-root dm-' + id;
    demos[id](card);
    root.replaceChildren(card);
    return () => card.remove();
  };
})();
