/* ============================================================================
   Conecta Lab · Paulista — Motor de Gráficos SVG Interativos
   Renderiza gráficos responsivos de alta nitidez (Barras + Linha, Rosca, Colunas)
   com tooltips interativos e compatibilidade total com impressão/PDF.
   ============================================================================ */

const CLCharts = (() => {
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function formatShortBRL(val) {
    if (Math.abs(val) >= 1000) return 'R$ ' + (val / 1000).toFixed(1).replace('.', ',') + 'k';
    return 'R$ ' + Math.round(val);
  }

  /**
   * Gráfico combinado: Barras de Receita e Despesa + Linha de Lucro Líquido
   * series: [{ label, revenue, expense, net }]
   */
  function comboBarLine(series, options = {}) {
    if (!series || !series.length) {
      return '<div class="chart-empty">Adicione lançamentos para visualizar o gráfico de evolução.</div>';
    }
    const W = 680;
    const H = 290;
    const pad = { top: 24, right: 20, bottom: 42, left: 62 };
    const innerW = W - pad.left - pad.right;
    const innerH = H - pad.top - pad.bottom;

    const maxVal = Math.max(
      100,
      ...series.map(d => Math.max(d.revenue || 0, d.expense || 0, d.net || 0))
    );
    const niceMax = Math.ceil(maxVal / 1000) * 1000 || Math.ceil(maxVal / 100) * 100;

    const yOf = (val) => pad.top + innerH - (Math.max(0, val) / niceMax) * innerH;
    const step = innerW / series.length;
    const barW = Math.min(26, Math.max(12, step * 0.28));

    // Grid horizontal lines (5 steps)
    let gridHtml = '';
    for (let i = 0; i <= 4; i++) {
      const v = (niceMax / 4) * i;
      const y = yOf(v);
      gridHtml += `
        <line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${W - pad.right}" y2="${y.toFixed(1)}" class="chart-grid" />
        <text x="${pad.left - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" class="chart-axis-text">${esc(formatShortBRL(v))}</text>
      `;
    }

    let barsHtml = '';
    const linePts = [];

    series.forEach((d, idx) => {
      const cx = pad.left + step * idx + step / 2;
      const revH = Math.max(2, innerH - (yOf(d.revenue) - pad.top));
      const expH = Math.max(2, innerH - (yOf(d.expense) - pad.top));
      const revY = yOf(d.revenue);
      const expY = yOf(d.expense);
      const netY = yOf(d.net);

      linePts.push({ x: cx, y: netY, d });

      const tip = `${d.label}: Receita ${CLData.formatBRL(d.revenue)} · Despesas ${CLData.formatBRL(d.expense)} · Resultado ${CLData.formatBRL(d.net)}`;

      barsHtml += `
        <g class="chart-group" data-tooltip="${esc(tip)}">
          <rect x="${(cx - barW - 2).toFixed(1)}" y="${revY.toFixed(1)}" width="${barW.toFixed(1)}" height="${revH.toFixed(1)}" rx="6" class="chart-bar-primary" />
          <rect x="${(cx + 2).toFixed(1)}" y="${expY.toFixed(1)}" width="${barW.toFixed(1)}" height="${expH.toFixed(1)}" rx="6" class="chart-bar-secondary" />
          <rect x="${(pad.left + step * idx).toFixed(1)}" y="${pad.top}" width="${step.toFixed(1)}" height="${innerH}" fill="transparent" class="chart-hit" />
          <text x="${cx.toFixed(1)}" y="${H - 14}" text-anchor="middle" class="chart-axis-text chart-x-label">${esc(d.label)}</text>
        </g>
      `;
    });

    const polyPath = linePts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    const dotsHtml = linePts.map(p => {
      const tip = `${p.d.label} · Resultado líquido: ${CLData.formatBRL(p.d.net)}`;
      return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5" class="chart-line-dot" data-tooltip="${esc(tip)}" />`;
    }).join('');

    return `
      <div class="chart-wrap" data-chart-container>
        <div class="chart-legend">
          <span><i class="dot dot-primary"></i>Receitas</span>
          <span><i class="dot dot-secondary"></i>Despesas</span>
          <span><i class="dot dot-accent"></i>Resultado líquido</span>
        </div>
        <div class="chart-svg-box">
          <svg viewBox="0 0 ${W} ${H}" class="chart-svg" role="img" aria-label="${esc(options.ariaLabel || 'Gráfico de evolução financeira')}">
            ${gridHtml}
            ${barsHtml}
            <path d="${polyPath}" class="chart-line-path" />
            ${dotsHtml}
          </svg>
          <div class="chart-tooltip" hidden></div>
        </div>
        <div class="chart-scroll-hint">← Arraste para o lado para ver todos os meses →</div>
      </div>
    `;
  }

  /**
   * Gráfico de Rosca (Donut Chart) com legenda lateral e valor central
   * items: [{ label, value, color }]
   */
  function donutChart(items, options = {}) {
    const valid = (items || []).filter(i => i.value > 0);
    const total = valid.reduce((sum, i) => sum + i.value, 0);
    if (!total) {
      return '<div class="chart-empty">Sem dados suficientes para exibir a distribuição.</div>';
    }

    const palette = ['#2563eb', '#0d9488', '#f59e0b', '#7c3aed', '#e11d48', '#0284c7'];
    const size = 210;
    const cx = size / 2;
    const cy = size / 2;
    const r = 74;
    const circumference = 2 * Math.PI * r;
    let offset = 0;

    const segments = valid.map((item, idx) => {
      const pct = item.value / total;
      const dash = pct * circumference;
      const color = item.color || palette[idx % palette.length];
      const tip = `${item.label}: ${options.isCurrency ? CLData.formatBRL(item.value) : item.value + (options.unit || '')} (${Math.round(pct * 100)}%)`;
      const circle = `
        <circle
          cx="${cx}" cy="${cy}" r="${r}"
          fill="none"
          stroke="${color}"
          stroke-width="26"
          stroke-dasharray="${dash.toFixed(2)} ${(circumference - dash).toFixed(2)}"
          stroke-dashoffset="${(-offset).toFixed(2)}"
          transform="rotate(-90 ${cx} ${cy})"
          class="donut-seg"
          data-tooltip="${esc(tip)}"
        />
      `;
      offset += dash;
      return { ...item, pct, color, circle };
    });

    const centerVal = options.centerValue || (options.isCurrency ? formatShortBRL(total) : String(total));
    const centerSub = options.centerLabel || 'Total';

    return `
      <div class="donut-layout" data-chart-container>
        <div class="donut-svg-wrap">
          <svg viewBox="0 0 ${size} ${size}" class="donut-svg" role="img" aria-label="${esc(options.ariaLabel || 'Gráfico de distribuição')}">
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e9eef7" stroke-width="26" />
            ${segments.map(s => s.circle).join('')}
            <text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-center-val">${esc(centerVal)}</text>
            <text x="${cx}" y="${cy + 16}" text-anchor="middle" class="donut-center-sub">${esc(centerSub)}</text>
          </svg>
          <div class="chart-tooltip" hidden></div>
        </div>
        <ul class="donut-legend">
          ${segments.map(s => `
            <li>
              <span class="donut-leg-left"><i style="background:${s.color}"></i>${esc(s.label)}</span>
              <span class="donut-leg-right"><strong>${Math.round(s.pct * 100)}%</strong> <small>${esc(options.isCurrency ? CLData.formatBRL(s.value) : s.value + (options.unit || ''))}</small></span>
            </li>
          `).join('')}
        </ul>
      </div>
    `;
  }

  /**
   * Gráfico de Barras Verticais simples (ideal para Horas de Estudo / Atividade Semanal)
   * items: [{ label, value, target }]
   */
  function verticalBars(items, options = {}) {
    if (!items || !items.length) {
      return '<div class="chart-empty">Nenhum registro encontrado neste período.</div>';
    }
    const W = 580;
    const H = 240;
    const pad = { top: 24, right: 20, bottom: 38, left: 48 };
    const innerW = W - pad.left - pad.right;
    const innerH = H - pad.top - pad.bottom;

    const maxVal = Math.max(options.target || 0, ...items.map(i => i.value || 0), 30);
    const niceMax = Math.ceil(maxVal / 20) * 20;
    const yOf = (v) => pad.top + innerH - (Math.max(0, v) / niceMax) * innerH;
    const step = innerW / items.length;
    const barW = Math.min(46, step * 0.48);

    let grid = '';
    for (let i = 0; i <= 4; i++) {
      const v = Math.round((niceMax / 4) * i);
      const y = yOf(v);
      grid += `
        <line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${W - pad.right}" y2="${y.toFixed(1)}" class="chart-grid" />
        <text x="${pad.left - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" class="chart-axis-text">${v}${esc(options.unit || '')}</text>
      `;
    }

    let targetLine = '';
    if (options.target) {
      const ty = yOf(options.target);
      targetLine = `
        <line x1="${pad.left}" y1="${ty.toFixed(1)}" x2="${W - pad.right}" y2="${ty.toFixed(1)}" class="chart-target-line" />
        <text x="${W - pad.right}" y="${(ty - 6).toFixed(1)}" text-anchor="end" class="chart-target-text">Meta: ${options.target}${esc(options.unit || '')}</text>
      `;
    }

    const bars = items.map((item, idx) => {
      const cx = pad.left + step * idx + step / 2;
      const y = yOf(item.value);
      const h = Math.max(3, innerH - (y - pad.top));
      const tip = `${item.label}: ${item.value}${options.unit || ''}`;
      return `
        <g class="chart-group" data-tooltip="${esc(tip)}">
          <rect x="${(cx - barW / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="8" class="chart-bar-primary" />
          <text x="${cx.toFixed(1)}" y="${(y - 7).toFixed(1)}" text-anchor="middle" class="chart-val-top">${item.value}${esc(options.unit || '')}</text>
          <text x="${cx.toFixed(1)}" y="${H - 12}" text-anchor="middle" class="chart-axis-text">${esc(item.label)}</text>
        </g>
      `;
    }).join('');

    return `
      <div class="chart-wrap" data-chart-container>
        <div class="chart-svg-box">
          <svg viewBox="0 0 ${W} ${H}" class="chart-svg" role="img" aria-label="${esc(options.ariaLabel || 'Gráfico de colunas')}">
            ${grid}
            ${bars}
            ${targetLine}
          </svg>
          <div class="chart-tooltip" hidden></div>
        </div>
        <div class="chart-scroll-hint">← Arraste para o lado se necessário →</div>
      </div>
    `;
  }

  /**
   * Barras horizontais de Metas / Indicadores
   * items: [{ label, current, target, formattedCurrent, formattedTarget, color }]
   */
  function goalBars(items) {
    return `
      <div class="goal-bars">
        ${items.map(g => {
          const pct = Math.min(100, Math.round(((g.current || 0) / Math.max(1, g.target || 1)) * 100));
          return `
            <div class="goal-item">
              <div class="goal-top">
                <span><strong>${esc(g.label)}</strong></span>
                <span class="goal-nums">${esc(g.formattedCurrent)} <small>/ ${esc(g.formattedTarget)}</small> · <b>${pct}%</b></span>
              </div>
              <div class="goal-track">
                <span class="goal-fill" style="width:${pct}%;${g.color ? 'background:' + g.color : ''}"></span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  /**
   * Delegação global de tooltips para todos os gráficos SVG
   */
  function bindTooltips() {
    document.addEventListener('pointermove', (e) => {
      const target = e.target.closest('[data-tooltip]');
      document.querySelectorAll('.chart-tooltip').forEach(t => {
        if (!target || !t.closest('[data-chart-container]')?.contains(target)) {
          t.hidden = true;
        }
      });
      if (!target) return;
      const container = target.closest('[data-chart-container]');
      const tooltip = container?.querySelector('.chart-tooltip');
      if (!tooltip) return;

      const box = tooltip.parentElement.getBoundingClientRect();
      tooltip.textContent = target.dataset.tooltip;
      tooltip.hidden = false;

      let left = e.clientX - box.left;
      let top = e.clientY - box.top - 42;
      const tw = tooltip.offsetWidth || 180;
      left = Math.max(8, Math.min(box.width - tw - 8, left - tw / 2));
      if (top < 4) top = e.clientY - box.top + 16;

      tooltip.style.left = left + 'px';
      tooltip.style.top = top + 'px';
    });

    document.addEventListener('pointerleave', () => {
      document.querySelectorAll('.chart-tooltip').forEach(t => (t.hidden = true));
    }, true);
  }

  return {
    comboBarLine,
    donutChart,
    verticalBars,
    goalBars,
    bindTooltips
  };
})();
