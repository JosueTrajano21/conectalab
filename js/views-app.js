/* ============================================================================
   Conecta Lab · Paulista — Views Autenticadas Personalizadas por Perfil
   Separação completa entre Conta Empresa (B2B) e Conta Cliente (Público Geral).
   ============================================================================ */

const CLAppViews = (() => {
  const { icon, esc, link, brand, initials, roleBadge, planCard, courseCard, businessCard, modal } = CLUI;

  function navItemsForRole(role) {
    if (role === 'company') {
      return [
        { path: 'painel', label: 'Painel', mobile: 'Painel', ico: 'home' },
        { path: 'relatorios', label: 'Relatórios', mobile: 'Relatórios', ico: 'chart' },
        { path: 'cursos', label: 'Cursos B2B', mobile: 'Cursos', ico: 'book' },
        { path: 'minhas-vagas', label: 'Minhas Vagas', mobile: 'Vagas', ico: 'briefcase' },
        { path: 'meu-negocio', label: 'Meu Negócio', mobile: 'Negócio', ico: 'store' },
        { path: 'rede', label: 'Rede Empresarial', mobile: 'Rede', ico: 'users', desktopOnly: true },
        { path: 'planos', label: 'Planos & Assinatura', mobile: 'Planos', ico: 'crown', desktopOnly: true }
      ];
    }
    return [
      { path: 'inicio', label: 'Início', mobile: 'Início', ico: 'home' },
      { path: 'explorar', label: 'Explorar Serviços', mobile: 'Serviços', ico: 'search' },
      { path: 'cursos', label: 'Cursos', mobile: 'Cursos', ico: 'book' },
      { path: 'vagas', label: 'Vagas Locais', mobile: 'Vagas', ico: 'briefcase' },
      { path: 'progresso', label: 'Meu Progresso', mobile: 'Progresso', ico: 'chart' },
      { path: 'comunidade', label: 'Comunidade', mobile: 'Rede', ico: 'users', desktopOnly: true },
      { path: 'planos', label: 'Planos & Benefícios', mobile: 'Planos', ico: 'crown', desktopOnly: true }
    ];
  }

  function appLayout(app, content, activeNav) {
    const user = app.currentUser;
    const plan = CLData.getPlan(user.role, user.planId);
    const navs = navItemsForRole(user.role);
    const homePath = user.role === 'company' ? 'painel' : 'inicio';
    const isMaxPlan = plan.tier >= 2;

    return `
      <div class="shell" data-role="${user.role}">
        <aside class="sidebar">
          ${brand('#/' + homePath)}

          <div class="side-profile-pill">
            ${roleBadge(user.role)}
            <div class="side-location">${icon('pin')} ${esc(user.neighborhood || 'Paulista')}, PE</div>
          </div>

          <nav class="nav-list" aria-label="Navegação principal">
            ${navs.map(n => `
              <a href="#/${n.path}" class="nav-link ${activeNav === n.path ? 'active' : ''}">
                ${icon(n.ico)}
                <span>${esc(n.label)}</span>
              </a>
            `).join('')}
          </nav>

          <div class="side-bottom">
            <div class="side-plan-row">
              <span class="plan-chip tier-${plan.tier}">${icon('crown')} Plano ${esc(plan.name)}</span>
            </div>
            ${isMaxPlan ? `
              <strong>Todos os recursos liberados</strong>
              <p>Você tem acesso completo aos cursos, relatórios avançados e suporte prioritário.</p>
              ${link('planos', 'Gerenciar assinatura', 'btn outline full sm')}
            ` : plan.tier === 1 ? `
              <strong>${user.role === 'company' ? 'Plano Profissional ativo' : 'Benefícios Conecta+ ativos'}</strong>
              <p>${user.role === 'company'
                ? 'Selo verificado, exportação CSV e visão anual liberados. Evolua para o Empresarial quando precisar.'
                : 'Cupons locais, cursos Conecta+ e destaque em vagas ativos. Conheça também o Carreira Pro.'}</p>
              ${link('planos', 'Gerenciar ou evoluir', 'btn outline full sm')}
            ` : `
              <strong>${user.role === 'company' ? 'Desbloqueie relatórios e cursos Pro' : 'Aproveite cursos e cupons locais'}</strong>
              <p>${user.role === 'company'
                ? 'Ganhe selo verificado, exportação CSV, visão anual e até 5 vagas ativas.'
                : 'Desbloqueie trilhas avançadas com certificado e descontos em parceiros.'}</p>
              ${link('planos', 'Conhecer planos', 'btn full sm')}
            `}
          </div>
        </aside>

        <div class="main-wrap">
          <header class="desktop-top">
            <div>
              <p class="eyebrow">${user.role === 'company' ? 'ÁREA EMPRESARIAL · GESTÃO & CRESCIMENTO' : 'PORTAL DO CLIENTE · SERVIÇOS & CARREIRA'}</p>
              <strong>${user.role === 'company' ? esc(user.business?.name || user.name) : `Paulista, Pernambuco`}</strong>
            </div>
            <div class="top-right">
              ${link('planos', `${icon('crown')} ${esc(plan.name)}`, `top-plan-pill tier-${plan.tier}`)}
              ${link('perfil', `
                <span class="mini-avatar">${esc(initials(user.name))}</span>
                <span class="top-user-meta">
                  <strong>${esc(user.name.split(' ')[0])}</strong>
                  <small>${user.role === 'company' ? 'Empresa' : 'Cliente'}</small>
                </span>
              `, 'top-user-link')}
              <button type="button" class="icon-btn" data-action="logout" title="Sair da conta" aria-label="Sair da conta">${icon('logout')}</button>
            </div>
          </header>

          <header class="mobile-header">
            ${brand('#/' + homePath)}
            <div class="mobile-top-actions">
              ${link('planos', `${icon('crown')} ${esc(plan.name)}`, `top-plan-pill tier-${plan.tier} compact`)}
              ${link('perfil', `<span class="mini-avatar sm">${esc(initials(user.name))}</span>`)}
            </div>
          </header>

          <main class="content" id="content">${content}</main>
        </div>

        <nav class="bottom-nav" aria-label="Navegação mobile">
          ${navs.filter(n => !n.desktopOnly).map(n => `
            <a href="#/${n.path}" class="bottom-link ${activeNav === n.path ? 'active' : ''}">
              ${icon(n.ico)}
              <span>${esc(n.mobile)}</span>
            </a>
          `).join('')}
        </nav>

        ${renderActiveModal(app)}
      </div>
    `;
  }

  /* ==========================================================================
     UTILITÁRIOS DE CÁLCULO PARA RELATÓRIOS DE DESEMPENHO
     ========================================================================== */
  function getCompanyRecords(app) {
    const user = app.currentUser;
    const owned = app.records.filter(r => !r.ownerEmail || r.ownerEmail === user.email);
    return owned.sort((a, b) => String(b.date).localeCompare(String(a.date)));
  }

  function filterCompanyRecords(records, period, category) {
    const monthOrder = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    let filtered = [...records];
    if (period === '30d') {
      filtered = filtered.filter(r => r.month === 'Nov' || (r.date && r.date >= '2026-11-01'));
    } else if (period === '3m') {
      filtered = filtered.filter(r => ['Set', 'Out', 'Nov'].includes(r.month));
    } else if (period === '6m') {
      filtered = filtered.filter(r => ['Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov'].includes(r.month));
    }
    if (category && category !== 'Todas') {
      filtered = filtered.filter(r => r.category === category);
    }
    // Sort chronologically for aggregation
    filtered.sort((a, b) => monthOrder.indexOf(a.month) - monthOrder.indexOf(b.month));
    return filtered;
  }

  function buildCompanyAnalytics(app, period = '6m', category = 'Todas') {
    const allRecs = getCompanyRecords(app);
    const recs = filterCompanyRecords(allRecs, period, category);

    let totalRevenue = 0;
    let totalExpense = 0;
    let completedCount = 0;
    const byMonth = {};
    const byCategory = {};
    const byChannel = {};

    const monthLabels = period === '30d'
      ? ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4']
      : period === '3m'
        ? ['Set', 'Out', 'Nov']
        : period === '12m'
          ? ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']
          : ['Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov'];

    monthLabels.forEach(m => { byMonth[m] = { label: m, revenue: 0, expense: 0, net: 0 }; });

    // For 12m view, pre-populate realistic earlier semester baseline so annual view feels full
    if (period === '12m' && category === 'Todas') {
      const early = {
        Jan: [5100, 2150], Fev: [5480, 2240], Mar: [5820, 2310], Abr: [5950, 2360], Mai: [6090, 2390]
      };
      Object.entries(early).forEach(([m, [rev, exp]]) => {
        byMonth[m] = { label: m, revenue: rev, expense: exp, net: rev - exp };
        totalRevenue += rev;
        totalExpense += exp;
      });
    }

    recs.forEach(r => {
      const amt = Number(r.amount) || 0;
      if (r.status === 'Concluído') completedCount++;

      let bucket = r.month;
      if (period === '30d') {
        const day = Number((r.date || '').split('-')[2]) || 15;
        bucket = day <= 7 ? 'Sem 1' : day <= 15 ? 'Sem 2' : day <= 23 ? 'Sem 3' : 'Sem 4';
      }

      if (!byMonth[bucket]) byMonth[bucket] = { label: bucket, revenue: 0, expense: 0, net: 0 };
      if (r.type === 'receita') {
        totalRevenue += amt;
        byMonth[bucket].revenue += amt;
        byCategory[r.category] = (byCategory[r.category] || 0) + amt;
        if (r.channel && r.channel !== 'Fornecedor') {
          byChannel[r.channel] = (byChannel[r.channel] || 0) + amt;
        }
      } else {
        totalExpense += amt;
        byMonth[bucket].expense += amt;
      }
      byMonth[bucket].net = byMonth[bucket].revenue - byMonth[bucket].expense;
    });

    const netProfit = totalRevenue - totalExpense;
    const margin = totalRevenue > 0 ? Math.round((netProfit / totalRevenue) * 100) : 0;

    // Current month (Nov) vs previous month (Oct) metrics for dynamic growth & goals
    const novRecs = allRecs.filter(r => r.month === 'Nov' || (r.date && r.date >= '2026-11-01'));
    const octRecs = allRecs.filter(r => r.month === 'Out');
    const novRevenue = novRecs.filter(r => r.type === 'receita').reduce((s, r) => s + Number(r.amount || 0), 0);
    const octRevenue = octRecs.filter(r => r.type === 'receita').reduce((s, r) => s + Number(r.amount || 0), 0);
    const monthlyGrowthPct = octRevenue > 0 ? Math.round(((novRevenue - octRevenue) / octRevenue) * 100) : 0;
    const novOrders = novRecs.filter(r => r.type === 'receita').length * 4; // represents orders grouped per entry

    return {
      records: [...recs].sort((a, b) => String(b.date).localeCompare(String(a.date))),
      totalRevenue,
      totalExpense,
      netProfit,
      margin,
      completedCount,
      novRevenue,
      monthlyGrowthPct,
      novOrders,
      series: monthLabels.map(m => byMonth[m]).filter(Boolean),
      categoryDist: Object.entries(byCategory).map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value),
      channelDist: Object.entries(byChannel).map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value)
    };
  }

  /* ==========================================================================
     VIEWS EXCLUSIVAS — PERFIL EMPRESA
     ========================================================================== */
  function companyDashboard(app) {
    const user = app.currentUser;
    const plan = CLData.getPlan('company', user.planId);
    const analytics = buildCompanyAnalytics(app, '6m', 'Todas');
    const myOpps = app.opportunities.filter(o => o.ownerEmail === user.email || o.businessId === user.businessId);
    const totalApplicants = myOpps.reduce((sum, o) => sum + (o.applicants?.length || 0), 0);
    const myCourses = CLData.getCoursesByRole('company');
    const doneLessons = Object.entries(user.lessons || {})
      .filter(([cid]) => myCourses.some(c => c.id === cid))
      .reduce((s, [, arr]) => s + arr.length, 0);
    const biz = app.businesses.find(b => b.id === user.businessId);
    const nextCourse = myCourses.find(c => c.requiredTier <= plan.tier && (user.lessons?.[c.id]?.length || 0) < c.lessons.length) || myCourses[0];

    return `
      <div class="page-head">
        <div>
          <p class="eyebrow">PAINEL DA EMPRESA · ${esc(user.business?.category || 'NEGÓCIO LOCAL')}</p>
          <h1>Olá, ${esc(user.name.split(' ')[0])}! ${plan.limits.verifiedBadge ? `<span class="verified-inline">${icon('shield')} Verificada</span>` : ''}</h1>
          <p>Acompanhe o desempenho de <strong>${esc(user.business?.name || 'sua empresa')}</strong>, gerencie vagas e capacite sua equipe.</p>
        </div>
        <div class="head-actions">
          <button type="button" class="btn outline" data-action="open-modal" data-modal="add-record">${icon('plus')} Registrar resultado</button>
          ${link('relatorios', `${icon('chart')} Abrir relatórios`, 'btn')}
        </div>
      </div>

      <!-- KPI GRID -->
      <section class="kpi-grid">
        <article class="kpi-card">
          <div class="kpi-top"><span>Receita no mês</span><span class="kpi-badge ${analytics.monthlyGrowthPct >= 0 ? 'up' : 'neutral'}">${analytics.monthlyGrowthPct >= 0 ? '+' : ''}${analytics.monthlyGrowthPct}% vs mês ant.</span></div>
          <strong>${CLData.formatBRL(analytics.novRevenue)}</strong>
          <small>Meta mensal: ${CLData.formatBRL(user.goals?.monthlyRevenue || 13500)}</small>
        </article>
        <article class="kpi-card">
          <div class="kpi-top"><span>Resultado líquido (6m)</span><span class="kpi-badge up">${analytics.margin}% margem</span></div>
          <strong>${CLData.formatBRL(analytics.netProfit)}</strong>
          <small>Receitas menos despesas operacionais</small>
        </article>
        <article class="kpi-card">
          <div class="kpi-top"><span>Candidatos em vagas</span><span class="kpi-badge neutral">${myOpps.length} ativa(s)</span></div>
          <strong>${totalApplicants}</strong>
          <small>Limite do plano: ${plan.limits.maxVacancies >= 99 ? 'Ilimitado' : plan.limits.maxVacancies + ' vagas'}</small>
        </article>
        <article class="kpi-card">
          <div class="kpi-top"><span>Avaliação na vitrine</span><span class="kpi-badge up">★ ${biz ? Number(biz.rating).toFixed(1).replace('.', ',') : 'Novo'}</span></div>
          <strong>${biz ? biz.reviewsCount : 0} ${biz && biz.reviewsCount === 1 ? 'avaliação' : 'avaliações'}</strong>
          <small>${doneLessons} ${doneLessons === 1 ? 'aula empresarial concluída' : 'aulas empresariais concluídas'}</small>
        </article>
      </section>

      <!-- QUICK ACTIONS B2B -->
      <section class="section">
        <div class="quick-grid">
          <button type="button" class="quick" data-action="open-modal" data-modal="add-record">
            <span class="quick-icon">${icon('plus')}</span>
            <span><strong>Lançar resultado</strong><small>Atualize seus gráficos agora</small></span>
          </button>
          <button type="button" class="quick" data-go="relatorios">
            <span class="quick-icon">${icon('chart')}</span>
            <span><strong>Gerar relatório</strong><small>Gráficos, PDF e CSV</small></span>
          </button>
          <button type="button" class="quick" data-go="minhas-vagas">
            <span class="quick-icon">${icon('briefcase')}</span>
            <span><strong>Gerenciar vagas</strong><small>Publicar e avaliar candidatos</small></span>
          </button>
          <button type="button" class="quick" data-go="cursos">
            <span class="quick-icon">${icon('book')}</span>
            <span><strong>Cursos B2B</strong><small>Trilhas exclusivas p/ empresas</small></span>
          </button>
        </div>
      </section>

      <!-- CHART PREVIEW + SIDE COLUMN -->
      <section class="section dashboard-two-col">
        <div class="panel">
          <div class="panel-head-row">
            <div>
              <h2>Evolução de Desempenho (Últimos 6 meses)</h2>
              <p class="muted">Passe o mouse nas barras para consultar os valores detalhados.</p>
            </div>
            ${link('relatorios', 'Relatório completo →', 'text-link')}
          </div>
          ${CLCharts.comboBarLine(analytics.series, { ariaLabel: 'Evolução financeira dos últimos 6 meses' })}
        </div>

        <div class="dash-side-stack">
          <div class="panel">
            <div class="panel-head-row">
              <h3>Próximo curso empresarial</h3>
              ${link('cursos', 'Ver todos', 'text-link')}
            </div>
            ${nextCourse ? `
              <div class="mini-course-box">
                <img src="${nextCourse.image}" alt="${esc(nextCourse.name)}">
                <div>
                  <span class="pill">${esc(nextCourse.category)}</span>
                  <h4>${esc(nextCourse.name)}</h4>
                  <small>${(user.lessons?.[nextCourse.id] || []).length} de ${nextCourse.lessons.length} aulas concluídas</small>
                  ${link('curso/' + nextCourse.id, 'Continuar trilha →', 'text-link')}
                </div>
              </div>
            ` : ''}
          </div>

          <div class="panel">
            <div class="panel-head-row">
              <h3>Candidatos recentes</h3>
              ${link('minhas-vagas', 'Gerenciar', 'text-link')}
            </div>
            ${myOpps.some(o => o.applicants?.length) ? `
              <div class="compact-list">
                ${myOpps.flatMap(o => (o.applicants || []).map(a => ({ ...a, oppTitle: o.title }))).slice(0, 3).map(ap => `
                  <div class="compact-row">
                    <span class="mini-avatar sm">${esc(initials(ap.name))}</span>
                    <div class="compact-info">
                      <strong>${esc(ap.name)}</strong>
                      <small>${esc(ap.oppTitle)} · ${esc(ap.date)}</small>
                    </div>
                    <span class="status-pill">${esc(ap.status)}</span>
                  </div>
                `).join('')}
              </div>
            ` : `<p class="muted">Publique uma vaga em Paulista para começar a receber candidaturas locais.</p>${link('minhas-vagas', 'Publicar primeira vaga', 'btn outline sm')}`}
          </div>
        </div>
      </section>
    `;
  }

  function companyReportsPage(app) {
    const user = app.currentUser;
    const plan = CLData.getPlan('company', user.planId);
    const period = app.ui.reportPeriod || '6m';
    const category = app.ui.reportCategory || 'Todas';
    const analytics = buildCompanyAnalytics(app, period, category);

    const goals = user.goals || { monthlyRevenue: 13500, monthlyOrders: 24, teamLessons: 12 };
    const companyCourses = CLData.getCoursesByRole('company');
    const doneLessons = Object.entries(user.lessons || {})
      .filter(([cid]) => companyCourses.some(c => c.id === cid))
      .reduce((s, [, arr]) => s + arr.length, 0);

    const periodLabels = { '30d': 'Últimos 30 dias', '3m': 'Últimos 3 meses', '6m': 'Últimos 6 meses', '12m': 'Visão anual (12 meses)' };

    return `
      <!-- Cabeçalho exclusivo para impressão/PDF -->
      <div class="print-header">
        <div>
          <strong>Conecta Lab Paulista · Relatório de Desempenho Empresarial</strong>
          <div class="print-title">${esc(user.business?.name || user.name)}</div>
          <p>Período: ${periodLabels[period]} · Categoria: ${esc(category)} · Emitido em ${new Date().toLocaleDateString('pt-BR')}</p>
        </div>
        <div class="print-meta">
          <span>Responsável: ${esc(user.name)}</span>
          ${user.business?.cnpj ? `<span>CNPJ: ${esc(user.business.cnpj)}</span>` : ''}
        </div>
      </div>

      <div class="page-head no-print">
        <div>
          <p class="eyebrow">INTELIGÊNCIA DO SEU TRABALHO</p>
          <h1>Relatório de Desempenho</h1>
          <p>Acompanhe seus resultados por meio de gráficos claros, registre entregas e gere relatórios prontos.</p>
        </div>
        <div class="head-actions">
          <button type="button" class="btn" data-action="open-modal" data-modal="add-record">${icon('plus')} Registrar resultado</button>
          <button type="button" class="btn outline" data-action="print-report">${icon('printer')} Gerar PDF / Imprimir</button>
          <button type="button" class="btn outline" data-action="export-csv">
            ${plan.limits.exportCsv ? icon('download') : icon('lock')} Exportar CSV
          </button>
        </div>
      </div>

      <!-- FILTROS DO RELATÓRIO -->
      <div class="report-toolbar panel no-print">
        <div class="toolbar-group">
          <label>Período de análise</label>
          <div class="chiprow">
            ${[
              { id: '30d', label: '30 dias', pro: false },
              { id: '3m', label: '3 meses', pro: false },
              { id: '6m', label: '6 meses', pro: false },
              { id: '12m', label: 'Anual (12m)', pro: !plan.limits.annualComparison }
            ].map(p => `
              <button type="button" class="chip ${period === p.id ? 'active' : ''}" data-action="report-period" data-value="${p.id}">
                ${p.pro ? icon('lock') : ''} ${p.label}
              </button>
            `).join('')}
          </div>
        </div>
        <div class="toolbar-group">
          <label for="rep-cat">Filtrar categoria</label>
          <select id="rep-cat" data-action-change="report-category">
            ${['Todas', 'Vendas B2B', 'Loja Física', 'Encomendas', 'Serviços', 'Operação'].map(c =>
              `<option value="${c}" ${category === c ? 'selected' : ''}>${c}</option>`
            ).join('')}
          </select>
        </div>
      </div>

      <!-- KPI SUMMARY -->
      <section class="kpi-grid section-sm">
        <article class="kpi-card">
          <div class="kpi-top"><span>Receita total</span><span class="kpi-badge up">Entradas</span></div>
          <strong>${CLData.formatBRL(analytics.totalRevenue)}</strong>
          <small>${periodLabels[period]}</small>
        </article>
        <article class="kpi-card">
          <div class="kpi-top"><span>Despesas operacionais</span><span class="kpi-badge neutral">Saídas</span></div>
          <strong>${CLData.formatBRL(analytics.totalExpense)}</strong>
          <small>Custos registrados no período</small>
        </article>
        <article class="kpi-card highlight">
          <div class="kpi-top"><span>Resultado líquido</span><span class="kpi-badge up">${analytics.margin}% margem</span></div>
          <strong>${CLData.formatBRL(analytics.netProfit)}</strong>
          <small>${analytics.netProfit >= 0 ? 'Operação positiva no período' : 'Atenção aos custos do período'}</small>
        </article>
        <article class="kpi-card">
          <div class="kpi-top"><span>Atividades concluídas</span><span class="kpi-badge neutral">${analytics.records.length} registros</span></div>
          <strong>${analytics.completedCount}</strong>
          <small>Entregas e lançamentos finalizados</small>
        </article>
      </section>

      <!-- GRÁFICO PRINCIPAL: BARRAS + LINHA -->
      <section class="section">
        <div class="panel">
          <div class="panel-head-row">
            <div>
              <h2>Evolução Financeira & Resultado Líquido</h2>
              <p class="muted">Comparativo visual entre receitas, despesas e resultado obtido em cada período.</p>
            </div>
            <span class="pill">${periodLabels[period]}</span>
          </div>
          ${CLCharts.comboBarLine(analytics.series, { ariaLabel: 'Gráfico combinado de receitas, despesas e resultado líquido' })}
        </div>
      </section>

      <!-- GRÁFICOS DE ROSCA (CATEGORIA + CANAIS) -->
      <section class="section two-equal-col">
        <div class="panel">
          <div class="panel-head-row">
            <div>
              <h3>Receita por categoria</h3>
              <p class="muted">Onde sua empresa gera mais faturamento</p>
            </div>
          </div>
          ${CLCharts.donutChart(analytics.categoryDist, { isCurrency: true, centerLabel: 'Receita' })}
        </div>

        <div class="panel">
          <div class="panel-head-row">
            <div>
              <h3>Origem dos clientes</h3>
              <p class="muted">Canais que mais convertem vendas</p>
            </div>
          </div>
          ${CLCharts.donutChart(analytics.channelDist, { isCurrency: true, centerLabel: 'Por canal' })}
        </div>
      </section>

      <!-- METAS DO MÊS -->
      <section class="section">
        <div class="panel">
          <div class="panel-head-row">
            <div>
              <h2>Acompanhamento de Metas do Mês</h2>
              <p class="muted">Acompanhe o progresso das principais metas definidas para sua operação.</p>
            </div>
            <button type="button" class="btn outline sm no-print" data-action="open-modal" data-modal="edit-goals">${icon('sliders')} Ajustar metas</button>
          </div>
          ${CLCharts.goalBars([
            {
              label: 'Meta de Faturamento Mensal',
              current: analytics.novRevenue,
              target: goals.monthlyRevenue,
              formattedCurrent: CLData.formatBRL(analytics.novRevenue),
              formattedTarget: CLData.formatBRL(goals.monthlyRevenue),
              color: '#2563eb'
            },
            {
              label: 'Meta de Pedidos / Entregas Concluídas',
              current: analytics.novOrders,
              target: goals.monthlyOrders,
              formattedCurrent: `${analytics.novOrders} entregas`,
              formattedTarget: `${goals.monthlyOrders} entregas`,
              color: '#0d9488'
            },
            {
              label: 'Capacitação Empresarial (Aulas Concluídas)',
              current: doneLessons,
              target: goals.teamLessons,
              formattedCurrent: `${doneLessons} aulas`,
              formattedTarget: `${goals.teamLessons} aulas`,
              color: '#7c3aed'
            }
          ])}
        </div>
      </section>

      <!-- TABELA DE REGISTROS DE TRABALHO -->
      <section class="section">
        <div class="panel">
          <div class="panel-head-row">
            <div>
              <h2>Histórico de Lançamentos (${analytics.records.length})</h2>
              <p class="muted">Todos os resultados registrados no período selecionado.</p>
            </div>
            <button type="button" class="btn sm no-print" data-action="open-modal" data-modal="add-record">${icon('plus')} Novo lançamento</button>
          </div>

          ${analytics.records.length ? `
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Data</th>
                    <th>Descrição do trabalho</th>
                    <th>Categoria</th>
                    <th>Canal</th>
                    <th>Status</th>
                    <th class="num">Valor</th>
                    <th class="no-print"></th>
                  </tr>
                </thead>
                <tbody>
                  ${analytics.records.map(r => `
                    <tr>
                      <td>${esc(r.date.split('-').reverse().join('/'))}</td>
                      <td><strong>${esc(r.title)}</strong></td>
                      <td><span class="pill soft">${esc(r.category)}</span></td>
                      <td>${esc(r.channel || '—')}</td>
                      <td><span class="status-pill ${r.status === 'Concluído' ? 'done' : 'pending'}">${esc(r.status)}</span></td>
                      <td class="num ${r.type === 'receita' ? 'pos' : 'neg'}">
                        ${r.type === 'receita' ? '+' : '-'} ${CLData.formatBRL(r.amount)}
                      </td>
                      <td class="no-print">
                        <button type="button" class="icon-btn sm" data-action="delete-record" data-id="${r.id}" title="Excluir lançamento" aria-label="Excluir lançamento">${icon('trash')}</button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          ` : `<div class="empty">Nenhum lançamento encontrado para este filtro. Clique em "Registrar resultado" para adicionar.</div>`}
        </div>
      </section>
    `;
  }

  function companyVacanciesPage(app) {
    const user = app.currentUser;
    const plan = CLData.getPlan('company', user.planId);
    const myOpps = app.opportunities.filter(o => o.ownerEmail === user.email || o.businessId === user.businessId);
    const openCount = myOpps.filter(o => o.status !== 'Encerrada').length;
    const canPublish = openCount < plan.limits.maxVacancies;

    return `
      <div class="page-head">
        <div>
          <p class="eyebrow">RECRUTAMENTO LOCAL · EMPRESAS</p>
          <h1>Minhas Vagas e Candidatos</h1>
          <p>Publique oportunidades em Paulista e acompanhe os interessados diretamente pelo painel.</p>
        </div>
        <div class="head-actions">
          ${canPublish
            ? `<button type="button" class="btn" data-action="open-modal" data-modal="new-vacancy">${icon('plus')} Publicar nova vaga</button>`
            : `${link('planos', `${icon('crown')} Fazer upgrade para mais vagas`, 'btn')}`
          }
        </div>
      </div>

      <div class="quota-bar panel">
        <div>
          <strong>Uso do plano ${esc(plan.name)}:</strong>
          <span>${openCount} de ${plan.limits.maxVacancies >= 99 ? 'vagas ilimitadas' : `${plan.limits.maxVacancies} vaga(s) ativa(s)`}</span>
        </div>
        ${!canPublish ? `<span class="quota-warn">Limite atingido · ${link('planos', 'Aumentar limite →', 'text-link')}</span>` : `<span class="positive-tag">Disponível para publicação</span>`}
      </div>

      <section class="section">
        ${myOpps.length ? `
          <div class="vacancy-manage-list">
            ${myOpps.map(o => `
              <article class="panel vacancy-manage-card">
                <div class="vm-head">
                  <div>
                    <div class="vm-badges">
                      <span class="pill">${esc(o.type)}</span>
                      <span class="status-pill ${o.status === 'Encerrada' ? 'closed' : 'done'}">${esc(o.status || 'Aberta')}</span>
                    </div>
                    <h2>${esc(o.title)}</h2>
                    <p class="muted">${esc(o.area)} · ${esc(o.modality || 'Presencial')} · ${esc(o.salary || 'A combinar')}</p>
                  </div>
                  <div class="vm-actions">
                    <button type="button" class="btn outline sm" data-action="toggle-vacancy" data-id="${o.id}">
                      ${o.status === 'Encerrada' ? 'Reabrir vaga' : 'Encerrar vaga'}
                    </button>
                  </div>
                </div>

                <p class="vm-desc">${esc(o.desc)}</p>

                <div class="applicants-box">
                  <h4>${icon('users')} Candidatos recebidos (${(o.applicants || []).length})</h4>
                  ${(o.applicants || []).length ? `
                    <div class="applicants-list">
                      ${o.applicants.map((ap, idx) => `
                        <div class="applicant-row">
                          <div class="applicant-main">
                            <span class="mini-avatar sm">${esc(initials(ap.name))}</span>
                            <div>
                              <strong>${esc(ap.name)} ${ap.priority ? `<span class="priority-tag">${icon('spark')} Destaque</span>` : ''}</strong>
                              <small>${esc(ap.email)} · ${esc(ap.date)}</small>
                              <p>“${esc(ap.note)}”</p>
                            </div>
                          </div>
                          <div class="applicant-status">
                            <select data-action-change="applicant-status" data-opp="${o.id}" data-index="${idx}" aria-label="Status de ${esc(ap.name)}">
                              ${['Em análise', 'Entrevista', 'Selecionado', 'Arquivado'].map(st =>
                                `<option value="${st}" ${ap.status === st ? 'selected' : ''}>${st}</option>`
                              ).join('')}
                            </select>
                          </div>
                        </div>
                      `).join('')}
                    </div>
                  ` : `<p class="muted">Nenhum candidato inscrito nesta vaga ainda.</p>`}
                </div>
              </article>
            `).join('')}
          </div>
        ` : `
          <div class="empty">
            <h3>Você ainda não publicou vagas</h3>
            <p>Divulgue sua primeira oportunidade para talentos de Paulista.</p>
            <button type="button" class="btn" data-action="open-modal" data-modal="new-vacancy">${icon('plus')} Publicar vaga</button>
          </div>
        `}
      </section>
    `;
  }

  function companyBusinessPage(app) {
    const user = app.currentUser;
    const plan = CLData.getPlan('company', user.planId);
    const biz = app.businesses.find(b => b.id === user.businessId) || {
      id: user.businessId || ('biz-' + user.id),
      name: user.business?.name || '',
      category: user.business?.category || 'Comércio local',
      neighborhood: user.neighborhood || 'Paulista',
      address: user.business?.address || '',
      hours: user.business?.hours || 'Segunda a sábado · 8h às 18h',
      phone: user.phone || '',
      description: user.business?.description || '',
      coupon: user.business?.coupon || '',
      reviewsList: []
    };
    const bizMessages = app.messages.filter(m => m.businessId === biz.id);

    return `
      <div class="page-head">
        <div>
          <p class="eyebrow">VITRINE COMERCIAL & ATENDIMENTO</p>
          <h1>Meu Negócio</h1>
          <p>Gerencie como os clientes de Paulista enxergam sua empresa e responda mensagens recebidas.</p>
        </div>
        ${plan.limits.verifiedBadge ? `<span class="verified-inline lg">${icon('shield')} Empresa Verificada ativa</span>` : link('planos', `${icon('crown')} Ativar Selo Verificado`, 'btn outline')}
      </div>

      <div class="two-col">
        <section class="panel">
          <h2>Dados da Vitrine Pública</h2>
          <p class="muted">As alterações aparecem imediatamente na área Explorar Serviços dos Clientes.</p>

          <form id="company-business-form" class="stacked-form">
            <div class="form-row">
              <div class="field">
                <label for="cb-name">Nome comercial</label>
                <input id="cb-name" name="name" required value="${esc(biz.name)}">
              </div>
              <div class="field">
                <label for="cb-category">Categoria</label>
                <select id="cb-category" name="category">
                  ${['Padaria e café', 'Costura e ajustes', 'Flores e presentes', 'Beleza e bem-estar', 'Serviços e espaço', 'Alimentação', 'Comércio local', 'Consultoria e serviços'].map(c =>
                    `<option value="${c}" ${biz.category === c ? 'selected' : ''}>${c}</option>`
                  ).join('')}
                </select>
              </div>
            </div>
            <div class="form-row">
              <div class="field">
                <label for="cb-neighborhood">Bairro</label>
                <input id="cb-neighborhood" name="neighborhood" required value="${esc(biz.neighborhood)}">
              </div>
              <div class="field">
                <label for="cb-phone">WhatsApp / Telefone</label>
                <input id="cb-phone" name="phone" value="${esc(biz.phone || '')}">
              </div>
            </div>
            <div class="form-row">
              <div class="field">
                <label for="cb-address">Endereço completo</label>
                <input id="cb-address" name="address" value="${esc(biz.address || '')}" placeholder="Rua, número e referência">
              </div>
              <div class="field">
                <label for="cb-hours">Horário de funcionamento</label>
                <input id="cb-hours" name="hours" value="${esc(biz.hours || '')}">
              </div>
            </div>
            <div class="field">
              <label for="cb-desc">Apresentação do negócio</label>
              <textarea id="cb-desc" name="description" required>${esc(biz.description || '')}</textarea>
            </div>
            <div class="field">
              <label for="cb-coupon">Cupom promocional para clientes Conecta+ <small class="muted">(opcional)</small></label>
              <input id="cb-coupon" name="coupon" value="${esc(biz.coupon || '')}" placeholder="Ex.: 10% OFF no primeiro pedido">
            </div>
            <button type="submit" class="btn">Salvar alterações da vitrine</button>
          </form>
        </section>

        <aside class="dash-side-stack">
          <section class="panel">
            <h3>${icon('message')} Mensagens de Clientes</h3>
            <div class="chat-messages mini" id="company-chat-messages">
              ${bizMessages.length ? bizMessages.map(m => `
                <div class="bubble ${m.senderRole === 'company' ? 'mine' : ''}">
                  <small class="bubble-author">${esc(m.senderName)} · ${esc(m.timestamp || 'Agora')}</small>
                  <div>${esc(m.text)}</div>
                </div>
              `).join('') : '<p class="muted">Nenhuma mensagem de clientes ainda.</p>'}
            </div>
            <form id="chat-form" class="chat-form compact" data-business="${esc(biz.id)}">
              <input name="message" required maxlength="300" placeholder="Responder clientes...">
              <button type="submit" class="btn sm" aria-label="Enviar">${icon('send')}</button>
            </form>
          </section>

          <section class="panel">
            <h3>${icon('star')} Avaliações recebidas (${(biz.reviewsList || []).length})</h3>
            ${(biz.reviewsList || []).length ? `
              <div class="reviews-stack">
                ${biz.reviewsList.map(rv => `
                  <div class="review-item">
                    <div class="review-top">
                      <strong>${esc(rv.author)}</strong>
                      <span class="star-row">${'★'.repeat(rv.rating)}</span>
                    </div>
                    <p>${esc(rv.text)}</p>
                    <small class="muted">${esc(rv.date)}</small>
                  </div>
                `).join('')}
              </div>
            ` : '<p class="muted">Suas avaliações de clientes aparecerão aqui.</p>'}
          </section>
        </aside>
      </div>
    `;
  }

  function companyNetworkPage(app) {
    const partners = app.businesses.filter(b => b.id !== app.currentUser.businessId);
    const orgs = CLData.ORGANIZATIONS;
    const filter = app.ui.networkFilter || 'Todos';

    return `
      <div class="page-head">
        <div>
          <p class="eyebrow">PARCERIAS LOCAIS B2B</p>
          <h1>Rede Empresarial</h1>
          <p>Conecte-se com fornecedores, empresas parceiras e associações de apoio em Paulista.</p>
        </div>
      </div>

      <div class="chiprow">
        ${['Todos', 'Empresas Parceiras', 'Organizações de Apoio'].map(f =>
          `<button type="button" class="chip ${filter === f ? 'active' : ''}" data-action="network-filter" data-value="${f}">${f}</button>`
        ).join('')}
      </div>

      ${filter !== 'Organizações de Apoio' ? `
        <section class="section">
          <div class="section-head">
            <div><h2>Empresas da rede em Paulista</h2><p>Oportunidades de combos, fornecimento local e indicações mútuas</p></div>
          </div>
          <div class="b2b-grid">
            ${partners.map(b => `
              <article class="panel b2b-card">
                <div class="b2b-top">
                  <img src="${b.image}" alt="${esc(b.name)}">
                  <div>
                    <span class="pill">${esc(b.category)}</span>
                    <h3>${esc(b.name)}</h3>
                    <small>${icon('pin')} ${esc(b.neighborhood)}, Paulista</small>
                  </div>
                </div>
                <p>${esc(b.description)}</p>
                <div class="b2b-foot">
                  <span>${icon('phone')} ${esc(b.phone || 'Contato via plataforma')}</span>
                  <button type="button" class="btn outline sm" data-action="propose-partner" data-name="${esc(b.name)}">Propor parceria</button>
                </div>
              </article>
            `).join('')}
          </div>
        </section>
      ` : ''}

      ${filter !== 'Empresas Parceiras' ? `
        <section class="section">
          <div class="section-head">
            <div><h2>Organizações e Coletivos de Apoio</h2><p>Espaços de networking, feiras e capacitação empresarial</p></div>
          </div>
          <div class="org-grid">
            ${orgs.map(o => `
              <article class="org-card">
                <div class="org-logo ${o.tone}">${esc(o.initials)}</div>
                <div>
                  <span class="person-role">${esc(o.kind)}</span>
                  <h3>${esc(o.name)}</h3>
                  <p>${esc(o.description)}</p>
                  <small>${icon('pin')} ${esc(o.neighborhood)}, Paulista</small>
                </div>
              </article>
            `).join('')}
          </div>
        </section>
      ` : ''}
    `;
  }

  /* ==========================================================================
     VIEWS EXCLUSIVAS — PERFIL CLIENTE
     ========================================================================== */
  function clientHomePage(app) {
    const user = app.currentUser;
    const plan = CLData.getPlan('client', user.planId);
    const clientCourses = CLData.getCoursesByRole('client');
    const featuredBiz = app.businesses.slice(0, 3);
    const openOpps = app.opportunities.filter(o => o.status !== 'Encerrada').slice(0, 2);

    return `
      <div class="page-head">
        <div>
          <p class="eyebrow">PORTAL DO CLIENTE · PAULISTA, PE</p>
          <h1>Olá, ${esc(user.name.split(' ')[0])}!</h1>
          <p>Descubra serviços confiáveis no bairro, capacite-se e acompanhe novas vagas locais.</p>
        </div>
        ${plan.tier === 0 ? link('planos', `${icon('crown')} Conhecer Conecta+`, 'btn') : link('progresso', `${icon('chart')} Ver meu progresso`, 'btn outline')}
      </div>

      <!-- HERO DO CLIENTE -->
      <div class="hero client-hero">
        <div class="hero-copy">
          <p class="eyebrow">TUDO PERTO DE VOCÊ</p>
          <h2>Encontre negócios locais, cupons e oportunidades em Paulista.</h2>
          <p>Sua experiência está personalizada para clientes: serviços do bairro, cursos de carreira e vagas abertas.</p>
          <form id="home-quick-search" class="hero-search">
            ${icon('search')}
            <input name="q" type="search" placeholder="Busque padarias, costura, flores, beleza...">
            <button type="submit" class="btn white sm">Buscar</button>
          </form>
        </div>
        <img src="assets/breads.jpg" alt="Café e produtos locais de Paulista">
      </div>

      <!-- ATALHOS DO CLIENTE -->
      <section class="section">
        <div class="quick-grid">
          <button type="button" class="quick" data-go="explorar">
            <span class="quick-icon">${icon('search')}</span>
            <span><strong>Explorar serviços</strong><small>Negócios perto de você</small></span>
          </button>
          <button type="button" class="quick" data-go="cursos">
            <span class="quick-icon">${icon('book')}</span>
            <span><strong>Meus cursos</strong><small>Carreira e finanças pessoais</small></span>
          </button>
          <button type="button" class="quick" data-go="vagas">
            <span class="quick-icon">${icon('briefcase')}</span>
            <span><strong>Vagas locais</strong><small>${app.opportunities.filter(o => o.status !== 'Encerrada').length} oportunidades abertas</small></span>
          </button>
          <button type="button" class="quick" data-go="progresso">
            <span class="quick-icon">${icon('chart')}</span>
            <span><strong>Meu progresso</strong><small>Gráficos de estudo e metas</small></span>
          </button>
        </div>
      </section>

      <!-- PARCEIROS EM DESTAQUE -->
      <section class="section">
        <div class="section-head">
          <div><h2>Negócios em destaque perto de você</h2><p>Estabelecimentos avaliados pela comunidade de Paulista</p></div>
          ${link('explorar', 'Ver todos →', 'text-link')}
        </div>
        <div class="business-grid">
          ${featuredBiz.map(b => businessCard(b, user)).join('')}
        </div>
      </section>

      <!-- CURSOS RECOMENDADOS PARA CLIENTES -->
      <section class="section">
        <div class="section-head">
          <div><h2>Cursos recomendados para você</h2><p>Conteúdos exclusivos voltados para desenvolvimento pessoal e carreira</p></div>
          ${link('cursos', 'Explorar todos os cursos →', 'text-link')}
        </div>
        <div class="course-grid">
          ${clientCourses.slice(0, 3).map(c => courseCard(c, user)).join('')}
        </div>
      </section>

      <!-- VAGAS RECENTES -->
      <section class="section">
        <div class="section-head">
          <div><h2>Oportunidades recentes na região</h2><p>Candidate-se diretamente em empresas de Paulista</p></div>
          ${link('vagas', 'Ver todas as vagas →', 'text-link')}
        </div>
        <div class="op-grid">
          ${openOpps.map(o => `
            <article class="card op-card">
              <span class="mini-label">${icon(o.type === 'Vaga' ? 'briefcase' : 'spark')} ${esc(o.type)}</span>
              <h3>${esc(o.title)}</h3>
              <p>${esc(o.desc)}</p>
              <div class="info-row">${icon('store')} ${esc(o.org)}</div>
              <div class="info-row">${icon('pin')} ${esc(o.area)}</div>
              <div class="card-actions" style="margin-top:16px">
                ${link('vagas', 'Ver e candidatar-se', 'btn full')}
              </div>
            </article>
          `).join('')}
        </div>
      </section>
    `;
  }

  function clientExplorePage(app) {
    const user = app.currentUser;
    const filter = app.ui.businessFilter || 'Todos';
    const onlyFav = !!app.ui.onlyFavorites;
    const query = app.ui.exploreQuery || '';

    const categories = ['Todos', ...new Set(app.businesses.map(b => b.category))];
    const filtered = app.businesses.filter(b => {
      if (filter !== 'Todos' && b.category !== filter) return false;
      if (onlyFav && !(user.favorites || []).includes(b.id)) return false;
      if (query) {
        const hay = `${b.name} ${b.category} ${b.neighborhood} ${b.description}`.toLowerCase();
        if (!hay.includes(query.toLowerCase())) return false;
      }
      return true;
    });

    return `
      <div class="page-head">
        <div>
          <p class="eyebrow">SERVIÇOS E COMÉRCIO LOCAL</p>
          <h1>Explorar Serviços em Paulista</h1>
          <p>Encontre estabelecimentos verificados, confira preços, cupons e converse diretamente.</p>
        </div>
        <button type="button" class="btn ${onlyFav ? '' : 'outline'} sm" data-action="toggle-only-fav">
          ${icon('heart')} Meus favoritos (${(user.favorites || []).length})
        </button>
      </div>

      <label class="searchbox">
        ${icon('search')}
        <input id="business-search" type="search" value="${esc(query)}" placeholder="Busque por nome, categoria ou bairro (ex.: Janga, café, costura)..." aria-label="Buscar negócios ou serviços">
      </label>

      <div class="chiprow" style="margin-top:16px">
        ${categories.map(c =>
          `<button type="button" class="chip ${filter === c ? 'active' : ''}" data-action="business-filter" data-value="${esc(c)}">${esc(c)}</button>`
        ).join('')}
      </div>

      <section class="section">
        <div class="section-head">
          <div><h2>${onlyFav ? 'Seus estabelecimentos favoritos' : (filter === 'Todos' ? 'Todos os negócios em Paulista' : esc(filter))}</h2><p id="business-count">${filtered.length} ${filtered.length === 1 ? 'resultado encontrado' : 'resultados encontrados'}</p></div>
        </div>
        ${filtered.length
          ? `<div class="business-grid" id="business-results">${filtered.map(b => businessCard(b, user)).join('')}</div>
             <div class="empty" id="business-search-empty" hidden><h3>Nenhum negócio corresponde à busca</h3><p>Tente outro nome, bairro ou categoria.</p><button type="button" class="btn outline sm" data-action="clear-explore">Limpar filtros</button></div>`
          : `<div class="empty"><h3>Nenhum negócio encontrado</h3><p>Nenhum estabelecimento corresponde aos filtros atuais.</p><button type="button" class="btn outline sm" data-action="clear-explore">Limpar filtros</button></div>`
        }
      </section>
    `;
  }

  function businessDetailPage(app, id) {
    const user = app.currentUser;
    const plan = CLData.getPlan('client', user.planId);
    const b = app.businesses.find(x => x.id === id) || app.businesses[0];
    const isFav = (user.favorites || []).includes(b.id);
    const hasCoupon = plan.limits.coupons;

    return `
      ${link('explorar', `${icon('arrow')} Voltar para serviços`, 'back')}

      <div class="two-col">
        <div>
          <img class="detail-cover" src="${b.image}" alt="${esc(b.name)}">
          <div class="detail-top">
            <div class="vm-badges">
              <span class="pill">${esc(b.category)}</span>
              ${b.verified ? `<span class="verified-inline">${icon('shield')} Empresa Verificada</span>` : ''}
              <span class="status-pill done">${b.open ? 'Aberto agora' : 'Fechado'}</span>
            </div>
            <h1>${esc(b.name)}</h1>
            <div class="rating lg">
              <span class="star">★</span> <b>${Number(b.rating).toFixed(1).replace('.', ',')}</b>
              (${b.reviewsCount} ${b.reviewsCount === 1 ? 'avaliação' : 'avaliações'}) · ${esc(b.neighborhood)}, Paulista · ${esc(b.distance)}
            </div>
            <p>${esc(b.about || b.description)}</p>
            <div class="detail-actions">
              ${link('conversa/' + b.id, `${icon('message')} Conversar com o local`, 'btn')}
              <button type="button" class="btn outline" data-action="favorite" data-id="${b.id}">
                ${icon('heart')} ${isFav ? 'Salvo nos favoritos' : 'Salvar favorito'}
              </button>
            </div>
          </div>

          ${b.services?.length ? `
            <section class="panel" style="margin-bottom:20px">
              <h2>Serviços e Produtos em Destaque</h2>
              <div class="service-list">
                ${b.services.map(s => `
                  <div class="service-row">
                    <strong>${esc(s.name)}</strong>
                    <span class="service-price">${esc(s.price)}</span>
                  </div>
                `).join('')}
              </div>
            </section>
          ` : ''}

          <!-- AVALIAÇÕES -->
          <section class="panel">
            <h2>Avaliações da comunidade (${(b.reviewsList || []).length})</h2>
            <div class="reviews-stack">
              ${(b.reviewsList || []).map(rv => `
                <article class="review-item">
                  <div class="review-top">
                    <strong>${esc(rv.author)}</strong>
                    <span class="star-row">${'★'.repeat(rv.rating)}${'☆'.repeat(5 - rv.rating)}</span>
                  </div>
                  <p>${esc(rv.text)}</p>
                  <small class="muted">${esc(rv.date)}</small>
                </article>
              `).join('') || '<p class="muted">Seja a primeira pessoa a avaliar este estabelecimento.</p>'}
            </div>

            <form id="review-form" data-business="${b.id}" class="review-form">
              <h3>Deixe sua avaliação</h3>
              <div class="form-row">
                <div class="field">
                  <label for="rev-rating">Sua nota</label>
                  <select id="rev-rating" name="rating">
                    <option value="5">★★★★★ (5 - Excelente)</option>
                    <option value="4">★★★★☆ (4 - Muito bom)</option>
                    <option value="3">★★★☆☆ (3 - Bom)</option>
                    <option value="2">★★☆☆☆ (2 - Regular)</option>
                    <option value="1">★☆☆☆☆ (1 - Precisa melhorar)</option>
                  </select>
                </div>
                <div class="field">
                  <label for="rev-text">Comentário</label>
                  <input id="rev-text" name="text" required placeholder="Conte como foi sua experiência...">
                </div>
              </div>
              <button type="submit" class="btn outline sm">Publicar avaliação</button>
            </form>
          </section>
        </div>

        <aside class="dash-side-stack">
          <div class="panel">
            <h3>Informações de visita</h3>
            <div class="info-list">
              <div class="info-row">${icon('clock')} ${esc(b.hours)}</div>
              <div class="info-row">${icon('pin')} ${esc(b.address)}</div>
              <div class="info-row">${icon('phone')} ${esc(b.phone || '(81) 99000-0000')}</div>
            </div>
            ${b.tags?.length ? `<div class="chiprow" style="margin-top:16px">${b.tags.map(t => `<span class="pill soft">${esc(t)}</span>`).join('')}</div>` : ''}
          </div>

          ${b.coupon ? `
            <div class="panel coupon-box ${hasCoupon ? 'unlocked' : ''}">
              <div class="coupon-head">${icon('ticket')} <strong>Clube de Benefícios</strong></div>
              <p>${esc(b.coupon)}</p>
              ${hasCoupon ? `
                <button type="button" class="btn full sm" data-action="copy-text" data-value="CONECTA-${b.id.toUpperCase()}10">
                  Copiar código: CONECTA-${b.id.toUpperCase()}10
                </button>
              ` : `
                <small class="muted">Benefício exclusivo para assinantes Conecta+ ou Carreira Pro.</small>
                ${link('planos', 'Desbloquear cupons', 'btn outline full sm')}
              `}
            </div>
          ` : ''}
        </aside>
      </div>
    `;
  }

  function chatPage(app, businessId) {
    const b = app.businesses.find(x => x.id === businessId) || app.businesses[0];
    const msgs = app.messages.filter(m => m.businessId === b.id);

    return `
      ${link('negocio/' + b.id, `${icon('arrow')} Voltar para ${esc(b.name)}`, 'back')}
      <div class="chat-shell">
        <div class="chat-head">
          <span class="mini-avatar">${icon('store')}</span>
          <div>
            <strong>${esc(b.name)}</strong>
            <small>${esc(b.neighborhood)}, Paulista · Responde normalmente em minutos</small>
          </div>
        </div>
        <div class="chat-messages" id="chat-messages">
          <div class="bubble">
            <small class="bubble-author">${esc(b.name)}</small>
            <div>Olá! Que bom receber sua mensagem. Como podemos ajudar você hoje?</div>
          </div>
          ${msgs.map(m => `
            <div class="bubble ${m.senderRole === 'client' ? 'mine' : ''}">
              <small class="bubble-author">${esc(m.senderName)} · ${esc(m.timestamp || 'Agora')}</small>
              <div>${esc(m.text)}</div>
            </div>
          `).join('')}
        </div>
        <form id="chat-form" class="chat-form" data-business="${b.id}">
          <input name="message" required maxlength="300" autocomplete="off" placeholder="Escreva sua mensagem ou pedido de orçamento...">
          <button class="btn" type="submit" aria-label="Enviar mensagem">${icon('send')}</button>
        </form>
      </div>
    `;
  }

  function clientVacanciesPage(app) {
    const user = app.currentUser;
    const plan = CLData.getPlan('client', user.planId);
    const tab = app.ui.clientVacTab || 'abertas';
    const filter = app.ui.oppFilter || 'Todos';
    const appsList = user.applications || [];
    const appliedIds = appsList.map(a => a.oppId);

    const openOpps = app.opportunities.filter(o => o.status !== 'Encerrada' && (filter === 'Todos' || o.type === filter));

    return `
      <div class="page-head">
        <div>
          <p class="eyebrow">OPORTUNIDADES EM PAULISTA</p>
          <h1>Vagas e Programas Locais</h1>
          <p>Candidate-se diretamente a vagas em negócios da sua região e acompanhe o retorno.</p>
        </div>
        ${plan.limits.priorityApply
          ? `<span class="verified-inline lg">${icon('spark')} Perfil com destaque ativo</span>`
          : link('planos', `${icon('crown')} Destacar minhas candidaturas`, 'btn outline sm')}
      </div>

      <div class="segmented-bar">
        <button type="button" class="${tab === 'abertas' ? 'active' : ''}" data-action="client-vac-tab" data-tab="abertas">
          Vagas abertas (${app.opportunities.filter(o => o.status !== 'Encerrada').length})
        </button>
        <button type="button" class="${tab === 'minhas' ? 'active' : ''}" data-action="client-vac-tab" data-tab="minhas">
          Minhas candidaturas (${appsList.length})
        </button>
      </div>

      ${tab === 'abertas' ? `
        <div class="chiprow" style="margin-top:16px">
          ${['Todos', 'Vaga', 'Programa'].map(f =>
            `<button type="button" class="chip ${filter === f ? 'active' : ''}" data-action="opp-filter" data-value="${f}">${f === 'Todos' ? 'Todas' : f + 's'}</button>`
          ).join('')}
        </div>

        <section class="section">
          <div class="op-grid">
            ${openOpps.map(o => {
              const already = appliedIds.includes(o.id);
              return `
                <article class="card op-card">
                  <div class="vm-badges">
                    <span class="mini-label">${icon(o.type === 'Vaga' ? 'briefcase' : 'spark')} ${esc(o.type)}</span>
                    <small class="muted">${esc(o.date)}</small>
                  </div>
                  <h3>${esc(o.title)}</h3>
                  <p>${esc(o.desc)}</p>
                  <div class="info-list compact">
                    <div class="info-row">${icon('store')} ${esc(o.org)}</div>
                    <div class="info-row">${icon('pin')} ${esc(o.area)}</div>
                    ${o.salary ? `<div class="info-row">${icon('spark')} ${esc(o.salary)}</div>` : ''}
                  </div>
                  ${o.requirements?.length ? `
                    <ul class="req-list">${o.requirements.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
                  ` : ''}
                  <div class="card-actions" style="margin-top:18px">
                    ${already
                      ? `<button type="button" class="btn ghost full" disabled>${icon('check')} Candidatura enviada</button>`
                      : `<button type="button" class="btn full" data-action="open-apply" data-id="${o.id}">Candidatar-se agora</button>`
                    }
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </section>
      ` : `
        <section class="section">
          ${appsList.length ? `
            <div class="compact-cards">
              ${appsList.map(ap => `
                <article class="panel app-status-card">
                  <div>
                    <span class="pill">${esc(ap.org)}</span>
                    <h3>${esc(ap.title)}</h3>
                    <p class="muted">Enviada em ${esc(ap.date)} · “${esc(ap.note)}”</p>
                  </div>
                  <span class="status-pill ${ap.status === 'Selecionado' ? 'done' : 'pending'}">${esc(ap.status)}</span>
                </article>
              `).join('')}
            </div>
          ` : `
            <div class="empty">
              <h3>Você ainda não enviou candidaturas</h3>
              <p>Explore as vagas abertas na sua região e candidate-se em poucos segundos.</p>
              <button type="button" class="btn" data-action="client-vac-tab" data-tab="abertas">Ver vagas abertas</button>
            </div>
          `}
        </section>
      `}
    `;
  }

  function clientProgressPage(app) {
    const user = app.currentUser;
    const plan = CLData.getPlan('client', user.planId);
    const courses = CLData.getCoursesByRole('client');

    let doneLessons = 0;
    let completedCourses = 0;
    const byArea = {};
    courses.forEach(c => {
      const cnt = (user.lessons?.[c.id] || []).length;
      doneLessons += cnt;
      if (cnt === c.lessons.length) completedCourses++;
      if (cnt > 0) byArea[c.category] = (byArea[c.category] || 0) + cnt * 12;
    });

    const userLogs = app.studyLogs.filter(l => !l.ownerEmail || l.ownerEmail === user.email);
    userLogs.forEach(l => {
      byArea[l.area] = (byArea[l.area] || 0) + Number(l.minutes || 0);
    });

    const totalMinutes = userLogs.reduce((s, l) => s + Number(l.minutes || 0), 0) + doneLessons * 12;
    const totalHours = (totalMinutes / 60).toFixed(1).replace('.', ',');

    const weekMap = { 'Sem 1': 0, 'Sem 2': 0, 'Sem 3': 0, 'Sem 4': 0 };
    userLogs.forEach(l => {
      const wk = l.week || 'Sem 4';
      weekMap[wk] = (weekMap[wk] || 0) + Number(l.minutes || 0);
    });
    const weekSeries = Object.entries(weekMap).map(([label, value]) => ({ label, value }));
    const areaDist = Object.entries(byArea).map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);
    const goalMin = user.weeklyStudyGoalMinutes || 120;

    return `
      <div class="print-header">
        <div>
          <strong>Conecta Lab Paulista · Relatório Pessoal de Progresso</strong>
          <div class="print-title">${esc(user.name)}</div>
          <p>Perfil Cliente · Plano ${esc(plan.name)} · Emitido em ${new Date().toLocaleDateString('pt-BR')}</p>
        </div>
      </div>

      <div class="page-head no-print">
        <div>
          <p class="eyebrow">MEU DESEMPENHO PESSOAL</p>
          <h1>Meu Progresso</h1>
          <p>Acompanhe sua evolução nos estudos, horas dedicadas e conquistas com gráficos simples.</p>
        </div>
        <div class="head-actions">
          <button type="button" class="btn" data-action="open-modal" data-modal="add-study">${icon('plus')} Registrar estudo</button>
          <button type="button" class="btn outline" data-action="print-report">${icon('printer')} Imprimir / PDF</button>
          <button type="button" class="btn outline" data-action="export-client-csv">
            ${plan.limits.exportReport ? icon('download') : icon('lock')} Exportar CSV
          </button>
        </div>
      </div>

      <section class="kpi-grid">
        <article class="kpi-card">
          <div class="kpi-top"><span>Tempo total estudado</span><span class="kpi-badge up">Ativo</span></div>
          <strong>${totalHours} h</strong>
          <small>${totalMinutes} minutos acumulados</small>
        </article>
        <article class="kpi-card">
          <div class="kpi-top"><span>Aulas concluídas</span><span class="kpi-badge neutral">Trilha Cliente</span></div>
          <strong>${doneLessons}</strong>
          <small>${completedCourses} curso(s) finalizado(s)</small>
        </article>
        <article class="kpi-card">
          <div class="kpi-top"><span>Candidaturas enviadas</span><span class="kpi-badge neutral">Vagas</span></div>
          <strong>${(user.applications || []).length}</strong>
          <small>Acompanhe na aba Vagas Locais</small>
        </article>
        <article class="kpi-card">
          <div class="kpi-top"><span>Negócios favoritos</span><span class="kpi-badge neutral">Paulista</span></div>
          <strong>${(user.favorites || []).length}</strong>
          <small>Estabelecimentos salvos</small>
        </article>
      </section>

      <section class="section two-equal-col">
        <div class="panel">
          <div class="panel-head-row">
            <div>
              <h2>Ritmo semanal de estudo</h2>
              <p class="muted">Minutos dedicados por semana vs. sua meta</p>
            </div>
          </div>
          ${CLCharts.verticalBars(weekSeries, { unit: 'm', target: goalMin, ariaLabel: 'Minutos de estudo por semana' })}
        </div>

        <div class="panel">
          <div class="panel-head-row">
            <div>
              <h2>Dedicação por área</h2>
              <p class="muted">Distribuição do seu aprendizado em minutos</p>
            </div>
          </div>
          ${CLCharts.donutChart(areaDist, { unit: ' min', centerLabel: 'Estudo' })}
        </div>
      </section>

      <section class="section">
        <div class="panel">
          <div class="panel-head-row">
            <div>
              <h2>Metas pessoais de aprendizado</h2>
              <p class="muted">Ajuste sua meta semanal de acordo com a sua rotina.</p>
            </div>
            <button type="button" class="btn outline sm no-print" data-action="open-modal" data-modal="edit-study-goal">${icon('sliders')} Ajustar meta</button>
          </div>
          ${CLCharts.goalBars([
            {
              label: 'Meta da Semana Atual',
              current: weekMap['Sem 4'] || 0,
              target: goalMin,
              formattedCurrent: `${weekMap['Sem 4'] || 0} min`,
              formattedTarget: `${goalMin} min`,
              color: '#0d9488'
            },
            {
              label: 'Cursos Concluídos na Trilha',
              current: completedCourses,
              target: 3,
              formattedCurrent: `${completedCourses} ${completedCourses === 1 ? 'curso' : 'cursos'}`,
              formattedTarget: '3 cursos',
              color: '#2563eb'
            }
          ])}
        </div>
      </section>

      <section class="section">
        <div class="panel">
          <div class="panel-head-row">
            <div>
              <h2>Histórico de Sessões de Estudo (${userLogs.length})</h2>
              <p class="muted">Cada sessão registrada alimenta automaticamente seus gráficos.</p>
            </div>
            <button type="button" class="btn sm no-print" data-action="open-modal" data-modal="add-study">${icon('plus')} Nova sessão</button>
          </div>
          ${userLogs.length ? `
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Semana</th>
                    <th>Área</th>
                    <th>O que foi praticado</th>
                    <th class="num">Duração</th>
                    <th class="no-print"></th>
                  </tr>
                </thead>
                <tbody>
                  ${[...userLogs].reverse().map(l => `
                    <tr>
                      <td><span class="pill soft">${esc(l.week || 'Sem 4')}</span></td>
                      <td><strong>${esc(l.area)}</strong></td>
                      <td>${esc(l.note)}</td>
                      <td class="num pos">${Number(l.minutes)} min</td>
                      <td class="no-print">
                        <button type="button" class="icon-btn sm" data-action="delete-study" data-id="${l.id}" title="Remover sessão" aria-label="Remover sessão">${icon('trash')}</button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          ` : `<div class="empty">Nenhuma sessão registrada ainda. Clique em "Registrar estudo" para começar.</div>`}
        </div>
      </section>
    `;
  }

  function clientCommunityPage(app) {
    const filter = app.ui.networkFilter || 'Todos';
    const people = CLData.PEOPLE;
    const orgs = CLData.ORGANIZATIONS;

    return `
      <div class="page-head">
        <div>
          <p class="eyebrow">GENTE QUE FAZ ACONTECER</p>
          <h1>Comunidade de Paulista</h1>
          <p>Conheça profissionais, empreendedores e espaços de encontro perto de você.</p>
        </div>
      </div>

      <div class="network-intro">
        <div><strong>${app.businesses.length}</strong><span>negócios locais ativos</span></div>
        <div><strong>${people.length}</strong><span>histórias da comunidade</span></div>
        <div><strong>${orgs.length}</strong><span>espaços e coletivos</span></div>
      </div>

      <div class="chiprow">
        ${['Todos', 'Pessoas', 'Organizações'].map(f =>
          `<button type="button" class="chip ${filter === f ? 'active' : ''}" data-action="network-filter" data-value="${f}">${f}</button>`
        ).join('')}
      </div>

      ${filter !== 'Organizações' ? `
        <section class="section">
          <div class="section-head"><div><h2>Pessoas da comunidade</h2><p>Empreendedores e talentos que movimentam Paulista</p></div></div>
          <div class="people-grid">
            ${people.map(p => `
              <article class="person-card">
                <div class="person-avatar ${p.tone}">${esc(p.initials)}</div>
                <div>
                  <span class="person-role">${esc(p.role)}</span>
                  <h3>${esc(p.name)}</h3>
                  <p>${esc(p.bio)}</p>
                  <small class="muted" style="display:block;margin-top:8px">${esc(p.business)} · ${esc(p.neighborhood)}</small>
                </div>
              </article>
            `).join('')}
          </div>
        </section>
      ` : ''}

      ${filter !== 'Pessoas' ? `
        <section class="section">
          <div class="section-head"><div><h2>Espaços e Organizações</h2><p>Locais de aprendizado, eventos e apoio comunitário</p></div></div>
          <div class="org-grid">
            ${orgs.map(o => `
              <article class="org-card">
                <div class="org-logo ${o.tone}">${esc(o.initials)}</div>
                <div>
                  <span class="person-role">${esc(o.kind)}</span>
                  <h3>${esc(o.name)}</h3>
                  <p>${esc(o.description)}</p>
                  <small>${icon('pin')} ${esc(o.neighborhood)}, Paulista</small>
                </div>
              </article>
            `).join('')}
          </div>
        </section>
      ` : ''}
    `;
  }

  /* ==========================================================================
     VIEWS COMPARTILHADAS (RIGOROSAMENTE PERSONALIZADAS POR PERFIL!)
     ========================================================================== */
  function coursesPage(app) {
    const user = app.currentUser;
    const plan = CLData.getPlan(user.role, user.planId);
    const roleCourses = CLData.getCoursesByRole(user.role);
    const categories = ['Todos', ...new Set(roleCourses.map(c => c.category))];
    const catFilter = app.ui.courseFilter || 'Todos';
    const accessFilter = app.ui.courseAccessFilter || 'all';

    const filtered = roleCourses.filter(c => {
      if (catFilter !== 'Todos' && c.category !== catFilter) return false;
      if (accessFilter === 'unlocked' && c.requiredTier > plan.tier) return false;
      if (accessFilter === 'pro' && c.requiredTier === 0) return false;
      return true;
    });

    const unlockedCount = roleCourses.filter(c => c.requiredTier <= plan.tier).length;

    return `
      <div class="page-head">
        <div>
          <p class="eyebrow">${user.role === 'company' ? 'TRILHAS EXCLUSIVAS PARA EMPRESAS' : 'CAPACITAÇÃO EXCLUSIVA PARA CLIENTES'}</p>
          <h1>${user.role === 'company' ? 'Cursos Empresariais' : 'Cursos & Aprendizado'}</h1>
          <p>${user.role === 'company'
            ? 'Conteúdos focados em finanças corporativas, vendas, liderança, marketing local e gestão de negócios.'
            : 'Trilhas práticas para carreira, finanças pessoais, tecnologia e novas fontes de renda.'}</p>
        </div>
        <div class="course-access-summary">
          <span>${unlockedCount} de ${roleCourses.length} cursos liberados no plano <strong>${esc(plan.name)}</strong></span>
          ${unlockedCount < roleCourses.length ? link('planos', 'Desbloquear todos →', 'text-link') : ''}
        </div>
      </div>

      <div class="courses-toolbar">
        <div class="chiprow">
          ${categories.map(cat =>
            `<button type="button" class="chip ${catFilter === cat ? 'active' : ''}" data-action="course-filter" data-value="${cat}">${cat}</button>`
          ).join('')}
        </div>
        <div class="segmented small">
          <button type="button" class="${accessFilter === 'all' ? 'active' : ''}" data-action="course-access" data-value="all">Todos</button>
          <button type="button" class="${accessFilter === 'unlocked' ? 'active' : ''}" data-action="course-access" data-value="unlocked">Meu plano</button>
          <button type="button" class="${accessFilter === 'pro' ? 'active' : ''}" data-action="course-access" data-value="pro">Exclusivos pagos</button>
        </div>
      </div>

      <section class="section">
        ${filtered.length ? `
          <div class="course-grid">
            ${filtered.map(c => courseCard(c, user)).join('')}
          </div>
        ` : `
          <div class="empty">
            <h3>Nenhum curso encontrado neste filtro</h3>
            <p>Combine outra categoria ou exiba todos os cursos disponíveis para o seu perfil.</p>
            <button type="button" class="btn outline sm" data-action="clear-course-filters">Ver todos os cursos</button>
          </div>
        `}
      </section>
    `;
  }

  function courseDetailPage(app, id) {
    const user = app.currentUser;
    const plan = CLData.getPlan(user.role, user.planId);
    const roleCourses = CLData.getCoursesByRole(user.role);
    const course = roleCourses.find(c => c.id === id);
    if (!course) {
      return `<div class="empty"><h3>Conteúdo exclusivo de outro perfil</h3><p>Este curso não pertence à sua trilha.</p>${link('cursos', 'Voltar para seus cursos', 'btn')}</div>`;
    }

    const unlocked = course.requiredTier <= plan.tier;
    const doneList = user.lessons?.[course.id] || [];
    const pct = Math.round((doneList.length / course.lessons.length) * 100);
    const activeLessonIdx = Math.min(course.lessons.length - 1, Math.max(0, app.ui.activeLesson ?? 0));
    const currentLesson = course.lessons[activeLessonIdx];
    const isLessonDone = doneList.includes(activeLessonIdx);

    return `
      ${link('cursos', `${icon('arrow')} Voltar para cursos`, 'back')}

      <div class="two-col">
        <div>
          <img class="detail-cover" src="${course.image}" alt="${esc(course.name)}">
          <div class="detail-top">
            <div class="vm-badges">
              <span class="pill">${esc(course.category)}</span>
              <span class="pill">${esc(course.planLabel)}</span>
              <span class="pill soft">${esc(course.level)}</span>
            </div>
            <h1>${esc(course.name)}</h1>
            <div class="course-meta">
              <span>${icon('clock')} ${esc(course.duration)}</span>
              <span>· ${course.lessons.length} aulas práticas</span>
              <span>· ${esc(course.instructor)}</span>
            </div>
            <p>${esc(course.summary)}</p>

            ${unlocked ? `
              <div class="course-progress"><span style="width:${pct}%"></span></div>
              <div class="progress-foot">
                <span class="muted">${doneList.length} de ${course.lessons.length} aulas concluídas (${pct}%)</span>
                ${pct === 100 ? link('certificado/' + course.id, `${icon('award')} Emitir certificado digital`, 'btn sm') : ''}
              </div>
            ` : `
              <div class="upgrade-lock-box">
                <div>
                  <h3>${icon('lock')} Curso exclusivo do plano ${esc(course.planLabel)}</h3>
                  <p>Faça upgrade do seu plano para liberar todas as ${course.lessons.length} aulas completas e o certificado digital.</p>
                </div>
                ${link('planos', `Desbloquear com ${esc(course.planLabel)}`, 'btn')}
              </div>
            `}
          </div>

          <!-- PLAYER DE AULA REAL -->
          ${unlocked ? `
            <section class="panel lesson-player">
              <div class="lp-player-head">
                <span class="pill">Aula ${String(activeLessonIdx + 1).padStart(2, '0')} de ${String(course.lessons.length).padStart(2, '0')}</span>
                <span class="muted">${icon('clock')} ${esc(currentLesson.duration)}</span>
              </div>
              <h2>${esc(currentLesson.title)}</h2>
              <p class="lesson-summary">${esc(currentLesson.summary)}</p>

              <div class="lesson-points">
                <h4>Pontos-chave para aplicar</h4>
                <ul>
                  ${currentLesson.keyPoints.map(pt => `<li>${icon('check')} <span>${esc(pt)}</span></li>`).join('')}
                </ul>
              </div>

              <div class="action-tip-box">
                <strong>${icon('spark')} Exercício prático imediato</strong>
                <p>${esc(currentLesson.actionTip)}</p>
              </div>

              <div class="lesson-player-actions">
                <button type="button" class="btn ${isLessonDone ? 'outline' : ''}" data-action="toggle-lesson" data-course="${course.id}" data-index="${activeLessonIdx}">
                  ${icon('check')} ${isLessonDone ? 'Aula concluída (desmarcar)' : 'Concluir aula'}
                </button>
                ${activeLessonIdx < course.lessons.length - 1 ? `
                  <button type="button" class="btn outline" data-action="select-lesson" data-index="${activeLessonIdx + 1}">
                    Próxima aula ${icon('arrowRight')}
                  </button>
                ` : (pct === 100 ? link('certificado/' + course.id, `${icon('award')} Ver certificado`, 'btn') : '')}
              </div>
            </section>
          ` : ''}
        </div>

        <aside class="panel">
          <h3>Conteúdo do curso</h3>
          <p class="muted" style="margin-bottom:14px">${unlocked ? 'Selecione uma aula para estudar e marcar como concluída.' : 'Prévia da ementa inclusa neste curso:'}</p>
          <div class="syllabus-list">
            ${course.lessons.map((l, i) => {
              const done = doneList.includes(i);
              const isCurrent = unlocked && i === activeLessonIdx;
              return `
                <button type="button" class="lesson ${done ? 'done' : ''} ${isCurrent ? 'current' : ''}" ${unlocked ? `data-action="select-lesson" data-index="${i}"` : 'disabled'}>
                  <span class="lesson-num">${done ? icon('check') : (unlocked ? String(i + 1).padStart(2, '0') : icon('lock'))}</span>
                  <span>
                    <strong>${esc(l.title)}</strong>
                    <small>${esc(l.duration)} · ${done ? 'Concluída' : (unlocked ? 'Disponível' : `Plano ${course.planLabel}`)}</small>
                  </span>
                </button>
              `;
            }).join('')}
          </div>
        </aside>
      </div>
    `;
  }

  function certificatePage(app, courseId) {
    const user = app.currentUser;
    const plan = CLData.getPlan(user.role, user.planId);
    const course = CLData.COURSES.find(c => c.id === courseId && c.audience === user.role);
    if (!course) return `<div class="empty"><h3>Curso não encontrado</h3>${link('cursos', 'Voltar para cursos', 'btn')}</div>`;
    const unlocked = course.requiredTier <= plan.tier;
    const doneCount = (user.lessons?.[course.id] || []).length;
    if (!unlocked || doneCount < course.lessons.length) {
      return `
        <div class="empty">
          <h3>Certificado ainda não liberado</h3>
          <p>${!unlocked
            ? `Este curso faz parte do plano ${esc(course.planLabel)}. Faça upgrade para concluir as aulas.`
            : `Você concluiu ${doneCount} de ${course.lessons.length} aulas. Conclua todas as aulas para emitir seu certificado digital.`}</p>
          ${link(unlocked ? 'curso/' + course.id : 'planos', unlocked ? 'Continuar curso' : 'Ver planos', 'btn')}
        </div>
      `;
    }
    const code = 'CL-' + course.id.toUpperCase().replace(/[^A-Z0-9]/g, '') + '-' + String(user.id).slice(-4).toUpperCase();

    return `
      <div class="no-print" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px">
        ${link('curso/' + course.id, `${icon('arrow')} Voltar ao curso`, 'back')}
        <button type="button" class="btn" data-action="print-report">${icon('printer')} Imprimir / Salvar PDF</button>
      </div>

      <section class="certificate-sheet">
        <div class="cert-border">
          <div class="cert-top">
            <span class="brand-mark">${icon('store')}</span>
            <div>
              <strong>CONECTA LAB · PAULISTA, PE</strong>
              <small>CERTIFICADO DE CONCLUSÃO</small>
            </div>
          </div>

          <p class="cert-intro">Certificamos para os devidos fins que</p>
          <h1 class="cert-name">${esc(user.name)}</h1>
          <p class="cert-body">
            concluiu com aproveitamento integral o curso <strong>${esc(course.name)}</strong>,
            da trilha ${user.role === 'company' ? 'Empresarial' : 'de Capacitação para Clientes'},
            com carga horária de <strong>${esc(course.duration)}</strong> (${course.lessons.length} módulos práticos).
          </p>

          <div class="cert-footer">
            <div>
              <strong>${esc(course.instructor.split('·')[0].trim())}</strong>
              <small>Instrutor(a) responsável</small>
            </div>
            <div class="cert-seal">${icon('award')}</div>
            <div>
              <strong>${new Date().toLocaleDateString('pt-BR')}</strong>
              <small>Código: ${code}</small>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function plansPage(app) {
    const user = app.currentUser;
    const currentPlan = CLData.getPlan(user.role, user.planId);
    const cycle = app.ui.planCycle || user.billingCycle || 'monthly';
    const plans = CLData.PLANS[user.role];
    const activePrice = user.billingCycle === 'annual' ? currentPlan.annualPrice : currentPlan.monthlyPrice;

    return `
      <div class="page-head">
        <div>
          <p class="eyebrow">ASSINATURA & BENEFÍCIOS · ${user.role === 'company' ? 'EMPRESAS' : 'CLIENTES'}</p>
          <h1>Planos e Assinatura</h1>
          <p>Escolha ou atualize seu plano quando precisar. Todas as alterações entram em vigor imediatamente.</p>
        </div>
        <div class="billing-toggle">
          <button type="button" class="${cycle === 'monthly' ? 'active' : ''}" data-action="plans-cycle" data-cycle="monthly">Mensal</button>
          <button type="button" class="${cycle === 'annual' ? 'active' : ''}" data-action="plans-cycle" data-cycle="annual">Anual <span class="save-pill">-20%</span></button>
        </div>
      </div>

      <!-- STATUS DO PLANO ATUAL -->
      <section class="current-plan-banner panel">
        <div class="cpb-left">
          <span class="plan-chip tier-${currentPlan.tier}">${icon('crown')} Plano ativo: ${esc(currentPlan.name)}</span>
          <h2>${activePrice === 0 ? 'Plano Gratuito' : `R$ ${activePrice.toFixed(2).replace('.', ',')}/mês (${user.billingCycle === 'annual' ? 'Anual' : 'Mensal'})`}</h2>
          <p class="muted">${esc(currentPlan.tagline)}</p>
        </div>
        <div class="cpb-right">
          <div><small>Perfil</small><strong>${user.role === 'company' ? 'Conta Empresarial' : 'Conta Cliente'}</strong></div>
          <div><small>Ativo desde</small><strong>${esc((user.planStartedAt || '2026-11-29').split('-').reverse().join('/'))}</strong></div>
          <div><small>Renovação</small><strong>${activePrice === 0 ? 'Sem cobrança' : 'Automática · Sem multa'}</strong></div>
        </div>
      </section>

      <!-- CARDS DE PLANOS -->
      <section class="section">
        <div class="plans-grid">
          ${plans.map(p => planCard(p, {
            cycle,
            role: user.role,
            isCurrent: p.id === currentPlan.id && (p.monthlyPrice === 0 || cycle === (user.billingCycle || 'monthly')),
            ctaAction: 'open-plan-change',
            ctaLabel: p.id === currentPlan.id
              ? `Alterar para ciclo ${cycle === 'annual' ? 'Anual' : 'Mensal'}`
              : (p.tier > currentPlan.tier ? `Fazer upgrade para ${p.name}` : `Mudar para ${p.name}`)
          })).join('')}
        </div>
      </section>

      <!-- TABELA COMPARATIVA DE RECURSOS -->
      <section class="section panel">
        <div class="panel-head-row">
          <div>
            <h2>Comparativo completo de recursos</h2>
            <p class="muted">Veja lado a lado o que muda em cada plano para ${user.role === 'company' ? 'Empresas' : 'Clientes'}.</p>
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table compare-table">
            <thead>
              <tr>
                <th>Recurso</th>
                ${plans.map(p => `<th class="num">${esc(p.name)}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${(user.role === 'company' ? [
                ['Vitrine comercial em Paulista', 'Incluso', 'Com selo Verificada', 'Destaque na Home'],
                ['Cursos Empresariais B2B', '3 gratuitos', '5 cursos (até Pro)', 'Todos os 6 cursos'],
                ['Relatório de Desempenho (Gráficos + PDF)', '30 dias a 6 meses', 'Completo + Anual', 'Executivo completo'],
                ['Exportação de dados em CSV', '—', 'Incluso', 'Incluso'],
                ['Vagas ativas simultâneas', 'Até 1 vaga', 'Até 5 vagas', 'Ilimitadas'],
                ['Equipe e mentoria mensal', '1 usuário', 'Até 3 usuários', '10 usuários + Mentoria']
              ] : [
                ['Explorar negócios, favoritos e chat', 'Incluso', 'Incluso', 'Incluso'],
                ['Cursos exclusivos para Clientes', '3 gratuitos', '5 cursos (Conecta+)', 'Todos os 6 cursos'],
                ['Clube de cupons em parceiros locais', '—', 'Incluso', 'Incluso'],
                ['Destaque nas candidaturas a vagas', '—', 'Incluso', 'Prioridade máxima'],
                ['Meu Progresso com gráficos + CSV', 'Gráficos + PDF', 'Gráficos + PDF + CSV', 'Completo + Verificado'],
                ['Revisão de currículo e acesso antecipado', '—', '—', 'Incluso']
              ]).map(row => `
                <tr>
                  <td><strong>${esc(row[0])}</strong></td>
                  <td class="num">${esc(row[1])}</td>
                  <td class="num pos">${esc(row[2])}</td>
                  <td class="num">${esc(row[3])}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- HISTÓRICO DE ASSINATURA & RECIBOS -->
      <section class="section panel">
        <div class="panel-head-row">
          <div>
            <h3>Histórico da assinatura</h3>
            <p class="muted">Registro das alterações e ativações realizadas na sua conta.</p>
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Data</th>
                <th>Plano</th>
                <th>Ciclo / Pagamento</th>
                <th>Status</th>
                <th class="num">Valor</th>
              </tr>
            </thead>
            <tbody>
              ${(user.planHistory && user.planHistory.length ? user.planHistory : [{
                date: (user.planStartedAt || '2026-11-29').split('-').reverse().join('/'),
                planName: currentPlan.name,
                cycle: user.billingCycle === 'annual' ? 'Anual (-20%)' : 'Mensal',
                method: activePrice === 0 ? 'Gratuito' : 'Pix',
                status: 'Ativo',
                amount: activePrice
              }]).map(h => `
                <tr>
                  <td>${esc(h.date)}</td>
                  <td><strong>${esc(h.planName)}</strong></td>
                  <td>${esc(h.cycle)} · ${esc(h.method)}</td>
                  <td><span class="status-pill done">${esc(h.status)}</span></td>
                  <td class="num">${h.amount === 0 ? 'R$ 0,00' : CLData.formatBRL(h.amount) + '/mês'}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- GARANTIAS -->
      <section class="section panel">
        <h3>Transparência na assinatura</h3>
        <div class="guarantee-grid">
          <div><strong>${icon('shield')} Troca imediata</strong><p>Ao fazer upgrade, cursos, relatórios e limites são desbloqueados no mesmo segundo.</p></div>
          <div><strong>${icon('creditCard')} Sem fidelidade</strong><p>Volte para o plano gratuito ou troque de ciclo quando quiser, sem taxas ocultas.</p></div>
          <div><strong>${icon('award')} Benefícios sob medida</strong><p>Todos os planos exibidos aqui foram desenhados exclusivamente para o perfil ${user.role === 'company' ? 'Empresa' : 'Cliente'}.</p></div>
        </div>
      </section>
    `;
  }

  function profilePage(app) {
    const user = app.currentUser;
    const plan = CLData.getPlan(user.role, user.planId);

    return `
      <div class="page-head">
        <div>
          <p class="eyebrow">CONFIGURAÇÕES DA CONTA</p>
          <h1>Meu Perfil</h1>
          <p>Atualize seus dados pessoais, gerencie seu plano e controle sua sessão.</p>
        </div>
        <button type="button" class="btn outline" data-action="logout">${icon('logout')} Sair da conta</button>
      </div>

      <div class="two-col">
        <section class="panel">
          <h2>Dados cadastrais</h2>
          <form id="profile-edit-form" class="stacked-form">
            <div class="form-row">
              <div class="field">
                <label for="pf-name">Nome completo</label>
                <input id="pf-name" name="name" required value="${esc(user.name)}">
              </div>
              <div class="field">
                <label for="pf-email">E-mail</label>
                <input id="pf-email" name="email" type="email" required value="${esc(user.email)}">
              </div>
            </div>
            <div class="form-row">
              <div class="field">
                <label for="pf-neighborhood">Bairro em Paulista</label>
                <input id="pf-neighborhood" name="neighborhood" required value="${esc(user.neighborhood || '')}">
              </div>
              <div class="field">
                <label for="pf-phone">Telefone / WhatsApp</label>
                <input id="pf-phone" name="phone" value="${esc(user.phone || '')}">
              </div>
            </div>
            <button type="submit" class="btn">Salvar dados do perfil</button>
          </form>
        </section>

        <aside class="dash-side-stack">
          <div class="panel">
            <h3>Perfil de acesso</h3>
            <div style="margin:12px 0">${roleBadge(user.role)}</div>
            <p class="muted">
              ${user.role === 'company'
                ? 'Sua conta está configurada como Empresa. Você visualiza cursos empresariais, relatórios de desempenho, gestão de vagas e vitrine B2B.'
                : 'Sua conta está configurada como Cliente. Você visualiza serviços locais, cursos de carreira, vagas em Paulista e painel de progresso pessoal.'}
            </p>
          </div>

          <div class="panel">
            <h3>Assinatura atual</h3>
            <p><span class="plan-chip tier-${plan.tier}">${icon('crown')} Plano ${esc(plan.name)}</span></p>
            <p class="muted">${esc(plan.tagline)}</p>
            ${link('planos', 'Gerenciar ou mudar plano', 'btn outline full')}
          </div>

          <div class="panel">
            <h3>Atalhos da conta</h3>
            <div class="compact-list" style="margin-top:8px">
              ${user.role === 'company'
                ? `${link('relatorios', `${icon('chart')} Relatório de Desempenho`, 'btn ghost full sm')}
                   ${link('rede', `${icon('users')} Rede Empresarial B2B`, 'btn ghost full sm')}
                   ${link('meu-negocio', `${icon('store')} Minha Vitrine & Mensagens`, 'btn ghost full sm')}`
                : `${link('progresso', `${icon('chart')} Meu Progresso Pessoal`, 'btn ghost full sm')}
                   ${link('comunidade', `${icon('users')} Comunidade de Paulista`, 'btn ghost full sm')}
                   ${link('explorar', `${icon('search')} Explorar Serviços Locais`, 'btn ghost full sm')}`
              }
            </div>
          </div>
        </aside>
      </div>
    `;
  }

  /* ==========================================================================
     MODAIS INTERATIVOS (LANÇAMENTO, METAS, VAGA, CANDIDATURA, ESTUDO, CHECKOUT)
     ========================================================================== */
  function renderActiveModal(app) {
    const m = app.ui.modal;
    if (!m) return '';
    const user = app.currentUser;

    if (m === 'add-record') {
      return modal('modal-record', 'Registrar resultado do trabalho', 'O lançamento atualiza automaticamente seus gráficos e KPIs.', `
        <form id="add-record-form" class="stacked-form">
          <div class="field">
            <label for="rec-title">Descrição do serviço, venda ou custo</label>
            <input id="rec-title" name="title" required placeholder="Ex.: Kit café corporativo para escritório no Centro">
          </div>
          <div class="form-row">
            <div class="field">
              <label for="rec-type">Tipo de lançamento</label>
              <select id="rec-type" name="type">
                <option value="receita">Receita (Entrada)</option>
                <option value="despesa">Despesa (Saída)</option>
              </select>
            </div>
            <div class="field">
              <label for="rec-amount">Valor (R$)</label>
              <input id="rec-amount" name="amount" type="number" step="0.01" min="1" required placeholder="Ex.: 850.00">
            </div>
          </div>
          <div class="form-row">
            <div class="field">
              <label for="rec-cat">Categoria</label>
              <select id="rec-cat" name="category">
                <option>Vendas B2B</option>
                <option>Loja Física</option>
                <option>Encomendas</option>
                <option>Serviços</option>
                <option>Operação</option>
              </select>
            </div>
            <div class="field">
              <label for="rec-channel">Origem / Canal</label>
              <select id="rec-channel" name="channel">
                <option>Conecta Lab</option>
                <option>Instagram</option>
                <option>Indicação</option>
                <option>Recorrente</option>
                <option>Fornecedor</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="field">
              <label for="rec-date">Data</label>
              <input id="rec-date" name="date" type="date" required value="${new Date().toISOString().slice(0, 10)}">
            </div>
            <div class="field">
              <label for="rec-status">Status</label>
              <select id="rec-status" name="status">
                <option>Concluído</option>
                <option>Em andamento</option>
              </select>
            </div>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn ghost" data-action="close-modal">Cancelar</button>
            <button type="submit" class="btn">Salvar lançamento</button>
          </div>
        </form>
      `);
    }

    if (m === 'edit-goals') {
      const g = user.goals || { monthlyRevenue: 13500, monthlyOrders: 24, teamLessons: 12 };
      return modal('modal-goals', 'Ajustar metas do mês', 'Defina metas realistas para acompanhar a evolução percentual.', `
        <form id="edit-goals-form" class="stacked-form">
          <div class="field">
            <label for="g-rev">Meta de faturamento mensal (R$)</label>
            <input id="g-rev" name="monthlyRevenue" type="number" min="100" required value="${g.monthlyRevenue}">
          </div>
          <div class="field">
            <label for="g-ord">Meta de pedidos / entregas no mês</label>
            <input id="g-ord" name="monthlyOrders" type="number" min="1" required value="${g.monthlyOrders}">
          </div>
          <div class="field">
            <label for="g-les">Meta de aulas empresariais concluídas</label>
            <input id="g-les" name="teamLessons" type="number" min="1" required value="${g.teamLessons}">
          </div>
          <div class="modal-actions">
            <button type="button" class="btn ghost" data-action="close-modal">Cancelar</button>
            <button type="submit" class="btn">Salvar metas</button>
          </div>
        </form>
      `);
    }

    if (m === 'new-vacancy') {
      return modal('modal-vacancy', 'Publicar nova vaga', 'A vaga aparecerá imediatamente para clientes de Paulista.', `
        <form id="vacancy-form" class="stacked-form">
          <div class="field">
            <label for="v-title">Título da vaga</label>
            <input id="v-title" name="title" required placeholder="Ex.: Auxiliar de Atendimento">
          </div>
          <div class="form-row">
            <div class="field">
              <label for="v-mod">Modalidade / Horário</label>
              <input id="v-mod" name="modality" required placeholder="Ex.: Presencial · Integral">
            </div>
            <div class="field">
              <label for="v-sal">Remuneração / Benefícios</label>
              <input id="v-sal" name="salary" required placeholder="Ex.: R$ 1.700 + VT">
            </div>
          </div>
          <div class="field">
            <label for="v-area">Bairro em Paulista</label>
            <input id="v-area" name="area" required value="${esc(user.neighborhood || '')}" placeholder="Ex.: Centro">
          </div>
          <div class="field">
            <label for="v-desc">Descrição das atividades</label>
            <textarea id="v-desc" name="desc" required placeholder="Explique o dia a dia da função e diferenciais da empresa..."></textarea>
          </div>
          <div class="field">
            <label for="v-req">Requisitos (separados por vírgula)</label>
            <input id="v-req" name="requirements" placeholder="Boa comunicação, facilidade de acesso, pontualidade">
          </div>
          <div class="modal-actions">
            <button type="button" class="btn ghost" data-action="close-modal">Cancelar</button>
            <button type="submit" class="btn">Publicar vaga</button>
          </div>
        </form>
      `);
    }

    if (m === 'apply-vacancy') {
      const opp = app.opportunities.find(o => o.id === app.ui.modalData?.oppId);
      if (!opp) return '';
      return modal('modal-apply', `Candidatar-se: ${opp.title}`, `${opp.org} · ${opp.area}`, `
        <form id="apply-vacancy-form" data-opp="${opp.id}" class="stacked-form">
          <div class="field">
            <label for="ap-note">Apresentação curta para a empresa</label>
            <textarea id="ap-note" name="note" required placeholder="Conte brevemente sua experiência, disponibilidade e por que tem interesse nesta vaga..."></textarea>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn ghost" data-action="close-modal">Cancelar</button>
            <button type="submit" class="btn">${icon('send')} Enviar candidatura</button>
          </div>
        </form>
      `);
    }

    if (m === 'add-study') {
      return modal('modal-study', 'Registrar sessão de estudo', 'Acompanhe sua constância nos gráficos de progresso pessoal.', `
        <form id="add-study-form" class="stacked-form">
          <div class="form-row">
            <div class="field">
              <label for="st-area">Área estudada</label>
              <select id="st-area" name="area">
                <option>Carreira</option>
                <option>Finanças Pessoais</option>
                <option>Tecnologia</option>
                <option>Empreendedorismo</option>
                <option>Desenvolvimento</option>
              </select>
            </div>
            <div class="field">
              <label for="st-min">Duração (minutos)</label>
              <input id="st-min" name="minutes" type="number" min="5" max="360" required value="30">
            </div>
          </div>
          <div class="field">
            <label for="st-week">Semana</label>
            <select id="st-week" name="week">
              <option value="Sem 4" selected>Semana atual (Sem 4)</option>
              <option value="Sem 3">Semana passada (Sem 3)</option>
              <option value="Sem 2">Sem 2</option>
              <option value="Sem 1">Sem 1</option>
            </select>
          </div>
          <div class="field">
            <label for="st-note">O que você praticou?</label>
            <input id="st-note" name="note" required placeholder="Ex.: Revisão do currículo e prática de entrevista">
          </div>
          <div class="modal-actions">
            <button type="button" class="btn ghost" data-action="close-modal">Cancelar</button>
            <button type="submit" class="btn">Salvar sessão</button>
          </div>
        </form>
      `);
    }

    if (m === 'edit-study-goal') {
      const currentGoal = user.weeklyStudyGoalMinutes || 120;
      return modal('modal-study-goal', 'Ajustar meta semanal de estudo', 'A linha tracejada no seu gráfico acompanha esta meta.', `
        <form id="edit-study-goal-form" class="stacked-form">
          <div class="field">
            <label for="sg-min">Meta semanal (em minutos)</label>
            <input id="sg-min" name="minutes" type="number" min="15" max="1200" step="15" required value="${currentGoal}">
          </div>
          <div class="modal-actions">
            <button type="button" class="btn ghost" data-action="close-modal">Cancelar</button>
            <button type="submit" class="btn">Salvar meta</button>
          </div>
        </form>
      `);
    }

    if (m === 'plan-checkout') {
      const targetPlan = CLData.getPlan(user.role, app.ui.modalData?.planId);
      const cycle = app.ui.modalData?.cycle || 'monthly';
      const price = cycle === 'annual' ? targetPlan.annualPrice : targetPlan.monthlyPrice;
      const method = app.ui.checkoutMethod || 'pix';

      return modal('modal-plan', `Alterar para o plano ${targetPlan.name}`, price === 0 ? 'Plano gratuito sem cobrança mensal.' : `R$ ${price.toFixed(2).replace('.', ',')}/mês · Ciclo ${cycle === 'annual' ? 'Anual (-20%)' : 'Mensal'}`, `
        <form id="confirm-plan-form" data-plan="${targetPlan.id}" data-cycle="${cycle}" class="stacked-form">
          ${price > 0 ? `
            <div class="pay-methods">
              <button type="button" class="pay-tab ${method === 'pix' ? 'active' : ''}" data-action="modal-pay-method" data-method="pix">${icon('qr')} Pix instantâneo</button>
              <button type="button" class="pay-tab ${method === 'card' ? 'active' : ''}" data-action="modal-pay-method" data-method="card">${icon('creditCard')} Cartão de crédito</button>
            </div>
            ${method === 'pix' ? `
              <div class="pix-box">
                <div class="pix-qr-mock">${icon('qr')}</div>
                <div>
                  <strong>Ativação imediata via Pix</strong>
                  <p>Todos os recursos do plano <strong>${esc(targetPlan.name)}</strong> serão liberados assim que você confirmar.</p>
                </div>
              </div>
            ` : `
              <div class="field">
                <label>Nome no cartão</label>
                <input name="cardHolder" required value="${esc(user.name)}">
              </div>
              <div class="form-row">
                <div class="field"><label>Número</label><input name="cardNumber" required maxlength="19" placeholder="0000 0000 0000 0000"></div>
                <div class="form-row compact">
                  <div class="field"><label>Val.</label><input name="cardExp" required maxlength="5" placeholder="MM/AA"></div>
                  <div class="field"><label>CVV</label><input name="cardCvv" required maxlength="4" placeholder="123"></div>
                </div>
              </div>
            `}
          ` : `
            <div class="notice">Você passará para o plano <strong>${esc(targetPlan.name)}</strong> sem custos. Recursos exclusivos de planos pagos serão pausados, mantendo todos os seus dados salvos.</div>
          `}
          <div class="modal-actions">
            <button type="button" class="btn ghost" data-action="close-modal">Cancelar</button>
            <button type="submit" class="btn">${icon('check')} Confirmar alteração</button>
          </div>
        </form>
      `);
    }

    return '';
  }

  return {
    appLayout,
    companyDashboard,
    companyReportsPage,
    companyVacanciesPage,
    companyBusinessPage,
    companyNetworkPage,
    clientHomePage,
    clientExplorePage,
    businessDetailPage,
    chatPage,
    clientVacanciesPage,
    clientProgressPage,
    clientCommunityPage,
    coursesPage,
    courseDetailPage,
    certificatePage,
    plansPage,
    profilePage,
    buildCompanyAnalytics
  };
})();
