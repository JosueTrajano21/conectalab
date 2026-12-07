/* ============================================================================
   Conecta Lab · Paulista — Controlador Principal, Roteamento e Estado
   Gerencia autenticação, guards de perfil, cadastro multi-etapas, relatórios e eventos.
   ============================================================================ */

(() => {
  const app = {
    accounts: [],
    businesses: [],
    opportunities: [],
    records: [],
    studyLogs: [],
    messages: [],
    currentUser: null,
    reg: {
      step: 1,
      role: 'company',
      planId: 'free',
      billingCycle: 'monthly',
      paymentMethod: 'pix',
      interests: ['Carreira', 'Finanças Pessoais']
    },
    ui: {
      landingPlanRole: 'company',
      landingCycle: 'monthly',
      authError: '',
      regError: '',
      reportPeriod: '6m',
      reportCategory: 'Todas',
      businessFilter: 'Todos',
      onlyFavorites: false,
      exploreQuery: '',
      courseFilter: 'Todos',
      courseAccessFilter: 'all',
      activeLesson: 0,
      oppFilter: 'Todos',
      clientVacTab: 'abertas',
      networkFilter: 'Todos',
      planCycle: null,
      publicMenuOpen: false,
      modal: null,
      modalData: null,
      checkoutMethod: 'pix'
    }
  };

  function resetProfileFilters() {
    app.ui.reportPeriod = '6m';
    app.ui.reportCategory = 'Todas';
    app.ui.businessFilter = 'Todos';
    app.ui.onlyFavorites = false;
    app.ui.exploreQuery = '';
    app.ui.courseFilter = 'Todos';
    app.ui.courseAccessFilter = 'all';
    app.ui.activeLesson = 0;
    app.ui.oppFilter = 'Todos';
    app.ui.clientVacTab = 'abertas';
    app.ui.networkFilter = 'Todos';
    app.ui.publicMenuOpen = false;
    app.ui.modal = null;
    app.ui.modalData = null;
  }

  function toast(message, tone = 'default') {
    document.querySelector('.toast')?.remove();
    const el = document.createElement('div');
    el.className = `toast ${tone}`;
    el.setAttribute('role', 'status');
    el.textContent = message;
    document.body.append(el);
    setTimeout(() => el.classList.add('show'), 15);
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 250);
    }, 3200);
  }

  function parseRoute() {
    const raw = decodeURIComponent(location.hash.replace(/^#\/?/, '')).trim();
    const parts = raw ? raw.split('/') : [''];
    return [parts[0] || '', parts[1] || ''];
  }

  async function saveCurrentUser() {
    if (!app.currentUser) return;
    const idx = app.accounts.findIndex(a => a.id === app.currentUser.id);
    if (idx >= 0) app.accounts[idx] = app.currentUser;
    else app.accounts.push(app.currentUser);
    await LabDB.putItem('accounts', app.currentUser);
  }

  async function loginAccount(account) {
    app.currentUser = account;
    app.ui.authError = '';
    resetProfileFilters();
    app.ui.planCycle = account.billingCycle || 'monthly';
    await LabDB.setMeta('sessionAccountId', account.id);
    const home = account.role === 'company' ? '/painel' : '/inicio';
    location.hash = home;
    render();
  }

  async function logout() {
    app.currentUser = null;
    resetProfileFilters();
    await LabDB.setMeta('sessionAccountId', null);
    location.hash = '/';
    toast('Você saiu da sua conta.');
    render();
  }

  function downloadCSV(filename, rows) {
    const csv = '\uFEFF' + rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(';')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  let lastRouteKey = '';

  function scrollTopInstant() {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }

  function render() {
    const [page, param] = parseRoute();
    const routeKey = `${app.currentUser?.id || 'anon'}:${page}/${param}`;
    const routeChanged = routeKey !== lastRouteKey;
    const root = document.getElementById('app');
    const user = app.currentUser;

    // 1. Rotas Públicas (visitante não autenticado)
    if (!user) {
      let html = '';
      let title = 'Conecta Lab · Paulista';
      if (page === 'entrar') {
        html = CLPublicViews.loginPage(app);
        title = 'Entrar · Conecta Lab';
      } else if (page === 'cadastro') {
        html = CLPublicViews.registerPage(app);
        title = 'Criar Conta · Conecta Lab';
      } else {
        html = CLPublicViews.landingPage(app);
        title = 'Conecta Lab · Paulista — Empresas, Cursos, Relatórios e Serviços Locais';
      }
      root.innerHTML = html;
      document.title = title;
      if (routeChanged) {
        lastRouteKey = routeKey;
        scrollTopInstant();
      }
      return;
    }

    // Se logado e tentar abrir landing/login/cadastro, redireciona para sua área personalizada
    if (page === '' || page === 'entrar' || page === 'cadastro') {
      location.hash = user.role === 'company' ? '/painel' : '/inicio';
      return;
    }

    // 2. Rotas Autenticadas com Guard rigoroso por tipo de perfil (Requisito 3 e 4)
    let html = '';
    let activeNav = page;
    let pageTitle = 'Conecta Lab';

    if (user.role === 'company') {
      const companyAllowed = ['painel', 'relatorios', 'cursos', 'curso', 'certificado', 'minhas-vagas', 'rede', 'meu-negocio', 'planos', 'perfil'];
      if (!companyAllowed.includes(page)) {
        location.hash = '/painel';
        return;
      }

      if (page === 'painel') {
        html = CLAppViews.companyDashboard(app);
        pageTitle = 'Painel Empresarial';
      } else if (page === 'relatorios') {
        html = CLAppViews.companyReportsPage(app);
        pageTitle = 'Relatório de Desempenho';
      } else if (page === 'cursos') {
        html = CLAppViews.coursesPage(app);
        pageTitle = 'Cursos Empresariais';
      } else if (page === 'curso') {
        html = CLAppViews.courseDetailPage(app, param);
        activeNav = 'cursos';
        pageTitle = 'Curso Empresarial';
      } else if (page === 'certificado') {
        html = CLAppViews.certificatePage(app, param);
        activeNav = 'cursos';
        pageTitle = 'Certificado de Conclusão';
      } else if (page === 'minhas-vagas') {
        html = CLAppViews.companyVacanciesPage(app);
        pageTitle = 'Minhas Vagas';
      } else if (page === 'rede') {
        html = CLAppViews.companyNetworkPage(app);
        pageTitle = 'Rede Empresarial';
      } else if (page === 'meu-negocio') {
        html = CLAppViews.companyBusinessPage(app);
        pageTitle = 'Meu Negócio';
      } else if (page === 'planos') {
        html = CLAppViews.plansPage(app);
        pageTitle = 'Planos Empresariais';
      } else if (page === 'perfil') {
        html = CLAppViews.profilePage(app);
        activeNav = 'perfil';
        pageTitle = 'Meu Perfil';
      }
    } else {
      // Perfil CLIENTE
      const clientAllowed = ['inicio', 'explorar', 'negocio', 'conversa', 'cursos', 'curso', 'certificado', 'vagas', 'progresso', 'comunidade', 'planos', 'perfil'];
      if (!clientAllowed.includes(page)) {
        location.hash = '/inicio';
        return;
      }

      if (page === 'inicio') {
        html = CLAppViews.clientHomePage(app);
        pageTitle = 'Portal do Cliente';
      } else if (page === 'explorar') {
        html = CLAppViews.clientExplorePage(app);
        pageTitle = 'Explorar Serviços';
      } else if (page === 'negocio') {
        html = CLAppViews.businessDetailPage(app, param);
        activeNav = 'explorar';
        pageTitle = 'Estabelecimento';
      } else if (page === 'conversa') {
        html = CLAppViews.chatPage(app, param);
        activeNav = 'explorar';
        pageTitle = 'Conversa';
      } else if (page === 'cursos') {
        html = CLAppViews.coursesPage(app);
        pageTitle = 'Cursos para Clientes';
      } else if (page === 'curso') {
        html = CLAppViews.courseDetailPage(app, param);
        activeNav = 'cursos';
        pageTitle = 'Curso';
      } else if (page === 'certificado') {
        html = CLAppViews.certificatePage(app, param);
        activeNav = 'cursos';
        pageTitle = 'Certificado de Conclusão';
      } else if (page === 'vagas') {
        html = CLAppViews.clientVacanciesPage(app);
        pageTitle = 'Vagas Locais';
      } else if (page === 'progresso') {
        html = CLAppViews.clientProgressPage(app);
        pageTitle = 'Meu Progresso';
      } else if (page === 'comunidade') {
        html = CLAppViews.clientCommunityPage(app);
        pageTitle = 'Comunidade';
      } else if (page === 'planos') {
        html = CLAppViews.plansPage(app);
        pageTitle = 'Planos e Benefícios';
      } else if (page === 'perfil') {
        html = CLAppViews.profilePage(app);
        activeNav = 'perfil';
        pageTitle = 'Meu Perfil';
      }
    }

    root.innerHTML = CLAppViews.appLayout(app, html, activeNav);
    document.title = `${pageTitle} · Conecta Lab`;
    document.body.style.overflow = app.ui.modal ? 'hidden' : '';

    if (routeChanged && !app.ui.modal) {
      lastRouteKey = routeKey;
      scrollTopInstant();
    } else if (routeChanged) {
      lastRouteKey = routeKey;
    }
    const chatBox = document.getElementById('chat-messages') || document.getElementById('company-chat-messages');
    if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;
  }

  /* ==========================================================================
     EVENTOS GLOBAIS DE CLIQUE
     ========================================================================== */
  document.addEventListener('click', async (e) => {
    // Scroll suave na landing page
    const scrollTarget = e.target.closest('[data-scroll]');
    if (scrollTarget) {
      e.preventDefault();
      app.ui.publicMenuOpen = false;
      const targetId = scrollTarget.dataset.scroll;
      if (parseRoute()[0] !== '') {
        location.hash = '/';
        setTimeout(() => document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' }), 80);
      } else {
        render();
        setTimeout(() => document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' }), 20);
      }
      return;
    }

    // Navegação rápida data-go
    const goEl = e.target.closest('[data-go]');
    if (goEl) {
      location.hash = '/' + goEl.dataset.go;
      return;
    }

    // Fechar modal clicando no backdrop
    if (e.target.dataset?.action === 'close-modal-backdrop') {
      app.ui.modal = null;
      app.ui.modalData = null;
      render();
      return;
    }

    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;

    // --- Landing & Auth ---
    if (action === 'toggle-public-menu') {
      app.ui.publicMenuOpen = !app.ui.publicMenuOpen;
      render();
      return;
    }
    if (action === 'lp-plan-role') {
      app.ui.landingPlanRole = el.dataset.role;
      render();
      return;
    }
    if (action === 'lp-cycle') {
      app.ui.landingCycle = el.dataset.cycle;
      render();
      return;
    }
    if (action === 'start-register') {
      app.reg = {
        step: 1,
        role: el.dataset.role || 'company',
        planId: 'free',
        billingCycle: 'monthly',
        paymentMethod: 'pix',
        interests: ['Carreira', 'Finanças Pessoais']
      };
      app.ui.regError = '';
      location.hash = '/cadastro';
      render();
      return;
    }
    if (action === 'lp-pick-plan') {
      app.reg = {
        step: 2,
        role: el.dataset.role || 'company',
        planId: el.dataset.plan || 'free',
        billingCycle: app.ui.landingCycle || 'monthly',
        paymentMethod: 'pix',
        interests: ['Carreira', 'Finanças Pessoais']
      };
      app.ui.regError = '';
      location.hash = '/cadastro';
      render();
      return;
    }
    if (action === 'quick-login') {
      const acc = app.accounts.find(a => a.email === el.dataset.email);
      if (acc) {
        await loginAccount(acc);
        toast(`Bem-vindo(a), ${acc.name.split(' ')[0]}!`);
      }
      return;
    }

    // --- Wizard de Cadastro ---
    if (action === 'reg-role') {
      app.reg.role = el.dataset.role;
      app.reg.planId = 'free';
      render();
      return;
    }
    if (action === 'reg-next-1') {
      app.reg.step = 2;
      app.ui.regError = '';
      render();
      return;
    }
    if (action === 'reg-goto') {
      const targetStep = Number(el.dataset.step);
      if (targetStep >= 1 && targetStep <= 3) {
        app.reg.step = targetStep;
        app.ui.regError = '';
        render();
      }
      return;
    }
    if (action === 'reg-cycle') {
      app.reg.billingCycle = el.dataset.cycle;
      render();
      return;
    }
    if (action === 'reg-select-plan') {
      app.reg.planId = el.dataset.plan;
      render();
      return;
    }
    if (action === 'reg-pay-method') {
      app.reg.paymentMethod = el.dataset.method;
      render();
      return;
    }

    // --- Sessão & Modais ---
    if (action === 'logout') {
      await logout();
      return;
    }
    if (action === 'open-modal') {
      app.ui.modal = el.dataset.modal;
      app.ui.modalData = null;
      render();
      return;
    }
    if (action === 'close-modal') {
      app.ui.modal = null;
      app.ui.modalData = null;
      render();
      return;
    }

    // --- Planos pós-cadastro ---
    if (action === 'plans-cycle') {
      app.ui.planCycle = el.dataset.cycle;
      render();
      return;
    }
    if (action === 'open-plan-change') {
      app.ui.modal = 'plan-checkout';
      app.ui.modalData = {
        planId: el.dataset.plan,
        cycle: app.ui.planCycle || app.currentUser.billingCycle || 'monthly'
      };
      app.ui.checkoutMethod = 'pix';
      render();
      return;
    }
    if (action === 'modal-pay-method') {
      app.ui.checkoutMethod = el.dataset.method;
      render();
      return;
    }

    // --- Relatórios Empresa ---
    if (action === 'report-period') {
      const val = el.dataset.value;
      const plan = CLData.getPlan('company', app.currentUser.planId);
      if (val === '12m' && !plan.limits.annualComparison) {
        toast('A visão anual está disponível a partir do plano Profissional.', 'warn');
        location.hash = '/planos';
        return;
      }
      app.ui.reportPeriod = val;
      render();
      return;
    }
    if (action === 'delete-record') {
      const id = el.dataset.id;
      app.records = app.records.filter(r => r.id !== id);
      await LabDB.deleteItem('records', id);
      toast('Lançamento removido do relatório.');
      render();
      return;
    }
    if (action === 'print-report') {
      window.print();
      return;
    }
    if (action === 'export-csv') {
      const plan = CLData.getPlan('company', app.currentUser.planId);
      if (!plan.limits.exportCsv) {
        toast('Exportação CSV disponível nos planos Profissional e Empresarial.', 'warn');
        location.hash = '/planos';
        return;
      }
      const analytics = CLAppViews.buildCompanyAnalytics(app, app.ui.reportPeriod || '6m', app.ui.reportCategory || 'Todas');
      const rows = [
        ['Data', 'Descrição', 'Categoria', 'Canal', 'Tipo', 'Status', 'Valor (R$)'],
        ...analytics.records.map(r => [r.date, r.title, r.category, r.channel, r.type, r.status, Number(r.amount).toFixed(2).replace('.', ',')])
      ];
      downloadCSV(`relatorio-desempenho-${app.ui.reportPeriod || '6m'}.csv`, rows);
      toast('Relatório CSV exportado com sucesso!');
      return;
    }
    if (action === 'export-client-csv') {
      const plan = CLData.getPlan('client', app.currentUser.planId);
      if (!plan.limits.exportReport) {
        toast('Exportação CSV disponível nos planos Conecta+ e Carreira Pro.', 'warn');
        location.hash = '/planos';
        return;
      }
      const logs = app.studyLogs.filter(l => !l.ownerEmail || l.ownerEmail === app.currentUser.email);
      const rows = [
        ['Data', 'Semana', 'Área', 'Minutos', 'Atividade'],
        ...logs.map(l => [l.date, l.week, l.area, l.minutes, l.note])
      ];
      downloadCSV('meu-progresso-conectalab.csv', rows);
      toast('Relatório pessoal CSV exportado!');
      return;
    }

    if (action === 'delete-study') {
      const id = el.dataset.id;
      app.studyLogs = app.studyLogs.filter(l => l.id !== id);
      await LabDB.deleteItem('studyLogs', id);
      toast('Sessão de estudo removida.');
      render();
      return;
    }
    if (action === 'clear-course-filters') {
      app.ui.courseFilter = 'Todos';
      app.ui.courseAccessFilter = 'all';
      render();
      return;
    }
    if (action === 'clear-explore') {
      app.ui.exploreQuery = '';
      app.ui.businessFilter = 'Todos';
      app.ui.onlyFavorites = false;
      render();
      return;
    }

    // --- Cursos & Aulas ---
    if (action === 'course-filter') {
      app.ui.courseFilter = el.dataset.value;
      render();
      return;
    }
    if (action === 'course-access') {
      app.ui.courseAccessFilter = el.dataset.value;
      render();
      return;
    }
    if (action === 'select-lesson') {
      app.ui.activeLesson = Number(el.dataset.index);
      render();
      return;
    }
    if (action === 'toggle-lesson') {
      const cid = el.dataset.course;
      const idx = Number(el.dataset.index);
      const user = app.currentUser;
      user.lessons = user.lessons || {};
      const list = user.lessons[cid] || [];
      const wasDone = list.includes(idx);
      user.lessons[cid] = wasDone ? list.filter(x => x !== idx) : [...list, idx].sort((a, b) => a - b);
      await saveCurrentUser();
      const course = CLData.COURSES.find(c => c.id === cid);
      if (!wasDone && course && user.lessons[cid].length === course.lessons.length) {
        toast('Parabéns! Curso concluído — seu certificado já está liberado!');
      } else {
        toast(wasDone ? 'Aula desmarcada.' : 'Aula concluída com sucesso!');
      }
      render();
      return;
    }

    // --- Vagas (Empresa e Cliente) ---
    if (action === 'toggle-vacancy') {
      const opp = app.opportunities.find(o => o.id === el.dataset.id);
      if (opp) {
        const willOpen = opp.status === 'Encerrada';
        if (willOpen) {
          const plan = CLData.getPlan('company', app.currentUser.planId);
          const openCount = app.opportunities.filter(o => (o.ownerEmail === app.currentUser.email || o.businessId === app.currentUser.businessId) && o.status !== 'Encerrada').length;
          if (openCount >= plan.limits.maxVacancies) {
            toast(`Seu plano ${plan.name} permite até ${plan.limits.maxVacancies} vaga(s) ativa(s). Faça upgrade para reabrir.`, 'warn');
            location.hash = '/planos';
            return;
          }
        }
        opp.status = willOpen ? 'Aberta' : 'Encerrada';
        await LabDB.putItem('opportunities', opp);
        toast(willOpen ? 'Vaga reaberta!' : 'Vaga encerrada.');
        render();
      }
      return;
    }
    if (action === 'client-vac-tab') {
      app.ui.clientVacTab = el.dataset.tab;
      render();
      return;
    }
    if (action === 'opp-filter') {
      app.ui.oppFilter = el.dataset.value;
      render();
      return;
    }
    if (action === 'open-apply') {
      app.ui.modal = 'apply-vacancy';
      app.ui.modalData = { oppId: el.dataset.id };
      render();
      return;
    }

    // --- Explorar Serviços (Cliente) & Rede ---
    if (action === 'business-filter') {
      app.ui.businessFilter = el.dataset.value;
      render();
      return;
    }
    if (action === 'toggle-only-fav') {
      app.ui.onlyFavorites = !app.ui.onlyFavorites;
      render();
      return;
    }
    if (action === 'favorite') {
      const id = el.dataset.id;
      const favs = app.currentUser.favorites || [];
      const exists = favs.includes(id);
      app.currentUser.favorites = exists ? favs.filter(x => x !== id) : [...favs, id];
      await saveCurrentUser();
      toast(exists ? 'Removido dos favoritos.' : 'Estabelecimento salvo nos favoritos!');
      render();
      return;
    }
    if (action === 'network-filter') {
      app.ui.networkFilter = el.dataset.value;
      render();
      return;
    }
    if (action === 'propose-partner') {
      toast(`Solicitação de parceria enviada para ${el.dataset.name}!`);
      return;
    }
    if (action === 'copy-text') {
      const txt = el.dataset.value;
      navigator.clipboard?.writeText(txt).then(() => toast(`Código ${txt} copiado!`)).catch(() => toast(txt));
      return;
    }
  });

  /* ==========================================================================
     EVENTOS DE INPUT E CHANGE (BUSCA AO VIVO + MÁSCARAS)
     ========================================================================== */
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.id === 'business-search') {
      app.ui.exploreQuery = t.value;
      const q = t.value.trim().toLowerCase();
      let visible = 0;
      document.querySelectorAll('.business-card').forEach(card => {
        const match = card.dataset.search.includes(q);
        card.hidden = !match;
        if (match) visible++;
      });
      const countEl = document.getElementById('business-count');
      if (countEl) countEl.textContent = `${visible} ${visible === 1 ? 'resultado encontrado' : 'resultados encontrados'}`;
      const emptyEl = document.getElementById('business-search-empty');
      if (emptyEl) emptyEl.hidden = visible > 0;
      return;
    }

    // Máscaras leves de formatação em tempo real
    if (t.name === 'phone') {
      const d = t.value.replace(/\D/g, '').slice(0, 11);
      if (d.length > 6) t.value = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
      else if (d.length > 2) t.value = `(${d.slice(0, 2)}) ${d.slice(2)}`;
    } else if (t.name === 'cnpj') {
      const d = t.value.replace(/\D/g, '').slice(0, 14);
      t.value = d.replace(/^(\d{2})(\d)/, '$1.$2').replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3').replace(/\.(\d{3})(\d)/, '.$1/$2').replace(/(\d{4})(\d)/, '$1-$2');
    } else if (t.name === 'cardNumber') {
      const d = t.value.replace(/\D/g, '').slice(0, 16);
      t.value = d.replace(/(\d{4})(?=\d)/g, '$1 ');
    } else if (t.name === 'cardExp') {
      const d = t.value.replace(/\D/g, '').slice(0, 4);
      t.value = d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
    }
  });

  document.addEventListener('change', async (e) => {
    if (e.target.name === 'interests') {
      e.target.closest('.interest-pill')?.classList.toggle('checked', e.target.checked);
    }

    const changeAction = e.target.dataset?.actionChange;
    if (changeAction === 'report-category') {
      app.ui.reportCategory = e.target.value;
      render();
      return;
    }
    if (changeAction === 'applicant-status') {
      const opp = app.opportunities.find(o => o.id === e.target.dataset.opp);
      const idx = Number(e.target.dataset.index);
      if (opp && opp.applicants?.[idx]) {
        opp.applicants[idx].status = e.target.value;
        await LabDB.putItem('opportunities', opp);
        // Sincronizar status na conta do cliente se ele estiver cadastrado
        const candEmail = opp.applicants[idx].email;
        const candAcc = app.accounts.find(a => a.email === candEmail);
        if (candAcc?.applications) {
          const ap = candAcc.applications.find(x => x.oppId === opp.id);
          if (ap) {
            ap.status = e.target.value;
            await LabDB.putItem('accounts', candAcc);
          }
        }
        toast(`Status de ${opp.applicants[idx].name} atualizado para "${e.target.value}".`);
      }
    }
  });

  /* ==========================================================================
     EVENTOS DE FORMULÁRIOS (SUBMIT)
     ========================================================================== */
  document.addEventListener('submit', async (e) => {
    const form = e.target;
    if (!form.id) return;
    e.preventDefault();
    const fd = new FormData(form);
    const v = Object.fromEntries(fd.entries());

    // 1. Login
    if (form.id === 'login-form') {
      const email = v.email.trim().toLowerCase();
      const acc = app.accounts.find(a => a.email.toLowerCase() === email && a.password === v.password);
      if (!acc) {
        app.ui.authError = 'E-mail ou senha incorretos. Confira seus dados ou use um dos acessos rápidos abaixo.';
        render();
        return;
      }
      await loginAccount(acc);
      toast(`Bem-vindo(a) de volta, ${acc.name.split(' ')[0]}!`);
      return;
    }

    // 2. Cadastro — Etapa 2 (salvar dados e avançar para escolha do plano)
    if (form.id === 'reg-step2-form') {
      const email = v.email.trim().toLowerCase();
      if (app.accounts.some(a => a.email.toLowerCase() === email)) {
        app.ui.regError = 'Este e-mail já está cadastrado. Faça login ou informe outro endereço.';
        render();
        return;
      }
      Object.assign(app.reg, {
        name: v.name.trim(),
        email,
        password: v.password,
        phone: (v.phone || '').trim(),
        neighborhood: (v.neighborhood || 'Paulista').trim(),
        businessName: (v.businessName || '').trim(),
        category: v.category || 'Comércio local',
        cnpj: (v.cnpj || '').trim(),
        description: (v.description || '').trim(),
        interests: fd.getAll('interests'),
        step: 3
      });
      app.ui.regError = '';
      render();
      return;
    }

    // 3. Cadastro — Etapa 3 (Finalizar criação da conta com plano escolhido!)
    if (form.id === 'reg-finish-form') {
      const reg = app.reg;
      const role = reg.role || 'company';
      const plan = CLData.getPlan(role, reg.planId || 'free');
      const accId = 'acc-' + Date.now();
      const bizId = role === 'company' ? 'biz-' + Date.now() : null;

      const price = (reg.billingCycle === 'annual') ? plan.annualPrice : plan.monthlyPrice;
      const newAcc = {
        id: accId,
        role,
        name: reg.name,
        email: reg.email,
        password: reg.password,
        planId: plan.id,
        billingCycle: reg.billingCycle || 'monthly',
        planStartedAt: new Date().toISOString().slice(0, 10),
        planHistory: [{
          date: new Date().toLocaleDateString('pt-BR'),
          planName: plan.name,
          cycle: reg.billingCycle === 'annual' ? 'Anual (-20%)' : 'Mensal',
          method: price === 0 ? 'Gratuito' : (reg.paymentMethod === 'card' ? 'Cartão de Crédito' : 'Pix'),
          status: 'Ativo',
          amount: price
        }],
        neighborhood: reg.neighborhood || 'Paulista',
        phone: reg.phone || '',
        lessons: {},
        favorites: [],
        applications: [],
        ...(role === 'company' ? {
          businessId: bizId,
          business: {
            name: reg.businessName || reg.name,
            category: reg.category || 'Comércio local',
            cnpj: reg.cnpj || '',
            neighborhood: reg.neighborhood || 'Paulista',
            address: `${reg.neighborhood || 'Centro'}, Paulista`,
            hours: 'Segunda a sábado · 8h às 18h',
            phone: reg.phone || '',
            description: reg.description || 'Negócio local conectado em Paulista.',
            coupon: ''
          },
          goals: { monthlyRevenue: 12000, monthlyOrders: 20, teamLessons: 10 }
        } : {
          interests: reg.interests?.length ? reg.interests : ['Carreira', 'Finanças Pessoais'],
          weeklyStudyGoalMinutes: 120
        })
      };

      await LabDB.putItem('accounts', newAcc);
      app.accounts.push(newAcc);

      // Se empresa, cria a vitrine pública automaticamente
      if (role === 'company') {
        const newBiz = {
          id: bizId,
          name: newAcc.business.name,
          category: newAcc.business.category,
          neighborhood: newAcc.business.neighborhood,
          distance: 'Paulista',
          rating: 5.0,
          reviewsCount: 1,
          open: true,
          verified: plan.limits.verifiedBadge,
          featured: plan.tier >= 2,
          image: 'assets/workspace.jpg',
          postImage: 'assets/workspace.jpg',
          description: newAcc.business.description,
          about: newAcc.business.description,
          address: newAcc.business.address,
          hours: newAcc.business.hours,
          phone: newAcc.business.phone,
          ownerEmail: newAcc.email,
          coupon: '',
          tags: [newAcc.business.category, newAcc.business.neighborhood],
          services: [{ name: 'Atendimento / Orçamento personalizado', price: 'Sob consulta' }],
          reviewsList: []
        };
        await LabDB.putItem('businesses', newBiz);
        app.businesses.push(newBiz);
      }

      await loginAccount(newAcc);
      toast(`Conta criada com o plano ${plan.name}! Bem-vindo(a), ${newAcc.name.split(' ')[0]}!`);
      return;
    }

    // 4. Alterar plano pós-cadastro
    if (form.id === 'confirm-plan-form') {
      const planId = form.dataset.plan;
      const cycle = form.dataset.cycle || 'monthly';
      const plan = CLData.getPlan(app.currentUser.role, planId);
      const price = cycle === 'annual' ? plan.annualPrice : plan.monthlyPrice;
      app.currentUser.planId = plan.id;
      app.currentUser.billingCycle = cycle;
      app.currentUser.planStartedAt = new Date().toISOString().slice(0, 10);
      app.currentUser.planHistory = app.currentUser.planHistory || [];
      app.currentUser.planHistory.unshift({
        date: new Date().toLocaleDateString('pt-BR'),
        planName: plan.name,
        cycle: cycle === 'annual' ? 'Anual (-20%)' : 'Mensal',
        method: price === 0 ? 'Gratuito' : (app.ui.checkoutMethod === 'card' ? 'Cartão de Crédito' : 'Pix'),
        status: 'Ativo',
        amount: price
      });
      await saveCurrentUser();

      // Atualiza selo verificado da empresa se for conta empresa
      if (app.currentUser.role === 'company' && app.currentUser.businessId) {
        const biz = app.businesses.find(b => b.id === app.currentUser.businessId);
        if (biz) {
          biz.verified = !!plan.limits.verifiedBadge;
          biz.featured = plan.tier >= 2;
          await LabDB.putItem('businesses', biz);
        }
      }

      app.ui.modal = null;
      app.ui.modalData = null;
      toast(`Plano atualizado para ${plan.name}! Seus recursos já estão ativos.`);
      render();
      return;
    }

    // 5. Novo lançamento de trabalho (Relatório Empresa)
    if (form.id === 'add-record-form') {
      const monthNames = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
      const dt = v.date || '2026-11-29';
      const monthIdx = Math.max(0, Math.min(11, Number(dt.split('-')[1]) - 1));
      const rec = {
        id: 'rec-' + Date.now(),
        ownerEmail: app.currentUser.email,
        date: dt,
        month: monthNames[monthIdx] || 'Nov',
        title: v.title.trim(),
        category: v.category,
        channel: v.channel,
        type: v.type,
        amount: Number(v.amount),
        status: v.status
      };
      app.records.push(rec);
      await LabDB.putItem('records', rec);
      if (app.ui.reportCategory !== 'Todas' && app.ui.reportCategory !== rec.category) {
        app.ui.reportCategory = 'Todas';
      }
      app.ui.modal = null;
      toast('Resultado registrado! Gráficos atualizados.');
      render();
      return;
    }

    // 6. Editar metas mensais (Empresa)
    if (form.id === 'edit-goals-form') {
      app.currentUser.goals = {
        monthlyRevenue: Number(v.monthlyRevenue) || 13500,
        monthlyOrders: Number(v.monthlyOrders) || 24,
        teamLessons: Number(v.teamLessons) || 12
      };
      await saveCurrentUser();
      app.ui.modal = null;
      toast('Metas do mês atualizadas!');
      render();
      return;
    }

    // 6b. Editar meta semanal de estudo (Cliente)
    if (form.id === 'edit-study-goal-form') {
      app.currentUser.weeklyStudyGoalMinutes = Math.max(15, Number(v.minutes) || 120);
      await saveCurrentUser();
      app.ui.modal = null;
      toast('Meta semanal atualizada no gráfico!');
      render();
      return;
    }

    // 7. Publicar vaga (Empresa)
    if (form.id === 'vacancy-form') {
      const reqs = (v.requirements || '').split(',').map(s => s.trim()).filter(Boolean);
      const newOpp = {
        id: 'v-' + Date.now(),
        type: 'Vaga',
        title: v.title.trim(),
        org: app.currentUser.business?.name || app.currentUser.name,
        businessId: app.currentUser.businessId,
        ownerEmail: app.currentUser.email,
        area: v.area.trim() + ', Paulista',
        modality: v.modality.trim(),
        salary: v.salary.trim(),
        desc: v.desc.trim(),
        requirements: reqs.length ? reqs : ['Disponibilidade para atuar em Paulista'],
        date: 'Publicada hoje',
        status: 'Aberta',
        applicants: []
      };
      app.opportunities.unshift(newOpp);
      await LabDB.putItem('opportunities', newOpp);
      app.ui.modal = null;
      toast('Vaga publicada com sucesso para a comunidade!');
      render();
      return;
    }

    // 8. Candidatar-se a vaga (Cliente)
    if (form.id === 'apply-vacancy-form') {
      const opp = app.opportunities.find(o => o.id === form.dataset.opp);
      if (!opp) return;
      const plan = CLData.getPlan('client', app.currentUser.planId);
      const today = new Date().toLocaleDateString('pt-BR');
      const note = v.note.trim();

      opp.applicants = opp.applicants || [];
      opp.applicants.unshift({
        name: app.currentUser.name,
        email: app.currentUser.email,
        note,
        status: 'Em análise',
        priority: !!plan.limits.priorityApply,
        date: today
      });
      await LabDB.putItem('opportunities', opp);

      app.currentUser.applications = app.currentUser.applications || [];
      app.currentUser.applications.unshift({
        oppId: opp.id,
        title: opp.title,
        org: opp.org,
        date: today,
        status: 'Em análise',
        note
      });
      await saveCurrentUser();
      app.ui.modal = null;
      app.ui.clientVacTab = 'minhas';
      toast('Candidatura enviada com sucesso!');
      render();
      return;
    }

    // 9. Registrar sessão de estudo (Cliente)
    if (form.id === 'add-study-form') {
      const log = {
        id: 'st-' + Date.now(),
        ownerEmail: app.currentUser.email,
        date: new Date().toISOString().slice(0, 10),
        week: v.week || 'Sem 4',
        area: v.area,
        minutes: Number(v.minutes) || 30,
        note: v.note.trim()
      };
      app.studyLogs.push(log);
      await LabDB.putItem('studyLogs', log);
      app.ui.modal = null;
      toast('Sessão de estudo registrada no gráfico!');
      render();
      return;
    }

    // 10. Editar vitrine comercial (Empresa)
    if (form.id === 'company-business-form') {
      const user = app.currentUser;
      const bizData = {
        name: v.name.trim(),
        category: v.category,
        neighborhood: v.neighborhood.trim(),
        phone: v.phone.trim(),
        address: v.address.trim(),
        hours: v.hours.trim(),
        description: v.description.trim(),
        coupon: v.coupon.trim()
      };
      user.business = { ...(user.business || {}), ...bizData };
      user.neighborhood = bizData.neighborhood;
      await saveCurrentUser();

      const biz = app.businesses.find(b => b.id === user.businessId);
      if (biz) {
        Object.assign(biz, bizData, { about: bizData.description });
        await LabDB.putItem('businesses', biz);
      }
      toast('Vitrine comercial atualizada!');
      render();
      return;
    }

    // 11. Chat (Cliente ou Empresa)
    if (form.id === 'chat-form') {
      const businessId = form.dataset.business;
      const text = v.message.trim();
      if (!text) return;
      const role = app.currentUser.role;
      const msg = {
        id: 'msg-' + Date.now(),
        businessId,
        senderRole: role,
        senderName: role === 'company' ? (app.currentUser.business?.name || app.currentUser.name) : app.currentUser.name,
        text,
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      };
      app.messages.push(msg);
      await LabDB.putItem('messages', msg);
      form.reset();
      render();
      toast('Mensagem enviada!');

      // Resposta cordial contextual automática para o cliente sentir o atendimento vivo
      if (role === 'client') {
        const biz = app.businesses.find(b => b.id === businessId);
        const priorAuto = app.messages.filter(m => m.businessId === businessId && m.autoReply).length;
        if (biz && priorAuto === 0) {
          setTimeout(async () => {
            const reply = {
              id: 'msg-reply-' + Date.now(),
              businessId,
              senderRole: 'company',
              senderName: biz.name,
              autoReply: true,
              text: `Recebemos sua mensagem, ${app.currentUser?.name?.split(' ')[0] || 'cliente'}! Nossa equipe da ${biz.name} já está verificando e te responde em instantes. Nosso horário: ${biz.hours}.`,
              timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
            };
            app.messages.push(reply);
            await LabDB.putItem('messages', reply);
            if (parseRoute()[0] === 'conversa' && parseRoute()[1] === businessId) render();
          }, 700);
        }
      }
      return;
    }

    // 12. Avaliação de estabelecimento (Cliente)
    if (form.id === 'review-form') {
      const biz = app.businesses.find(b => b.id === form.dataset.business);
      if (!biz) return;
      const rating = Number(v.rating) || 5;
      biz.reviewsList = biz.reviewsList || [];
      biz.reviewsList.unshift({
        author: app.currentUser.name,
        rating,
        date: 'Agora mesmo',
        text: v.text.trim()
      });
      biz.reviewsCount = (biz.reviewsCount || 0) + 1;
      const avg = biz.reviewsList.reduce((s, r) => s + r.rating, 0) / biz.reviewsList.length;
      biz.rating = Number(((biz.rating * 3 + avg) / 4).toFixed(1));
      await LabDB.putItem('businesses', biz);
      toast('Avaliação publicada! Obrigado por contribuir.');
      render();
      return;
    }

    // 13. Busca rápida do hero (Cliente)
    if (form.id === 'home-quick-search') {
      app.ui.exploreQuery = (v.q || '').trim();
      app.ui.businessFilter = 'Todos';
      location.hash = '/explorar';
      render();
      return;
    }

    // 14. Editar perfil
    if (form.id === 'profile-edit-form') {
      const oldEmail = app.currentUser.email;
      const newEmail = v.email.trim().toLowerCase();
      if (newEmail !== oldEmail && app.accounts.some(a => a.email.toLowerCase() === newEmail)) {
        toast('Este e-mail já está em uso por outra conta.', 'warn');
        return;
      }
      app.currentUser.name = v.name.trim();
      app.currentUser.email = newEmail;
      app.currentUser.neighborhood = v.neighborhood.trim();
      app.currentUser.phone = v.phone.trim();
      await saveCurrentUser();

      // Se e-mail mudou, propaga para registros, negócios, vagas e estudos próprios
      if (newEmail !== oldEmail) {
        for (const r of app.records) if (r.ownerEmail === oldEmail) { r.ownerEmail = newEmail; await LabDB.putItem('records', r); }
        for (const o of app.opportunities) if (o.ownerEmail === oldEmail) { o.ownerEmail = newEmail; await LabDB.putItem('opportunities', o); }
        for (const b of app.businesses) if (b.ownerEmail === oldEmail) { b.ownerEmail = newEmail; await LabDB.putItem('businesses', b); }
        for (const l of app.studyLogs) if (l.ownerEmail === oldEmail) { l.ownerEmail = newEmail; await LabDB.putItem('studyLogs', l); }
      }
      toast('Perfil atualizado com sucesso!');
      render();
    }
  });

  // Reset activeLesson ao navegar para outro curso
  window.addEventListener('hashchange', () => {
    app.ui.activeLesson = 0;
    app.ui.modal = null;
    render();
  });

  // Fechar modal com tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && app.ui.modal) {
      app.ui.modal = null;
      app.ui.modalData = null;
      render();
    }
  });

  async function boot() {
    CLCharts.bindTooltips();
    const loaded = await LabDB.bootstrap();
    app.accounts = loaded.accounts;
    app.businesses = loaded.businesses;
    app.opportunities = loaded.opportunities;
    app.records = loaded.records;
    app.studyLogs = loaded.studyLogs;
    app.messages = loaded.messages;

    if (loaded.sessionAccountId) {
      app.currentUser = app.accounts.find(a => a.id === loaded.sessionAccountId) || null;
      if (app.currentUser) {
        app.ui.planCycle = app.currentUser.billingCycle || 'monthly';
      }
    }

    // Link direto de demonstração: ?demo=empresa ou ?demo=cliente (ótimo para apresentações)
    const demo = new URLSearchParams(location.search).get('demo');
    if (demo === 'empresa' || demo === 'cliente') {
      const demoEmail = demo === 'empresa' ? 'camila@aurora.com.br' : 'rafael@email.com';
      const demoAcc = app.accounts.find(a => a.email === demoEmail);
      const targetHash = location.hash && location.hash !== '#/' ? location.hash : '';
      history.replaceState(null, '', location.pathname + (targetHash || ''));
      if (demoAcc) {
        app.currentUser = demoAcc;
        resetProfileFilters();
        app.ui.planCycle = demoAcc.billingCycle || 'monthly';
        await LabDB.setMeta('sessionAccountId', demoAcc.id);
        if (!targetHash) location.hash = demo === 'empresa' ? '/painel' : '/inicio';
      }
    }
    render();
  }

  boot();
})();
