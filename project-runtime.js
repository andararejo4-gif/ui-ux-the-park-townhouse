(function () {
  'use strict';

  const BOOT = window.TPT_BOOTSTRAP_PROJECT || null;
  const params = new URLSearchParams(window.location.search || '');
  const isPreview = params.get('preview') === '1';
  const previewSlug = params.get('slug') || (BOOT && BOOT.slug) || 'the-park-sukoharjo';
  const previewKey = `tpt:preview:${previewSlug}`;
  const SECTION_PANEL_MAP = {
    Beranda: 'panelBeranda',
    Unit: 'panelUnit',
    Fasilitas: 'panelFasilitas',
    SuratCinta: 'panelSuratCinta',
    SitePlan: 'panelSitePlan',
    Mitra: 'panelMitra'
  };
  const SCHEME_UI = {
    cash_keras: { button: 'btnPayCashKeras', panel: 'panelCashKeras' },
    cash_tempo: { button: 'btnPayCashTempo', panel: 'panelCashTempo' },
    kpr: { button: 'btnPayKpr', panel: 'panelKpr' }
  };

  let current = BOOT;
  let promoObserver = null;
  let promoBadgeRaf = 0;
  let appliedPreviewDraft = null;

  function readPreviewDraft() {
    if (!isPreview) return null;
    try {
      const raw = window.localStorage.getItem(previewKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[char]));
  }

  function sanitizeClientHtml(html) {
    const text = String(html || '');
    if (!text) return '';
    const doc = new DOMParser().parseFromString(`<div>${text}</div>`, 'text/html');
    const allowed = new Set(['B', 'STRONG', 'I', 'EM', 'U', 'P', 'BR', 'UL', 'OL', 'LI', 'BLOCKQUOTE', 'H3', 'H4', 'A']);
    const walk = (node) => {
      const children = Array.from(node.childNodes);
      for (const child of children) {
        if (child.nodeType === 1) {
          if (!allowed.has(child.tagName)) {
            const parent = child.parentNode;
            while (child.firstChild) parent.insertBefore(child.firstChild, child);
            parent.removeChild(child);
            continue;
          }
          Array.from(child.attributes).forEach((attr) => {
            if (child.tagName === 'A' && attr.name === 'href') {
              if (/^(https?:\/\/|mailto:|tel:|\/)/i.test(attr.value) && !/^\s*(javascript|data|vbscript):/i.test(attr.value)) return;
            }
            if (child.tagName === 'A' && (attr.name === 'target' || attr.name === 'rel')) return;
            child.removeAttribute(attr.name);
          });
          if (child.tagName === 'A' && child.getAttribute('target') === '_blank') {
            child.setAttribute('rel', 'noopener noreferrer');
          }
          walk(child);
        } else if (child.nodeType === 8) {
          child.parentNode.removeChild(child);
        }
      }
    };
    walk(doc.body);
    return doc.body.firstElementChild ? doc.body.firstElementChild.innerHTML : '';
  }

  function byId(id) {
    return document.getElementById(id);
  }

  function setText(selector, value, root) {
    if (!value) return;
    const node = (root || document).querySelector(selector);
    if (node) node.textContent = value;
  }

  function setRich(selector, value, root) {
    const node = (root || document).querySelector(selector);
    if (!node) return;
    const clean = sanitizeClientHtml(value || '');
    node.innerHTML = clean;
    node.hidden = !clean;
  }

  function whatsappUrl(number, text) {
    const digits = String(number || '').replace(/[^\d]/g, '');
    if (!digits) return '';
    const query = text ? `?text=${encodeURIComponent(text)}` : '';
    return `https://wa.me/${digits}${query}`;
  }

  function money(value, project) {
    const pricing = (project && project.pricing) || {};
    try {
      return new Intl.NumberFormat(pricing.locale || 'id-ID', {
        style: 'currency',
        currency: pricing.currency || 'IDR',
        maximumFractionDigits: 0
      }).format(Number(value) || 0);
    } catch (_) {
      return `Rp ${Number(value || 0).toLocaleString('id-ID')}`;
    }
  }

  function formatDateLabel(value) {
    if (!value) return '';
    const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T23:59:59` : value);
    if (Number.isNaN(date.getTime())) return '';
    try {
      return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
    } catch (_) {
      return '';
    }
  }

  function applyMotion(project) {
    const motion = window.TPTMotion;
    const preset = motion
      ? motion.resolve(project.preset, project.slug, !isPreview)
      : (project.preset || 'subtle');
    if (motion) {
      motion.apply(preset, { slug: project.slug, ignoreReducedMotion: isPreview });
    } else {
      document.documentElement.setAttribute('data-motion', preset);
    }
    document.documentElement.setAttribute('data-project', project.slug || '');
  }

  function applySeo(project) {
    const seo = project.seo || {};
    if (seo.title) document.title = seo.title;
    const ensureMeta = (attr, key, content) => {
      if (!content) return;
      let node = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!node) {
        node = document.createElement('meta');
        node.setAttribute(attr, key);
        document.head.appendChild(node);
      }
      node.setAttribute('content', content);
    };
    ensureMeta('name', 'description', seo.description);
    ensureMeta('property', 'og:title', seo.title);
    ensureMeta('property', 'og:description', seo.description);
    ensureMeta('property', 'og:image', seo.ogImage);
    ensureMeta('name', 'twitter:card', 'summary_large_image');
    ensureMeta('name', 'tpt-tracking-pixel', seo.trackingPixel);
    if (seo.canonical) {
      let link = document.head.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = seo.canonical;
    }
  }

  function applyBrand(project) {
    const brand = project.brand || {};
    if (brand.name) {
      document.querySelectorAll('.brand-name').forEach((node) => { node.textContent = brand.name.toUpperCase(); });
      setText('#topPhotoEyebrow', brand.name.toUpperCase());
    }
    if (brand.location) {
      document.querySelectorAll('.brand-loc').forEach((node) => { node.textContent = brand.location; });
    }
    if (brand.logo) {
      document.querySelectorAll('.header-logo-emblem, .landing-logo').forEach((img) => {
        if (img.getAttribute('src') !== brand.logo) img.setAttribute('src', brand.logo);
        img.setAttribute('alt', `Logo ${brand.name || 'proyek'}`);
      });
    }
    if (brand.tagline) {
      const line1 = byId('topPhotoTitleLine1');
      const line2 = byId('topPhotoTitleLine2');
      const parts = brand.tagline.split(',').map((part) => part.trim()).filter(Boolean);
      if (line1 && parts.length) line1.textContent = parts.length > 1 ? `${parts[0]},` : parts[0];
      if (line2 && parts.length > 1) line2.textContent = parts.slice(1).join(', ');
    }
    const number = String(brand.whatsapp || '').replace(/[^\d]/g, '');
    if (number && !isPreview) {
      document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
        try {
          const url = new URL(link.href);
          const next = whatsappUrl(number, url.searchParams.get('text') || '');
          if (next) link.setAttribute('href', next);
        } catch (_) { /* keep original link */ }
      });
    }
  }

  function applySections(project) {
    const sections = Array.isArray(project.sections) ? project.sections : [];
    const sorted = sections.slice().sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
    const bySectionId = new Map(sorted.map((item) => [item.id, item]));
    document.querySelectorAll('[data-project-section-off]').forEach((node) => node.classList.remove('project-section-off'));

    for (const [sectionId, panelId] of Object.entries(SECTION_PANEL_MAP)) {
      const config = bySectionId.get(sectionId);
      const enabled = !config || config.enabled !== false;
      const panel = byId(panelId);
      if (panel) panel.classList.toggle('project-section-off', !enabled);
      document.querySelectorAll(`[data-tab="${sectionId}"]`).forEach((button) => {
        button.hidden = !enabled;
        button.classList.toggle('project-section-off', !enabled);
      });
      const bottomButton = byId(`tabBtn${sectionId}`);
      if (bottomButton) {
        bottomButton.hidden = !enabled;
        bottomButton.classList.toggle('project-section-off', !enabled);
      }
    }

    const reorder = (container, buttons) => {
      if (!container || buttons.length < 2) return;
      const orderOf = (button) => {
        const id = button.dataset.tab || (button.id || '').replace(/^tabBtn/, '');
        const config = bySectionId.get(id);
        return config ? Number(config.order) || 0 : 999;
      };
      buttons.slice().sort((a, b) => orderOf(a) - orderOf(b)).forEach((button) => container.appendChild(button));
    };
    reorder(document.querySelector('.bottom-bar-tabs'), Array.from(document.querySelectorAll('.bottom-bar-tabs .bottom-nav-tab')));
    reorder(document.querySelector('.landing-desktop-nav'), Array.from(document.querySelectorAll('.landing-desktop-nav [data-tab]')));
  }

  function applyActiveSectionFallback(project) {
    const sections = Array.isArray(project.sections) ? project.sections : [];
    const sorted = sections.slice().sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
    const firstEnabled = sorted.find((item) => item.enabled !== false && SECTION_PANEL_MAP[item.id]);
    const activePanel = document.querySelector('.landing-tab-panel.is-active');
    if (activePanel && activePanel.classList.contains('project-section-off') && firstEnabled && typeof window.switchLandingTab === 'function') {
      window.switchLandingTab(firstEnabled.id);
    }
  }

  function applySchemes(project) {
    const schemes = (project.pricing && Array.isArray(project.pricing.schemes)) ? project.pricing.schemes : [];
    if (!schemes.length) return;
    const enabledById = new Map(schemes.map((item) => [item.id, item.enabled !== false]));
    let firstEnabled = null;
    for (const [schemeId, ui] of Object.entries(SCHEME_UI)) {
      const enabled = enabledById.get(schemeId) !== false;
      if (enabled && !firstEnabled) firstEnabled = schemeId;
      const button = byId(ui.button);
      const panel = byId(ui.panel);
      if (button) {
        button.hidden = !enabled;
        button.classList.toggle('project-section-off', !enabled);
      }
      if (panel && !enabled) panel.style.display = 'none';
    }
    const activeButton = document.querySelector('.payment-tab-btn.is-active');
    if (activeButton && activeButton.hidden && firstEnabled) {
      const ui = SCHEME_UI[firstEnabled];
      const button = byId(ui.button);
      if (button && typeof window.selectPaymentScheme === 'function') {
        window.selectPaymentScheme(firstEnabled, button);
      }
    }
    for (const scheme of schemes) {
      const ui = SCHEME_UI[scheme.id];
      if (!ui) continue;
      const button = byId(ui.button);
      const label = button ? button.querySelector('span') : null;
      if (label && scheme.label) label.textContent = scheme.label;
    }
  }

  function applyPricing(project) {
    const pricing = project.pricing || {};
    const noteId = 'projectPricingNote';
    let note = byId(noteId);
    if (!pricing.notes && !pricing.termsUrl) {
      if (note) note.remove();
      return;
    }
    const host = byId('panelUnit') || byId('panelBeranda');
    if (!host) return;
    if (!note) {
      note = document.createElement('p');
      note.id = noteId;
      note.className = 'project-promo-guide';
      note.style.padding = '0 clamp(16px, 4vw, 48px)';
      note.style.maxWidth = 'var(--page-max, 1320px)';
      note.style.margin = '12px auto 24px';
      host.appendChild(note);
    }
    note.textContent = `Syarat dan ketentuan: ${pricing.notes || ''}`;
    if (pricing.termsUrl) {
      const link = document.createElement('a');
      link.href = pricing.termsUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = ' Baca ketentuan lengkap';
      link.style.color = '#11332a';
      link.style.fontWeight = '700';
      note.appendChild(link);
    }
  }

  function applyLoveLetter(project) {
    const love = project.loveLetter || {};
    const cta = byId('suratCtaSection');
    if (!cta) return;
    setText('.surat-cta-kicker', love.kicker, cta);
    setText('#suratCtaTitle', love.title, cta);
    const existingLead = cta.querySelector('.surat-cta-lead');
    if (existingLead && !existingLead.dataset.projectDefault) {
      existingLead.dataset.projectDefault = existingLead.innerHTML || '';
    }
    if (existingLead) {
      if (love.closing) existingLead.innerHTML = sanitizeClientHtml(love.closing);
      else if (existingLead.dataset.projectDefault) existingLead.innerHTML = existingLead.dataset.projectDefault;
    }
    const btnLabel = cta.querySelector('.surat-cta-btn > span:first-child');
    if (btnLabel && love.ctaLabel) btnLabel.textContent = love.ctaLabel;
    const card = cta.querySelector('.surat-cta-card');
    if (card) {
      if (love.ctaUrl) card.setAttribute('href', love.ctaUrl);
      else if (project.brand && project.brand.whatsapp) {
        card.setAttribute('href', whatsappUrl(project.brand.whatsapp, `Halo ${project.brand.name || ''}, saya membaca Surat Cinta dan ingin bertanya tentang kawasan ini.`));
      }
    }

    const magazine = document.querySelector('#panelSuratCinta .surat-magazine-container');
    if (!magazine) return;
    let block = byId('projectLoveLetterBody');
    const hasEditorial = Boolean(love.opening || love.body || love.quote);
    if (!hasEditorial) {
      if (block) block.remove();
      return;
    }
    if (!block) {
      block = document.createElement('section');
      block.id = 'projectLoveLetterBody';
      block.className = 'project-module project-reveal';
      magazine.insertBefore(block, cta);
    }
    const variants = Array.isArray(love.variants) ? love.variants : [];
    const chips = variants.length
      ? `<div class="project-love-variants" role="group" aria-label="Pilih varian surat">${variants.map((variant, index) => (
        `<button type="button" class="project-love-chip${index === -1 ? ' is-active' : ''}" data-variant-index="${index}" style="min-height:44px;padding:0 14px;margin:0 8px 8px 0;border:1px solid #e6dfd2;border-radius:10px;background:#fff;color:#11332a;font:inherit;cursor:pointer;">${escapeHtml(variant.name)}</button>`
      )).join('')}</div>`
      : '';
    const renderVariant = (data) => `
      <div class="project-module-inner" data-tone="${escapeHtml(data.tone || love.tone || 'tenang')}">
        ${data.opening ? `<div class="project-love-opening">${sanitizeClientHtml(data.opening)}</div>` : ''}
        ${data.body ? `<div class="project-love-body">${sanitizeClientHtml(data.body)}</div>` : ''}
        ${data.quote ? `<blockquote class="project-love-quote">${sanitizeClientHtml(data.quote)}</blockquote>` : ''}
        ${data.closing ? `<div class="project-love-closing">${sanitizeClientHtml(data.closing)}</div>` : ''}
      </div>`;
    block.innerHTML = `${chips}${renderVariant({ tone: love.tone, opening: love.opening, body: love.body, quote: love.quote })}`;
    block.querySelectorAll('[data-variant-index]').forEach((button) => {
      button.addEventListener('click', () => {
        const variant = variants[Number(button.dataset.variantIndex)];
        if (!variant) return;
        block.querySelectorAll('[data-variant-index]').forEach((node) => node.classList.toggle('is-active', node === button));
        const inner = block.querySelector('.project-module-inner');
        if (inner) inner.outerHTML = renderVariant(variant);
      });
    });
  }

  function activePromos(project) {
    const engine = window.TPTPromoEngine;
    const promos = Array.isArray(project.promos) ? project.promos : [];
    const cfg = project.promo || {};
    if (cfg.enabled === false) return [];
    if (engine) return promos.filter((promo) => engine.effectiveStatus(promo) === 'active');
    return promos.filter((promo) => promo.active !== false);
  }

  function promoValueText(promo) {
    if (promo.type === 'percent') return `Diskon ${Number(promo.value) || 0}%`;
    return `Potongan ${money(promo.value, current)}`;
  }

  function promoMetaText(promo) {
    const parts = [promoValueText(promo)];
    const quota = Number(promo.quota) || 0;
    const used = Number(promo.used) || 0;
    if (quota > 0) parts.push(`Sisa kuota ${Math.max(0, quota - used)}`);
    if (promo.endsAt) parts.push(`Berlaku s.d ${formatDateLabel(promo.endsAt)}`);
    if (promo.unitCodes && promo.unitCodes.length) parts.push(`Unit ${promo.unitCodes.join(', ')}`);
    return parts.join(' · ');
  }

  function applyPromoBanner(project) {
    const cfg = project.promo || {};
    const promos = activePromos(project);
    const host = byId('panelBeranda');
    let banner = byId('projectPromoBanner');
    const promoSectionEnabled = (project.sections || []).find((item) => item.id === 'Promo');
    const show = promos.length > 0 && cfg.showBanner !== false && (!promoSectionEnabled || promoSectionEnabled.enabled !== false);
    if (!show) {
      if (banner) banner.hidden = true;
      return;
    }
    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'projectPromoBanner';
      banner.className = 'project-promo-banner project-reveal';
      banner.setAttribute('role', 'status');
      if (host) host.insertBefore(banner, host.firstChild);
    }
    if (!banner) return;
    banner.hidden = false;
    const top = promos.slice().sort((a, b) => (Number(b.priority) || 0) - (Number(a.priority) || 0))[0];
    banner.innerHTML = `
      <div class="project-promo-banner-copy">
        <span class="project-promo-tag">${escapeHtml(top.badge || 'Promo Aktif')}</span>
        <span class="project-promo-banner-label">${escapeHtml(top.label)}</span>
        <span class="project-promo-banner-meta">${escapeHtml(promoMetaText(top))}</span>
      </div>
      <button type="button" class="project-promo-banner-link" data-promo-cta>Lihat Unit</button>
    `;
    const cta = banner.querySelector('[data-promo-cta]');
    if (cta) {
      cta.addEventListener('click', () => {
        if (typeof window.switchLandingTab === 'function') window.switchLandingTab('Unit');
      });
    }
    requestAnimationFrame(() => banner.classList.add('is-visible'));
  }

  function unitCodeFromNode(node) {
    if (!node || !node.getAttribute) return '';
    const raw = node.getAttribute('data-lot-id') || node.getAttribute('data-code') || node.getAttribute('data-unit') || '';
    const match = String(raw).toUpperCase().match(/[A-Z]\.\d{2}/);
    return match ? match[0] : String(raw).trim().toUpperCase();
  }

  function applyPromoBadges() {
    const cfg = current && current.promo ? current.promo : {};
    const promos = cfg.showBadge === false ? [] : activePromos(current || {});
    const withBadge = promos.filter((promo) => promo.badge);
    document.querySelectorAll('.project-promo-tag[data-auto-badge]').forEach((node) => node.remove());
    if (!withBadge.length) return;
    const nodes = document.querySelectorAll('.siteplan-lot-marker[data-lot-id], .kavling-pill-btn[data-lot-id]');
    nodes.forEach((node) => {
      if (node.querySelector('[data-auto-badge]')) return;
      const code = unitCodeFromNode(node);
      const promo = withBadge.find((item) => {
        const codes = Array.isArray(item.unitCodes) ? item.unitCodes : [];
        if (codes.length) return codes.map((c) => String(c).toUpperCase()).includes(code);
        return true;
      });
      if (!promo) return;
      const tag = document.createElement('span');
      tag.className = 'project-promo-tag';
      tag.setAttribute('data-auto-badge', '1');
      tag.textContent = promo.badge;
      node.appendChild(tag);
    });
  }

  function schedulePromoBadges() {
    if (promoBadgeRaf) return;
    promoBadgeRaf = requestAnimationFrame(() => {
      promoBadgeRaf = 0;
      applyPromoBadges();
    });
  }

  function observePromoBadges() {
    if (promoObserver || typeof MutationObserver === 'undefined') return;
    promoObserver = new MutationObserver(schedulePromoBadges);
    const roots = [byId('panelUnit'), byId('panelSitePlan'), byId('landingScrollContent')].filter(Boolean);
    roots.forEach((root) => promoObserver.observe(root, { childList: true, subtree: true }));
  }

  function renderFaqModule(project) {
    const faq = Array.isArray(project.faq) ? project.faq : [];
    if (!faq.length) return '';
    return `
      <div class="project-module-inner">
        <h3 class="project-module-title">Pertanyaan yang Sering Diajukan</h3>
        <p class="project-module-sub">Jawaban singkat untuk hal yang paling sering ditanyakan calon pembeli.</p>
        <div class="project-faq-list">
          ${faq.map((item, index) => `
            <div class="project-faq-item" data-faq-item>
              <button type="button" class="project-faq-q" aria-expanded="false" aria-controls="projectFaqPanel${index}" data-faq-toggle>
                <span>${escapeHtml(item.question)}</span>
                <span class="project-faq-icon" aria-hidden="true">+</span>
              </button>
              <div class="project-faq-a" id="projectFaqPanel${index}">
                <div class="project-faq-a-inner"><div class="project-faq-a-body">${sanitizeClientHtml(item.answer)}</div></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>`;
  }

  function renderLegalModule(project) {
    const items = Array.isArray(project.legal) ? project.legal : [];
    if (!items.length) return '';
    return `
      <div class="project-module-inner">
        <h3 class="project-module-title">Legalitas dan Dokumen</h3>
        <p class="project-module-sub">Dokumen yang bisa diperiksa sebelum Anda mengambil keputusan.</p>
        <div class="project-legal-grid">
          ${items.map((item) => `
            <article class="project-legal-card">
              <h4>${escapeHtml(item.title)}</h4>
              ${item.description ? `<p>${sanitizeClientHtml(item.description)}</p>` : ''}
              ${item.fileUrl ? `<a href="${escapeHtml(item.fileUrl)}" target="_blank" rel="noopener noreferrer" style="color:#11332a;font-weight:700;">Buka dokumen</a>` : ''}
            </article>
          `).join('')}
        </div>
      </div>`;
  }

  function renderTestimonialModule(project) {
    const items = Array.isArray(project.testimonials) ? project.testimonials : [];
    if (!items.length) return '';
    return `
      <div class="project-module-inner">
        <h3 class="project-module-title">Cerita Penghuni</h3>
        <p class="project-module-sub">Pengalaman yang dibagikan langsung oleh penghuni.</p>
        <div class="project-testimonial-grid">
          ${items.map((item) => `
            <article class="project-testimonial-card">
              <blockquote>${sanitizeClientHtml(item.quote)}</blockquote>
              <span class="project-testimonial-meta"><strong>${escapeHtml(item.name)}</strong>${item.role ? ` · ${escapeHtml(item.role)}` : ''}${item.verified ? ' · Terverifikasi' : ''}</span>
            </article>
          `).join('')}
        </div>
      </div>`;
  }

  function applyModules(project) {
    const host = byId('panelBeranda');
    if (!host) return;
    let container = byId('projectModules');
    const sectionEnabled = (id) => {
      const item = (project.sections || []).find((section) => section.id === id);
      return !item || item.enabled !== false;
    };
    const blocks = [];
    if (sectionEnabled('Faq')) {
      const html = renderFaqModule(project);
      if (html) blocks.push(`<section class="project-module project-reveal" data-project-module="faq">${html}</section>`);
    }
    if (sectionEnabled('Legal')) {
      const html = renderLegalModule(project);
      if (html) blocks.push(`<section class="project-module project-reveal" data-project-module="legal">${html}</section>`);
    }
    if (sectionEnabled('Testimoni')) {
      const html = renderTestimonialModule(project);
      if (html) blocks.push(`<section class="project-module project-reveal" data-project-module="testimoni">${html}</section>`);
    }
    if (!blocks.length) {
      if (container) container.remove();
      return;
    }
    if (!container) {
      container = document.createElement('div');
      container.id = 'projectModules';
      host.appendChild(container);
    }
    container.innerHTML = blocks.join('');
    container.querySelectorAll('[data-faq-toggle]').forEach((button) => {
      button.addEventListener('click', () => {
        const item = button.closest('[data-faq-item]');
        if (!item) return;
        const open = item.classList.toggle('is-open');
        button.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
    observeReveals(container);
  }

  function applySiteplan(project) {
    const site = project.siteplan || {};
    const panel = byId('panelSitePlan');
    if (!panel) return;
    const stage = byId('pageSiteplanZoomStage') || byId('siteplanZoomStage');
    const img = byId('pageSpImg') || byId('siteplanImg');
    const appOverlay = byId('pageSpLotsOverlay') || byId('siteplanLotsOverlay');
    let overlay = byId('projectSiteplanOverlay');

    if (site.mode !== 'config') {
      if (overlay) overlay.remove();
      if (appOverlay) appOverlay.style.display = '';
      return;
    }

    const clusters = Array.isArray(site.clusters) ? site.clusters : [];
    const points = Array.isArray(site.points) ? site.points : [];
    if (!stage || !img) return;

    const syncImage = () => {
      const title = (byId('pageSpClusterTitle') || byId('siteplanClusterTitle') || {}).textContent || '';
      const activeCluster = clusters.find((cluster) => title.toLowerCase().includes(cluster)) || clusters[0] || '';
      const activeTab = panel.querySelector('.f-sub-pill.is-active');
      const tabCluster = activeTab && /Osaka|Tokyo|Nagoya/i.test(activeTab.textContent || '')
        ? activeTab.textContent.trim().toLowerCase()
        : activeCluster;
      const useCluster = clusters.includes(tabCluster) ? tabCluster : activeCluster;
      const src = site.image || site.fallbackImage || '';
      if (!src) return;
      if (img.getAttribute('src') !== src) {
        img.onerror = () => {
          if (site.fallbackImage && img.getAttribute('src') !== site.fallbackImage) {
            img.setAttribute('src', site.fallbackImage);
          } else {
            img.hidden = true;
            let note = byId('projectSiteplanFallbackNote');
            if (!note) {
              note = document.createElement('p');
              note.id = 'projectSiteplanFallbackNote';
              note.className = 'project-sp-fallback-note';
              note.textContent = 'Gambar site plan belum tersedia.';
              stage.parentElement.appendChild(note);
            }
          }
        };
        img.setAttribute('src', src);
      }
      img.alt = site.image ? `Site plan ${project.name}` : img.alt;
      renderPoints(useCluster);
    };

    const renderPoints = (cluster) => {
      if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'projectSiteplanOverlay';
        overlay.className = 'siteplan-lots-overlay';
        overlay.style.display = 'block';
        stage.appendChild(overlay);
      }
      if (appOverlay) appOverlay.style.display = 'none';
      const visible = points.filter((point) => !point.cluster || point.cluster === cluster);
      overlay.innerHTML = '';
      const tooltip = ensurePointTooltip(stage);
      visible.forEach((point) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'project-sp-point';
        button.dataset.status = point.status || 'Tersedia';
        button.dataset.label = point.label || point.code;
        button.setAttribute('aria-label', `Kavling ${point.code}, status ${point.status || 'Tersedia'}`);
        button.style.setProperty('--x', String(point.x));
        button.style.setProperty('--y', String(point.y));
        button.style.setProperty('--w', String(point.w));
        button.style.setProperty('--h', String(point.h));
        if (point.status === 'Terjual') button.disabled = true;
        button.addEventListener('click', () => {
          overlay.querySelectorAll('.project-sp-point.is-active').forEach((node) => node.classList.remove('is-active'));
          button.classList.add('is-active');
          showPointTooltip(tooltip, point, project);
        });
        overlay.appendChild(button);
      });
    };

    syncImage();
    if (!panel.dataset.projectSiteplanBound) {
      panel.dataset.projectSiteplanBound = '1';
      const tabs = byId('pageSiteplanClusterTabs');
      if (tabs) tabs.addEventListener('click', () => setTimeout(syncImage, 40));
      const titleObserver = new MutationObserver(() => syncImage());
      const titleNode = byId('pageSpClusterTitle');
      if (titleNode) titleObserver.observe(titleNode, { childList: true, characterData: true, subtree: true });
    }
  }

  function ensurePointTooltip(stage) {
    let tip = byId('projectSiteplanTooltip');
    if (tip) return tip;
    tip = document.createElement('div');
    tip.id = 'projectSiteplanTooltip';
    tip.hidden = true;
    tip.style.cssText = 'position:absolute;left:12px;right:12px;bottom:12px;z-index:5;padding:14px 16px;border:1px solid #e6dfd2;border-radius:12px;background:#fbf9f4;color:#16241c;font-family:var(--font-sans,"Plus Jakarta Sans",sans-serif);font-size:13px;line-height:1.5;box-shadow:0 8px 24px rgba(17,51,42,.12);';
    const host = stage.parentElement || stage;
    host.appendChild(tip);
    return tip;
  }

  function showPointTooltip(tip, point, project) {
    tip.hidden = false;
    tip.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px;">
        <strong style="font-size:14px;color:#11332a;">Kavling ${escapeHtml(point.code)} · ${escapeHtml(point.status || 'Tersedia')}</strong>
        <button type="button" data-close-tip aria-label="Tutup detail kavling" style="min-width:44px;min-height:44px;border:0;background:transparent;font-size:20px;line-height:1;cursor:pointer;color:#5c6860;">&times;</button>
      </div>
      ${point.label ? `<div style="font-weight:600;margin-bottom:4px;">${escapeHtml(point.label)}</div>` : ''}
      ${point.detail ? `<div style="color:#5c6860;margin-bottom:8px;">${escapeHtml(point.detail)}</div>` : ''}
      <button type="button" data-open-detail style="min-height:44px;padding:0 16px;border:0;border-radius:10px;background:#11332a;color:#fbf9f4;font:inherit;font-weight:700;cursor:pointer;">Lihat Detail Unit</button>
    `;
    tip.querySelector('[data-close-tip]').addEventListener('click', () => { tip.hidden = true; });
    tip.querySelector('[data-open-detail]').addEventListener('click', () => {
      const cluster = point.cluster || (project.siteplan.clusters && project.siteplan.clusters[0]) || 'nagoya';
      if (typeof window.openUnitDetail === 'function') {
        window.openUnitDetail(cluster, point.code, {});
      } else if (typeof window.switchLandingTab === 'function') {
        window.switchLandingTab('Unit');
      }
    });
  }

  function applyMap(project) {
    const map = project.map || {};
    if (map.provider === 'embed' && map.embedUrl) {
      document.querySelectorAll('[data-project-map-embed]').forEach((node) => node.remove());
      const host = byId('mapVisualCard') || byId('mapLocationCard');
      if (host) {
        const frame = document.createElement('iframe');
        frame.setAttribute('data-project-map-embed', '1');
        frame.src = map.embedUrl;
        frame.title = `Peta lokasi ${project.name}`;
        frame.loading = 'lazy';
        frame.width = '100%';
        frame.height = '320';
        frame.style.cssText = 'border:0;border-radius:12px;margin-top:12px;background:#f1ede4;';
        host.appendChild(frame);
      }
    }
    if (map.provider === 'static' && map.staticImage) {
      const host = byId('mapVisualCard');
      if (host && !byId('projectMapStatic')) {
        const img = document.createElement('img');
        img.id = 'projectMapStatic';
        img.src = map.staticImage;
        img.alt = `Peta lokasi ${project.name}`;
        img.loading = 'lazy';
        img.width = 640;
        img.height = 420;
        img.style.cssText = 'display:block;width:100%;height:auto;border-radius:12px;margin-top:12px;border:1px solid #e6dfd2;';
        host.appendChild(img);
      }
    }
  }

  function observeReveals(root) {
    const scope = root || document;
    const nodes = scope.querySelectorAll('.project-reveal:not(.is-visible)');
    if (!nodes.length) return;
    const reduced = document.documentElement.getAttribute('data-motion') === 'off';
    if (reduced || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    nodes.forEach((node) => observer.observe(node));
  }

  function applyAll(project) {
    if (!project) return;
    current = project;
    applyMotion(project);
    applySeo(project);
    applyBrand(project);
    applySections(project);
    applySchemes(project);
    applyPricing(project);
    applyLoveLetter(project);
    applyPromoBanner(project);
    applyPromoBadges();
    applyModules(project);
    applySiteplan(project);
    applyMap(project);
    observeReveals(document);
    window.TPT_ACTIVE_PROJECT = project;
    window.dispatchEvent(new CustomEvent('tpt:project-ready', { detail: { project } }));
  }

  function boot() {
    const draft = readPreviewDraft();
    if (draft) appliedPreviewDraft = draft;
    const initial = appliedPreviewDraft || current;
    if (initial) applyAll(initial);
    if (initial) {
      setTimeout(() => applyActiveSectionFallback(current || initial), 0);
    }

    if (isPreview) {
      window.addEventListener('storage', (event) => {
        if (event.key !== previewKey || !event.newValue) return;
        try {
          const parsed = JSON.parse(event.newValue);
          if (parsed && typeof parsed === 'object') applyAll(parsed);
        } catch (_) { /* ignore malformed draft */ }
      });
    }

    observePromoBadges();
    window.addEventListener('load', () => {
      if (current) {
        applySchemes(current);
        applyPromoBadges();
        applySiteplan(current);
        setTimeout(() => applyActiveSectionFallback(current), 60);
      }
    });

    if (window.TPTMotion && !window.__tptMotionListener) {
      window.__tptMotionListener = true;
      const media = window.matchMedia('(prefers-reduced-motion: reduce)');
      const onChange = () => { if (current) applyMotion(current); };
      if (media.addEventListener) media.addEventListener('change', onChange);
    }
  }

  if (current || isPreview) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
  } else if (typeof fetch === 'function' && window.location.protocol !== 'file:') {
    fetch('/api/project', { headers: { Accept: 'application/json' } })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!data || !data.project) return;
        current = data.project;
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
        else boot();
      })
      .catch(() => {});
  }

  window.TPTProjectRuntime = {
    get current() { return current; },
    apply: applyAll,
    refreshBadges: schedulePromoBadges
  };
})();
