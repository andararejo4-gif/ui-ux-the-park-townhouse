(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TPTPromoEngine = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

  function normalizeCode(value) {
    return String(value || '').trim().toUpperCase();
  }

  function parseBoundary(value, endOfDay) {
    if (!value) return null;
    const text = String(value).trim();
    if (!text) return null;
    if (DATE_ONLY.test(text)) {
      const ms = Date.parse(`${text}T${endOfDay ? '23:59:59.999' : '00:00:00.000'}Z`);
      return Number.isFinite(ms) ? ms : null;
    }
    const ms = Date.parse(text);
    return Number.isFinite(ms) ? ms : null;
  }

  function effectiveStatus(promo, now) {
    if (!promo) return 'inactive';
    if (promo.active === false) return 'inactive';
    const nowMs = now instanceof Date ? now.getTime() : (Number.isFinite(now) ? Number(now) : Date.now());
    const start = parseBoundary(promo.startsAt ?? promo.starts_at, false);
    const end = parseBoundary(promo.endsAt ?? promo.ends_at, true);
    if (start !== null && nowMs < start) return 'scheduled';
    if (end !== null && nowMs > end) return 'expired';
    const quota = Number(promo.quota) || 0;
    const used = Number(promo.used) || 0;
    if (quota > 0 && used >= quota) return 'exhausted';
    return 'active';
  }

  function isActive(promo, now) {
    return effectiveStatus(promo, now) === 'active';
  }

  function promoAppliesToUnit(promo, unitCode) {
    const codes = Array.isArray(promo.unitCodes)
      ? promo.unitCodes
      : (Array.isArray(promo.unit_codes) ? promo.unit_codes : []);
    if (!codes.length) return true;
    const target = normalizeCode(unitCode);
    return codes.some((code) => normalizeCode(code) === target);
  }

  function discountFor(price, promo) {
    const base = Math.max(0, Number(price) || 0);
    const value = Number(promo.value) || 0;
    let discount = 0;
    if (promo.type === 'percent') discount = Math.round((base * value) / 100);
    else discount = Math.round(value);
    return Math.min(base, Math.max(0, discount));
  }

  function bestPromoPlan(price, promos, unitCode, now) {
    const base = Math.max(0, Number(price) || 0);
    const list = (Array.isArray(promos) ? promos : []).filter(
      (promo) => isActive(promo, now) && promoAppliesToUnit(promo, unitCode)
    );
    if (!list.length || base <= 0) {
      return { discount: 0, finalPrice: base, applied: [] };
    }

    const candidates = [];

    const stackable = list
      .filter((promo) => Boolean(promo.stackable))
      .sort((a, b) => (Number(b.priority) || 0) - (Number(a.priority) || 0) || (Number(a.id) || 0) - (Number(b.id) || 0));
    let cursor = base;
    let stackDiscount = 0;
    const stackApplied = [];
    for (const promo of stackable) {
      const discount = discountFor(cursor, promo);
      if (discount <= 0) continue;
      cursor -= discount;
      stackDiscount += discount;
      stackApplied.push({ promo, discount });
    }
    if (stackApplied.length) {
      candidates.push({ discount: stackDiscount, finalPrice: cursor, applied: stackApplied });
    }

    for (const promo of list.filter((item) => !item.stackable)) {
      const discount = discountFor(base, promo);
      if (discount <= 0) continue;
      candidates.push({ discount, finalPrice: base - discount, applied: [{ promo, discount }] });
    }

    if (!candidates.length) {
      return { discount: 0, finalPrice: base, applied: [] };
    }

    candidates.sort((a, b) => {
      if (b.discount !== a.discount) return b.discount - a.discount;
      if (a.applied.length !== b.applied.length) return a.applied.length - b.applied.length;
      return (Number(b.applied[0].promo.priority) || 0) - (Number(a.applied[0].promo.priority) || 0);
    });
    return candidates[0];
  }

  return {
    normalizeCode,
    parseBoundary,
    effectiveStatus,
    isActive,
    promoAppliesToUnit,
    discountFor,
    bestPromoPlan
  };
});
