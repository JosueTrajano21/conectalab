/* ============================================================================
   Conecta Lab · Paulista — Ícones SVG e componentes reutilizáveis de UI
   ============================================================================ */

const CLUI = (() => {
  const ICONS = {
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    book: '<path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0 0 4h13"/><path d="M6 21h13"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    briefcase: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
    pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',
    message: '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5a9 9 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 3 8.5 8.5 0 0 1 21 11.5z"/>',
    arrow: '<path d="m15 18-6-6 6-6"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    store: '<path d="M3 10h18l-2-6H5zM4 10v10h16V10M9 20v-7h6v7"/>',
    building: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1M9 21v-3h6v3"/>',
    spark: '<path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/>',
    send: '<path d="m22 2-7 20-4-9-9-4zM22 2 11 13"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    trendUp: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    crown: '<path d="m2 18 2-11 5 4 3-7 3 7 5-4 2 11z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    shield: '<path d="M12 2 4 5v6c0 5.5 3.4 10.3 8 11 4.6-.7 8-5.5 8-11V5l-8-3z"/><path d="m9 12 2 2 4-4"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
    star: '<path d="m12 2 3.1 6.3 7 1-5 4.9 1.2 6.9L12 18l-6.3 3.1 1.2-6.9-5-4.9 7-1z"/>',
    ticket: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2m0 10v2m0-8v2"/>',
    creditCard: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    qr: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zm4 4h3v3h-3zm0-4h3m-7 7h3"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M2 14h4M10 8h4M18 16h4"/>'
  };

  function icon(name, cls = '') {
    return `<svg viewBox="0 0 24 24" aria-hidden="true" class="ico ${cls}">${ICONS[name] || ICONS.spark}</svg>`;
  }

  function esc(v) {
    return String(v ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function link(path, label, cls = '') {
    return `<a href="#/${path}" class="${cls}">${label}</a>`;
  }

  function brand(href = '#/') {
    return `
      <a href="${href}" class="brand">
        <span class="brand-mark">${icon('store')}</span>
        <span class="brand-text">
          <strong>Conecta Lab</strong>
          <small>Paulista · PE</small>
        </span>
      </a>
    `;
  }

  function initials(name) {
    const parts = String(name || 'CL').trim().split(/\s+/);
    return ((parts[0]?.[0] || '') + (parts[1]?.[0] || parts[0]?.[1] || '')).toUpperCase() || 'CL';
  }

  function roleBadge(role) {
    return role === 'company'
      ? `<span class="role-badge company">${icon('building')} Conta Empresa</span>`
      : `<span class="role-badge client">${icon('user')} Conta Cliente</span>`;
  }

  function planPriceDisplay(plan, cycle) {
    const price = cycle === 'annual' ? plan.annualPrice : plan.monthlyPrice;
    if (price === 0) {
      return `<div class="plan-price"><strong>R$ 0</strong><span>/mês</span></div><small class="plan-subnote">Grátis para sempre</small>`;
    }
    const formatted = price.toFixed(2).replace('.', ',');
    const note = cycle === 'annual'
      ? `Cobrança anual · Economize 20%`
      : `Cobrança mensal · Cancele quando quiser`;
    return `<div class="plan-price"><strong>R$ ${formatted}</strong><span>/mês</span></div><small class="plan-subnote">${note}</small>`;
  }

  function planCard(plan, options = {}) {
    const {
      cycle = 'monthly',
      isCurrent = false,
      isSelected = false,
      selectable = false,
      ctaLabel = null,
      ctaAction = 'select-plan',
      role = 'company'
    } = options;

    const classes = [
      'plan-card',
      plan.highlighted ? 'highlighted' : '',
      isSelected ? 'selected' : '',
      isCurrent ? 'current' : ''
    ].filter(Boolean).join(' ');

    const btnText = isCurrent
      ? 'Plano atual'
      : (ctaLabel || (plan.monthlyPrice === 0 ? 'Começar gratuitamente' : `Escolher ${plan.name}`));

    return `
      <article class="${classes}" ${selectable ? `data-action="${ctaAction}" data-plan="${plan.id}" data-role="${role}"` : ''}>
        <div class="plan-card-head">
          <div>
            <h3>${esc(plan.name)}</h3>
            <p>${esc(plan.tagline)}</p>
          </div>
          ${plan.badge ? `<span class="plan-badge">${esc(plan.badge)}</span>` : ''}
        </div>
        ${planPriceDisplay(plan, cycle)}
        <ul class="plan-features">
          ${plan.features.map(f => `
            <li class="${f.included ? 'inc' : 'exc'}">
              <span class="pf-icon">${icon(f.included ? 'check' : 'x')}</span>
              <span>${esc(f.label)}</span>
            </li>
          `).join('')}
        </ul>
        <div class="plan-card-foot">
          ${selectable
            ? `<button type="button" class="btn ${isSelected ? '' : 'outline'} full" data-action="${ctaAction}" data-plan="${plan.id}" data-role="${role}">${isSelected ? `${icon('check')} Plano selecionado` : esc(btnText)}</button>`
            : isCurrent
              ? `<button type="button" class="btn ghost full" disabled>${icon('check')} Seu plano ativo</button>`
              : `<button type="button" class="btn ${plan.highlighted ? '' : 'outline'} full" data-action="${ctaAction}" data-plan="${plan.id}" data-role="${role}">${esc(btnText)}</button>`
          }
        </div>
      </article>
    `;
  }

  function courseCard(course, user) {
    const plan = CLData.getPlan(user.role, user.planId);
    const unlocked = course.requiredTier <= plan.tier;
    const doneCount = (user.lessons?.[course.id] || []).length;
    const total = course.lessons.length;
    const pct = Math.round((doneCount / total) * 100);

    return `
      <article class="card course-card ${unlocked ? '' : 'locked'}">
        <div class="card-media">
          <img class="card-photo" src="${course.image}" alt="${esc(course.name)}" loading="lazy">
          <span class="media-badge ${course.requiredTier > 0 ? 'pro' : 'free'}">
            ${course.requiredTier > 0 ? icon(unlocked ? 'crown' : 'lock') : icon('spark')}
            ${esc(course.planLabel)}
          </span>
          ${pct === 100 ? `<span class="media-badge done">${icon('award')} Concluído</span>` : ''}
        </div>
        <div class="card-body">
          <div class="card-kicker">
            <span>${esc(course.category)} · ${esc(course.level)}</span>
            <b>${esc(course.duration)}</b>
          </div>
          <h3>${esc(course.name)}</h3>
          <p>${esc(course.summary)}</p>
          <div class="course-instructor">${icon('user')} ${esc(course.instructor)}</div>
          ${unlocked ? `
            <div class="course-meta">${doneCount} de ${total} aulas concluídas · <strong>${pct}%</strong></div>
            <div class="course-progress"><span style="width:${pct}%"></span></div>
            ${link('curso/' + course.id, pct === 100 ? `${icon('award')} Revisar ou emitir certificado` : (doneCount > 0 ? 'Continuar curso' : 'Iniciar curso'), 'btn full')}
          ` : `
            <div class="course-locked-note">${icon('lock')} Disponível a partir do plano <strong>${esc(course.planLabel)}</strong></div>
            <div class="card-actions">
              ${link('curso/' + course.id, 'Ver ementa', 'btn outline')}
              ${link('planos', 'Desbloquear', 'btn')}
            </div>
          `}
        </div>
      </article>
    `;
  }

  function businessCard(b, user = null, options = {}) {
    const isFav = user?.favorites?.includes(b.id);
    const showClientActions = !options.publicPreview;
    const userPlan = user ? CLData.getPlan(user.role, user.planId) : null;
    const hasCouponAccess = userPlan?.limits?.coupons;

    return `
      <article class="card business-card" data-search="${esc((b.name + ' ' + b.category + ' ' + b.neighborhood + ' ' + b.description).toLowerCase())}">
        <div class="card-media">
          <img class="card-photo" src="${b.image}" alt="${esc(b.name)}" loading="lazy">
          ${b.verified ? `<span class="media-badge verified">${icon('shield')} Verificado</span>` : ''}
          <span class="media-status ${b.open ? 'open' : ''}">${b.open ? 'Aberto agora' : 'Fechado'}</span>
        </div>
        <div class="card-body">
          <div class="card-kicker">
            <span>${esc(b.category)}</span>
            <b>${esc(b.neighborhood)}</b>
          </div>
          <h3>${esc(b.name)}</h3>
          <p>${esc(b.description)}</p>
          <div class="rating">
            <span class="star">★</span> <b>${Number(b.rating).toFixed(1).replace('.', ',')}</b>
            <span>(${b.reviewsCount} ${b.reviewsCount === 1 ? 'avaliação' : 'avaliações'})</span> · ${esc(b.distance)}
          </div>
          ${b.coupon ? `
            <div class="coupon-pill ${hasCouponAccess ? 'active' : ''}">
              ${icon('ticket')} <span>${esc(b.coupon)}</span>
            </div>
          ` : ''}
          <div class="card-actions">
            ${showClientActions
              ? `${link('negocio/' + b.id, 'Conhecer estabelecimento', 'btn')}
                 <button type="button" class="icon-btn ${isFav ? 'selected' : ''}" data-action="favorite" data-id="${b.id}" aria-label="${isFav ? 'Remover dos favoritos' : 'Salvar nos favoritos'}">${icon('heart')}</button>`
              : `${link('cadastro', 'Criar conta para interagir', 'btn outline full')}`
            }
          </div>
        </div>
      </article>
    `;
  }

  function modal(id, title, subtitle, bodyHtml) {
    return `
      <div class="modal-backdrop" id="${id}" data-action="close-modal-backdrop">
        <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="${id}-title">
          <div class="modal-head">
            <div>
              <h2 id="${id}-title">${title}</h2>
              ${subtitle ? `<p>${subtitle}</p>` : ''}
            </div>
            <button type="button" class="icon-btn" data-action="close-modal" aria-label="Fechar">${icon('x')}</button>
          </div>
          <div class="modal-body">${bodyHtml}</div>
        </div>
      </div>
    `;
  }

  return {
    icon,
    esc,
    link,
    brand,
    initials,
    roleBadge,
    planPriceDisplay,
    planCard,
    courseCard,
    businessCard,
    modal
  };
})();
