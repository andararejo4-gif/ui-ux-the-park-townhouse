(function () {
  'use strict';

  const BOOT = window.TPT_BOOTSTRAP_PROJECT || null;
  const params = new URLSearchParams(window.location.search || '');
  const isPreview = params.get('preview') === '1';
  const requestedSlug = params.get('slug');

  const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (char) => ESC_MAP[char]);
  }

  function num(value) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  function formatRupiah(value) {
    return 'Rp ' + new Intl.NumberFormat('id-ID').format(num(value));
  }

  function formatJuta(value) {
    const millions = num(value) / 1000000;
    const text = Number.isInteger(millions)
      ? String(millions)
      : millions.toFixed(1).replace('.', ',');
    return 'Rp' + text + ' Juta';
  }

  function readDraft(slug) {
    if (!isPreview || !slug) return null;
    try {
      const raw = window.localStorage.getItem(`tpt:preview:${slug}`);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  async function resolveProject() {
    const slug = requestedSlug || (BOOT && BOOT.slug) || '';
    const draft = readDraft(slug);
    if (draft) return draft;
    if (requestedSlug && (!BOOT || BOOT.slug !== requestedSlug)) {
      try {
        const response = await fetch('/api/project?slug=' + encodeURIComponent(requestedSlug), { cache: 'no-store' });
        if (response.ok) {
          const data = await response.json();
          if (data && data.project) return data.project;
        }
      } catch (_) { /* fallback below */ }
    }
    return BOOT;
  }

  function sanitizeRichHtml(html) {
    const source = String(html || '');
    if (!source) return '';
    const doc = new DOMParser().parseFromString(`<div>${source}</div>`, 'text/html');
    const allowed = new Set(['B', 'STRONG', 'I', 'EM', 'U', 'P', 'BR', 'UL', 'OL', 'LI', 'BLOCKQUOTE', 'H3', 'H4', 'A']);
    const walk = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === 1) {
          if (!allowed.has(child.tagName)) {
            const parent = child.parentNode;
            while (child.firstChild) parent.insertBefore(child.firstChild, child);
            parent.removeChild(child);
            return;
          }
          Array.from(child.attributes).forEach((attr) => {
            if (child.tagName === 'A' && attr.name === 'href' && /^(https?:\/\/|mailto:|tel:|\/)/i.test(attr.value)) return;
            child.removeAttribute(attr.name);
          });
          walk(child);
        } else if (child.nodeType === 8) {
          child.parentNode.removeChild(child);
        }
      });
    };
    walk(doc.body);
    return doc.body.firstElementChild ? doc.body.firstElementChild.innerHTML : '';
  }

  function waNumber(project) {
    const raw = String((project.brand && project.brand.whatsapp) || '').replace(/\D/g, '');
    if (!raw) return '';
    return raw.charAt(0) === '0' ? '62' + raw.slice(1) : raw;
  }

  function waLink(project, extra) {
    const number = waNumber(project);
    if (!number) return '#kontak';
    const message = 'Halo Mr Andara, saya ingin bertanya tentang Desember Golden Deals Andara Property Klaten.'
      + (extra ? ' ' + extra : '');
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  }

  function externalAttrs(url) {
    return /^https?:\/\//i.test(url) ? ' target="_blank" rel="noopener noreferrer"' : '';
  }

  function splitHeadline(text) {
    const words = String(text || '').trim().split(/\s+/).filter(Boolean);
    if (!words.length) return '';
    const cut = words.length > 4 ? words.length - 3 : words.length - 1;
    const lead = words.slice(0, cut).join(' ');
    const tail = words.slice(cut).join(' ');
    return `${lead ? `<span>${esc(lead)}</span> ` : ''}<span class="hero-title-gold">${esc(tail)}</span>`;
  }

  function sectionHead(kicker, title, subtitle, titleId) {
    return `
      <div class="section-head reveal">
        ${kicker ? `<span class="eyebrow">${esc(kicker)}</span>` : ''}
        <h2${titleId ? ` id="${esc(titleId)}"` : ''}>${esc(title)}</h2>
        ${subtitle ? `<p>${esc(subtitle)}</p>` : ''}
      </div>`;
  }

  function renderChrome(project) {
    const brand = project.brand || {};
    const brochure = project.brochure || {};
    const contact = brochure.contact || {};
    const seo = project.seo || {};

    if (seo.title) document.title = seo.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && seo.description) meta.setAttribute('content', seo.description);

    const brandName = document.getElementById('brandName');
    const brandTagline = document.getElementById('brandTagline');
    const brandMark = document.querySelector('.brand-mark');
    if (brandName) brandName.textContent = brand.name || '';
    if (brandTagline) brandTagline.textContent = brand.tagline || brochure.kicker || '';
    if (brandMark && brand.logo) {
      brandMark.innerHTML = `<img src="${esc(brand.logo)}" alt="" width="30" height="30" style="width:100%;height:100%;object-fit:contain" />`;
    }

    const headerWa = document.getElementById('headerWa');
    if (headerWa) headerWa.setAttribute('href', waLink(project));

    const footerNote = document.getElementById('footerNote');
    const footerAddress = document.getElementById('footerAddress');
    if (footerNote) footerNote.textContent = contact.footerNote || brand.name || '';
    if (footerAddress) footerAddress.textContent = contact.gallery || brand.address || '';
  }

  function renderHero(project) {
    const section = document.getElementById('beranda');
    if (!section) return;
    const b = project.brochure || {};
    const badges = (b.heroBadges || []).map((badge, index) =>
      `<span class="pill${index === 0 ? ' pill--gold' : ''}">${esc(badge.title)}${badge.text ? ' ' + esc(badge.text) : ''}</span>`
    ).join('');
    const locations = (b.heroLocations || []).map((item) => `
      <div class="hero-location">
        <strong>${esc(item.name)}</strong>
        ${item.text ? `<span>${esc(item.text)}</span>` : ''}
      </div>`).join('');

    const heroImage = b.heroImage || '';
    const waHref = waLink(project);

    section.innerHTML = `
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <span class="eyebrow">${esc(b.kicker || '')}</span>
          <h1 class="hero-title" id="heroTitle">${splitHeadline(b.headline)}</h1>
          ${b.subheadline ? `<p class="hero-lead">${esc(b.subheadline)}</p>` : ''}
          ${locations ? `<div class="hero-locations">${locations}</div>` : ''}
          ${b.startPrice ? `
            <div class="hero-price">
              <span class="hero-price-label">Mulai</span>
              <span class="hero-price-value">${esc(formatJuta(b.startPrice))}</span>
            </div>` : ''}
          ${badges ? `<div class="hero-period">${badges}</div>` : ''}
          <div class="hero-actions">
            <a class="btn btn-gold" href="${esc(waHref)}"${externalAttrs(waHref)}>Tanya via WhatsApp</a>
            <a class="btn btn-outline-dark" href="#harga">Lihat Harga Promo</a>
          </div>
        </div>
        <div class="hero-media">
          ${heroImage ? `<img src="${esc(heroImage)}" alt="${esc(b.kicker || project.name || '')}" width="1200" height="900" fetchpriority="high" />` : ''}
          ${b.periodLabel ? `
            <div class="hero-media-card">
              <strong>${esc(b.periodLabel)}</strong>
              <span>${esc((b.heroBadges && b.heroBadges[1] && b.heroBadges[1].title) || b.kicker || '')}</span>
            </div>` : ''}
        </div>
      </div>`;
  }

  function renderWhy(project) {
    const section = document.getElementById('alasan');
    if (!section) return;
    const why = (project.brochure && project.brochure.why) || {};
    const items = (why.items || []).map((item) => `
      <article class="why-card reveal">
        <span class="why-num">${esc(item.number || '')}</span>
        <div>
          <h3>${esc(item.title)}</h3>
          ${item.text ? `<p>${esc(item.text)}</p>` : ''}
        </div>
      </article>`).join('');

    section.innerHTML = `
      <div class="wrap">
        ${sectionHead('', why.title || '', '', 'whyTitle')}
        <div class="why-grid">${items}</div>
        ${why.subtitle ? `<p class="why-foot reveal">${esc(why.subtitle)}</p>` : ''}
      </div>`;
  }

  function renderType(project) {
    const section = document.getElementById('tipe');
    if (!section) return;
    const b = project.brochure || {};
    const t = b.typeSpec || {};
    const features = (t.features || []).map((item) => `<li>${esc(item)}</li>`).join('');
    const rooms = (t.rooms || []).map((room) => `<div class="plan-room">${esc(room)}</div>`).join('');

    section.innerHTML = `
      <div class="wrap type-grid">
        <div class="type-media reveal">
          ${b.houseImage ? `<img src="${esc(b.houseImage)}" alt="${esc(t.title ? 'Rumah ' + t.title : 'Tipe hunian')}" width="1200" height="960" loading="lazy" />` : ''}
          ${rooms ? `
            <div class="plan-wrap">
              <h3>Denah ${esc(t.title || '')}</h3>
              <div class="plan">${rooms}</div>
            </div>` : ''}
        </div>
        <div class="type-copy reveal">
          ${t.kicker ? `<span class="eyebrow">${esc(t.kicker)}</span>` : ''}
          <h2>${esc(t.title || '')}</h2>
          ${t.subtitle ? `<p class="type-subtitle">${esc(t.subtitle)}</p>` : ''}
          ${t.description ? `<p class="type-desc">${esc(t.description)}</p>` : ''}
          ${features ? `<ul class="feature-list">${features}</ul>` : ''}
          ${t.customTitle ? `
            <div class="custom-card">
              <h3>${esc(t.customTitle)}</h3>
              ${t.customText ? `<p>${esc(t.customText)}</p>` : ''}
            </div>` : ''}
        </div>
      </div>`;
  }

  function renderPricing(project) {
    const section = document.getElementById('harga');
    if (!section) return;
    const p = (project.brochure && project.brochure.pricing) || {};
    const cards = (p.cards || []).map((card, index) => `
      <article class="price-card${index === 0 ? ' price-card--featured' : ''} reveal">
        <h3>${esc(card.title)}</h3>
        <p class="price-value">${esc(formatJuta(card.price))}</p>
        ${card.note ? `<p class="price-note">${esc(card.note)}</p>` : ''}
      </article>`).join('');
    const extras = (p.extras || []).map((item, index) =>
      `<span class="extra-chip${index === 0 ? ' extra-chip--dark' : ''}">${esc(item)}</span>`
    ).join('');

    section.innerHTML = `
      <div class="wrap">
        ${sectionHead(p.kicker, p.title || 'Harga Promo', p.subtitle, 'pricingTitle')}
        <div class="price-grid">${cards}</div>
        ${extras ? `<div class="price-extras reveal">${extras}</div>` : ''}
        ${p.periodLabel ? `<p class="price-foot reveal">Berlaku ${esc(p.periodLabel)}</p>` : ''}
      </div>`;
  }

  function renderWhyNow(project) {
    const section = document.getElementById('now');
    if (!section) return;
    const n = (project.brochure && project.brochure.whyNow) || {};
    const points = (n.investmentPoints || []).map((item) => `<li>${esc(item)}</li>`).join('');
    const trend = (n.trendValues || []).map((label, index, list) => {
      const height = 20 + Math.round(((index + 1) / Math.max(list.length, 1)) * 84);
      return `
        <div class="trend-item">
          <span class="trend-bar" style="--bar-h:${height}px"></span>
          <span>${esc(label)}</span>
        </div>`;
    }).join('');
    const image = project.brochure && project.brochure.investmentImage;

    section.innerHTML = `
      <div class="wrap">
        ${sectionHead(n.kicker, n.title || 'Kenapa Harus Sekarang?', n.subtitle)}
        <div class="now-grid">
          <article class="now-card reveal">
            <span class="now-label">${esc(n.socialLabel || '')}</span>
            <p class="now-big">${esc(n.socialValue || '')}</p>
            <p>${esc(n.socialText || '')}</p>
            ${n.urgencyTitle ? `
              <div class="urgency" style="margin-top:22px">
                <span class="urgency-badge">${esc(n.urgencyTitle)}</span>
                <div class="urgency-copy">
                  <strong>${esc(n.urgencyText || '')}</strong>
                  ${n.urgencyNote ? `<span>${esc(n.urgencyNote)}</span>` : ''}
                </div>
              </div>` : ''}
          </article>
          <div>
            <article class="now-card now-card--dark reveal">
              <h3>${esc(n.investmentTitle || '')}</h3>
              ${points ? `<ul class="now-points">${points}</ul>` : ''}
              ${n.investmentNote ? `<p class="now-note">${esc(n.investmentNote)}</p>` : ''}
              ${image ? `<img src="${esc(image)}" alt="${esc(n.investmentTitle || '')}" width="1200" height="680" loading="lazy" style="margin-top:20px;width:100%;border-radius:10px;border:1px solid rgba(229,211,175,.3);aspect-ratio:16/9;object-fit:cover" />` : ''}
            </article>
            ${trend ? `
              <div class="trend reveal">
                <h3>${esc(n.trendTitle || '')}</h3>
                <div class="trend-list">${trend}</div>
              </div>` : ''}
          </div>
        </div>
      </div>`;
  }

  function statusIsSold(status) {
    return /^(sold|terjual)$/i.test(String(status || '').trim());
  }

  function siteplanHtml(location, unitByCode) {
    const left = (location.grid && location.grid.left) || [];
    const right = (location.grid && location.grid.right) || [];
    if (!left.length && !right.length) return '';
    const lot = (code) => {
      const unit = unitByCode[code] || {};
      const sold = statusIsSold(unit.status);
      return `
        <div class="siteplan-lot${sold ? ' is-sold' : ''}">
          <strong>${esc(code)}</strong>
          <span>${esc(unit.typeLabel || '')}${sold ? ' - SOLD' : ''}</span>
        </div>`;
    };
    return `
      <div class="mini-siteplan">
        <h4>Siteplan ${esc(location.name || '')}</h4>
        <div class="siteplan-rows">
          <div class="siteplan-col">${left.map(lot).join('')}</div>
          <div class="siteplan-road">Jalan</div>
          <div class="siteplan-col">${right.map(lot).join('')}</div>
        </div>
        <div class="siteplan-street">Jalan Lingkungan</div>
      </div>`;
  }

  function unitsTable(project, location) {
    const units = location.units || [];
    if (!units.length) return '';
    const split = location.pricingMode === 'split';
    const head = split
      ? `<tr><th>No</th><th>Blok</th><th>Tipe</th><th>LB</th><th>LT</th><th>Harga Tanah</th><th>Harga Rumah Tipe 30</th><th>Status</th><th></th></tr>`
      : `<tr><th>No</th><th>Blok</th><th>Tipe</th><th>LB</th><th>LT</th><th>Lebih LT</th><th>Cash Keras</th><th>Tempo 6 Bln</th><th>Tempo 12 Bln</th><th>Status</th><th></th></tr>`;

    const rows = units.map((unit, index) => {
      const sold = statusIsSold(unit.status);
      const price = (value) => sold ? 'SOLD' : (num(value) > 0 ? formatRupiah(value) : '-');
      const cells = split
        ? `<td class="num">${esc(price(unit.landPrice))}</td><td class="num">${esc(sold ? 'SOLD' : (num(unit.housePrice) > 0 ? formatRupiah(unit.housePrice) : '-'))}</td>`
        : `<td class="num">${esc(price(unit.cash))}</td><td class="num">${esc(price(unit.cb6))}</td><td class="num">${esc(price(unit.cb12))}</td>`;
      const action = sold
        ? '<span>-</span>'
        : `<a class="unit-action" href="${esc(waLink(project, 'Unit ' + unit.code + ' di ' + location.name + '.'))}"${externalAttrs(waLink(project, ''))}>Tanya</a>`;
      return `
        <tr class="${sold ? 'is-sold' : ''}">
          <td>${index + 1}</td>
          <td class="unit-code">${esc(unit.code)}</td>
          <td>${esc(unit.typeLabel || '')}</td>
          <td class="num">${esc(unit.lb)}</td>
          <td class="num">${esc(unit.lt)}</td>
          ${split ? '' : `<td class="num">${esc(unit.excess || 0)}</td>`}
          ${cells}
          <td><span class="status-tag${sold ? ' is-sold' : ''}">${esc(unit.status || 'Tersedia')}</span></td>
          <td>${action}</td>
        </tr>`;
    }).join('');

    return `
      <div class="table-wrap">
        <table class="price-table">
          <thead>${head}</thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
  }

  function renderUnits(project) {
    const section = document.getElementById('unit');
    if (!section) return;
    const b = project.brochure || {};
    const locations = b.locations || [];

    const articles = locations.map((location) => {
      const unitByCode = {};
      (location.units || []).forEach((unit) => { unitByCode[unit.code] = unit; });
      const hasGrid = ((location.grid && location.grid.left) || []).length || ((location.grid && location.grid.right) || []).length;
      const summary = location.description
        ? `<div class="unit-summary"><p>${esc(location.description)}</p></div>`
        : '';
      return `
        <article class="unit-loc reveal" id="unit-${esc(location.id)}">
          <div class="unit-loc-head">
            <div class="unit-loc-title">
              <span class="unit-loc-kicker">${location.number ? 'Lokasi ' + esc(location.number) : 'Lokasi'}${location.area ? ' - ' + esc(location.area) : ''}</span>
              <h3>${esc(location.name)}</h3>
              ${location.address ? `<p>${esc(location.address)}</p>` : ''}
              ${location.landSummary ? `<div class="unit-land">${esc(location.landSummary)}</div>` : ''}
            </div>
            ${location.availableBadge ? `<span class="unit-badge">${esc(location.availableBadge)}</span>` : ''}
          </div>
          ${hasGrid ? `<div class="unit-loc-grid">${siteplanHtml(location, unitByCode)}${summary}</div>` : ''}
          ${unitsTable(project, location)}
        </article>`;
    }).join('');

    const p = b.pricing || {};
    const examples = (p.examples || []).map((item) => `<li>${esc(item)}</li>`).join('');
    const notes = (examples || p.disclaimer) ? `
      <div class="price-notes reveal">
        ${examples ? `
          <div class="price-note-card">
            <h3>Contoh Perhitungan Harga</h3>
            <ul>${examples}</ul>
          </div>` : ''}
        ${p.disclaimer ? `
          <div class="price-note-card">
            <h3>Catatan Harga</h3>
            <p>${esc(p.verifiedText || '')}</p>
            <p>${esc(p.disclaimer)}</p>
            <a class="btn btn-forest" href="${esc(waLink(project))}"${externalAttrs(waLink(project))}>Simulasi Kavling via WhatsApp</a>
          </div>` : ''}
      </div>` : '';

    section.innerHTML = `
      <div class="wrap">
        <div class="units-intro reveal">
          <span class="eyebrow">Pricelist Desember</span>
          <h2 id="unitsTitle">Pricelist dan Ketersediaan Unit</h2>
        </div>
        ${articles}
        ${notes}
      </div>`;
  }

  function renderLocations(project) {
    const section = document.getElementById('lokasi');
    if (!section) return;
    const locations = (project.brochure && project.brochure.locations) || [];
    const cards = locations.map((location, index) => {
      const amenities = (location.amenities || []).map((item) => `
        <div class="amenity">
          <span>${esc(item.name)}</span>
          <strong>${esc(item.minutes)} mnt</strong>
        </div>`).join('');
      return `
        <article class="loc-card${index === locations.length - 1 && locations.length % 2 === 1 ? ' loc-card--wide' : ''} reveal">
          <span class="loc-card-kicker">${location.number ? 'Lokasi ' + esc(location.number) : 'Lokasi'}${location.area ? ' - ' + esc(location.area) : ''}</span>
          <h3>${esc(location.name)}</h3>
          ${location.address ? `<p class="loc-address">${esc(location.address)}</p>` : ''}
          ${location.description ? `<p class="loc-desc">${esc(location.description)}</p>` : ''}
          ${amenities ? `<div class="amenities">${amenities}</div>` : ''}
          <a class="loc-link" href="#unit-${esc(location.id)}">Lihat pricelist unit</a>
        </article>`;
    }).join('');

    section.innerHTML = `
      <div class="wrap">
        <div class="section-head reveal">
          <span class="eyebrow">Lokasi dan Akses</span>
          <h2 id="locationsTitle">Lokasi Unit Andara</h2>
        </div>
        <div class="loc-grid">${cards}</div>
      </div>`;
  }

  function renderSteps(project) {
    const section = document.getElementById('cara');
    if (!section) return;
    const s = (project.brochure && project.brochure.steps) || {};
    const items = (s.items || []).map((item) => `
      <article class="step-card reveal">
        <span class="step-num">${esc(item.number || '')}</span>
        <div>
          <h3>${esc(item.title)}</h3>
          ${item.text ? `<p>${esc(item.text)}</p>` : ''}
        </div>
      </article>`).join('');

    section.innerHTML = `
      <div class="wrap">
        ${sectionHead(s.kicker, s.title || '', s.subtitle, 'stepsTitle')}
        <div class="steps-grid">${items}</div>
      </div>`;
  }

  function renderFaq(project) {
    const section = document.getElementById('faq');
    if (!section) return;
    const items = (project.faq || []).map((item) => `
      <div class="faq-item reveal">
        <button class="faq-q" type="button" aria-expanded="false">
          <span>${esc(item.question)}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-a">${sanitizeRichHtml(item.answer)}</div>
      </div>`).join('');
    if (!items) {
      section.hidden = true;
      return;
    }
    section.innerHTML = `
      <div class="wrap">
        <div class="section-head reveal">
          <span class="eyebrow">Tanya Jawab</span>
          <h2>Pertanyaan Umum</h2>
        </div>
        <div class="faq-list">${items}</div>
      </div>`;

    section.querySelectorAll('.faq-q').forEach((button) => {
      button.addEventListener('click', () => {
        const item = button.closest('.faq-item');
        const open = item.classList.toggle('is-open');
        button.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
  }

  function renderContact(project) {
    const section = document.getElementById('kontak');
    if (!section) return;
    const c = (project.brochure && project.brochure.contact) || {};
    const waHref = waLink(project);
    const phoneDigits = String(c.phone || '').replace(/\D/g, '');
    const phoneHref = phoneDigits ? `tel:${phoneDigits}` : '';
    const instagram = c.instagram || '';
    const facebook = c.facebook || '';
    const linktree = c.linktree || '';
    const instagramUrl = instagram ? 'https://instagram.com/' + instagram.replace(/^@/, '') : '';
    const linktreeUrl = linktree ? 'https://' + linktree.replace(/^https?:\/\//, '') : '';

    section.innerHTML = `
      <div class="wrap contact-grid">
        <div class="reveal">
          <span class="eyebrow">Kontak</span>
          <h2 id="contactTitle">${esc(c.ctaTitle || '')}</h2>
          ${c.ctaText ? `<p class="contact-text">${esc(c.ctaText)}</p>` : ''}
          <div class="contact-actions">
            <a class="btn btn-gold" href="${esc(waHref)}"${externalAttrs(waHref)}>WhatsApp ${esc(c.whatsappLabel || '')}</a>
            ${linktreeUrl ? `<a class="btn btn-outline-light" href="${esc(linktreeUrl)}"${externalAttrs(linktreeUrl)}>Linktree</a>` : ''}
          </div>
        </div>
        <div class="contact-card reveal">
          <h3>Marketing Gallery</h3>
          <ul class="contact-list">
            ${c.whatsappLabel ? `<li><span>WhatsApp</span><a href="${esc(waHref)}"${externalAttrs(waHref)}>${esc(c.whatsappLabel)}</a></li>` : ''}
            ${c.phone ? `<li><span>Telepon</span><a href="${esc(phoneHref)}">${esc(c.phone)}</a></li>` : ''}
            ${c.gallery ? `<li><span>Alamat</span><strong>${esc(c.gallery)}</strong></li>` : ''}
            ${instagram ? `<li><span>Instagram</span><a href="${esc(instagramUrl)}"${externalAttrs(instagramUrl)}>${esc(instagram)}</a></li>` : ''}
            ${facebook ? `<li><span>Facebook</span><strong>${esc(facebook)}</strong></li>` : ''}
            ${linktree ? `<li><span>Linktree</span><a href="${esc(linktreeUrl)}"${externalAttrs(linktreeUrl)}>${esc(linktree)}</a></li>` : ''}
          </ul>
        </div>
      </div>`;
  }

  function setupMotion(project) {
    const motionApi = window.TPTMotion;
    if (motionApi && motionApi.apply) {
      motionApi.apply(project.preset || 'subtle', { ignoreReducedMotion: false });
    }
    const reveals = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || (motionApi && motionApi.prefersReducedMotion && motionApi.prefersReducedMotion())) {
      reveals.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => observer.observe(el));
  }

  function setupScrollSpy() {
    const links = Array.from(document.querySelectorAll('.bottom-item'));
    if (!links.length || !('IntersectionObserver' in window)) return;
    const map = {};
    links.forEach((link) => { map[link.dataset.nav] = link; });
    const targets = ['beranda', 'harga', 'unit', 'lokasi', 'kontak']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.classList.remove('is-active'));
        const active = map[entry.target.id];
        if (active) active.classList.add('is-active');
      });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
    targets.forEach((target) => observer.observe(target));
  }

  function renderError() {
    const main = document.getElementById('konten');
    if (!main) return;
    main.innerHTML = `
      <div class="wrap" style="padding-block:96px">
        <span class="eyebrow">Andara Property Klaten</span>
        <h1 style="font-size:clamp(36px,6vw,64px)">Proyek belum dipublikasikan.</h1>
        <p style="margin-top:16px;color:var(--muted)">Silakan hubungi marketing untuk informasi terbaru.</p>
      </div>`;
  }

  async function init() {
    const project = await resolveProject();
    if (!project || !project.brochure) {
      renderError();
      return;
    }
    window.__BROCHURE_PROJECT__ = project;
    renderChrome(project);
    renderHero(project);
    renderWhy(project);
    renderType(project);
    renderPricing(project);
    renderWhyNow(project);
    renderUnits(project);
    renderLocations(project);
    renderSteps(project);
    renderFaq(project);
    renderContact(project);
    setupMotion(project);
    setupScrollSpy();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
