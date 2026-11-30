/* ============================================================================
   Conecta Lab · Paulista — Views Públicas (Landing Page, Login e Cadastro c/ Planos)
   ============================================================================ */

const CLPublicViews = (() => {
  const { icon, esc, link, brand, planCard, businessCard } = CLUI;

  function publicHeader(active = '', mobileMenuOpen = false) {
    return `
      <header class="site-header">
        <div class="site-container site-header-inner">
          ${brand('#/')}
          <nav class="site-nav" aria-label="Navegação do site">
            <a href="#/" data-scroll="perfis">Para Empresas e Clientes</a>
            <a href="#/" data-scroll="relatorios">Relatórios</a>
            <a href="#/" data-scroll="planos">Planos</a>
            <a href="#/" data-scroll="faq">Dúvidas</a>
          </nav>
          <div class="site-header-actions">
            ${link('entrar', 'Entrar', `btn ghost sm ${active === 'entrar' ? 'active-btn' : ''}`)}
            ${link('cadastro', 'Criar conta', 'btn sm')}
            <button type="button" class="icon-btn sm mobile-menu-btn" data-action="toggle-public-menu" aria-label="Abrir menu" aria-expanded="${mobileMenuOpen ? 'true' : 'false'}">
              ${icon(mobileMenuOpen ? 'x' : 'menu')}
            </button>
          </div>
        </div>
        ${mobileMenuOpen ? `
          <nav class="mobile-public-drawer" aria-label="Menu mobile">
            <a href="#/" data-scroll="perfis">Para Empresas e Clientes</a>
            <a href="#/" data-scroll="relatorios">Relatórios com Gráficos</a>
            <a href="#/" data-scroll="planos">Planos Gratuitos e Pagos</a>
            <a href="#/" data-scroll="faq">Perguntas Frequentes</a>
          </nav>
        ` : ''}
      </header>
    `;
  }

  function landingPage(app) {
    const previewRole = app.ui.landingPlanRole || 'company';
    const previewCycle = app.ui.landingCycle || 'monthly';
    const plans = CLData.PLANS[previewRole];

    // Mini preview chart using sample monthly summary
    const sampleSeries = [
      { label: 'Jul', revenue: 6970, expense: 2680, net: 4290 },
      { label: 'Ago', revenue: 7630, expense: 2890, net: 4740 },
      { label: 'Set', revenue: 8370, expense: 3040, net: 5330 },
      { label: 'Out', revenue: 9320, expense: 3250, net: 6070 },
      { label: 'Nov', revenue: 12470, expense: 3480, net: 8990 }
    ];

    return `
      <div class="public-site">
        ${publicHeader('landing', !!app.ui.publicMenuOpen)}

        <!-- HERO -->
        <section class="lp-hero">
          <div class="site-container lp-hero-grid">
            <div class="lp-hero-copy">
              <div class="lp-pill">${icon('pin')} Plataforma oficial da comunidade de Paulista, PE</div>
              <h1>Impulsione seu negócio ou encontre os melhores serviços e cursos perto de você.</h1>
              <p class="lp-lead">
                O <strong>Conecta Lab</strong> reúne empresas e clientes em experiências personalizadas:
                trilhas exclusivas de capacitação, relatórios visuais de desempenho, oportunidades locais e planos sob medida.
              </p>
              <div class="lp-hero-cta">
                <button type="button" class="btn lg" data-action="start-register" data-role="company">
                  ${icon('building')} Sou Empresa
                </button>
                <button type="button" class="btn outline lg" data-action="start-register" data-role="client">
                  ${icon('user')} Sou Cliente
                </button>
              </div>
              <div class="lp-stats-row">
                <div><strong>5+</strong><span>Negócios ativos em Paulista</span></div>
                <div><strong>12</strong><span>Cursos práticos por perfil</span></div>
                <div><strong>100%</strong><span>Personalizado ao seu acesso</span></div>
              </div>
            </div>

            <div class="lp-hero-visual">
              <div class="hero-photo-frame">
                <img src="assets/team.jpg" alt="Empreendedores locais analisando resultados em Paulista">
                <div class="hero-float-card top">
                  <span class="float-icon green">${icon('trendUp')}</span>
                  <div>
                    <small>Resultado mensal</small>
                    <strong>+34% de crescimento</strong>
                  </div>
                </div>
                <div class="hero-float-card bottom">
                  <span class="float-icon blue">${icon('shield')}</span>
                  <div>
                    <small>Experiência sob medida</small>
                    <strong>Área Empresa & Área Cliente</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- SEPARAÇÃO POR PERFIL (REQUISITOS 3 E 4) -->
        <section class="lp-section" id="perfis">
          <div class="site-container">
            <div class="lp-section-head center">
              <p class="eyebrow">EXPERIÊNCIA PERSONALIZADA</p>
              <h2>Cada perfil acessa exatamente o que precisa</h2>
              <p>Sem menus confusos: ao escolher seu perfil no cadastro, toda a plataforma se adapta aos seus objetivos.</p>
            </div>

            <div class="profile-compare-grid">
              <article class="profile-showcase company">
                <div class="ps-head">
                  <span class="ps-icon">${icon('building')}</span>
                  <div>
                    <span class="eyebrow">PARA ORGANIZAÇÕES E EMPREENDEDORES</span>
                    <h3>Área para Empresas</h3>
                  </div>
                </div>
                <p>Ferramentas focadas em faturamento, organização do trabalho, formação de equipe e visibilidade local.</p>
                <ul class="check-list">
                  <li>${icon('check')} <strong>Cursos Empresariais exclusivos:</strong> fluxo de caixa, precificação, liderança, Instagram local e rotina fiscal MEI.</li>
                  <li>${icon('check')} <strong>Relatório de Desempenho com gráficos:</strong> acompanhe receitas, despesas, entregas, metas e exporte em PDF/CSV.</li>
                  <li>${icon('check')} <strong>Gestão de Vagas e Candidatos:</strong> publique oportunidades e avalie interessados do seu bairro.</li>
                  <li>${icon('check')} <strong>Vitrine comercial & Rede B2B:</strong> gerencie sua página, responda clientes e firme parcerias locais.</li>
                </ul>
                <button type="button" class="btn full" data-action="start-register" data-role="company">
                  Criar conta Empresarial ${icon('arrowRight')}
                </button>
              </article>

              <article class="profile-showcase client">
                <div class="ps-head">
                  <span class="ps-icon">${icon('user')}</span>
                  <div>
                    <span class="eyebrow">PARA MORADORES E PROFISSIONAIS</span>
                    <h3>Área para Clientes</h3>
                  </div>
                </div>
                <p>Tudo para descobrir negócios confiáveis no bairro, conquistar novas vagas e desenvolver sua carreira.</p>
                <ul class="check-list">
                  <li>${icon('check')} <strong>Cursos para o público geral:</strong> finanças pessoais, currículo e entrevistas, ferramentas digitais e renda extra.</li>
                  <li>${icon('check')} <strong>Explorar serviços & cupons locais:</strong> filtre por bairro, veja avaliações reais, favorite e converse no chat.</li>
                  <li>${icon('check')} <strong>Vagas locais com candidatura em 1 clique:</strong> acompanhe o status de cada seleção em tempo real.</li>
                  <li>${icon('check')} <strong>Painel Meu Progresso:</strong> gráficos de horas estudadas, metas semanais e certificados digitais.</li>
                </ul>
                <button type="button" class="btn client-btn full" data-action="start-register" data-role="client">
                  Criar conta de Cliente ${icon('arrowRight')}
                </button>
              </article>
            </div>
          </div>
        </section>

        <!-- RELATÓRIO DE DESEMPENHO SHOWCASE (REQUISITO 2) -->
        <section class="lp-section tinted" id="relatorios">
          <div class="site-container lp-split-report">
            <div>
              <p class="eyebrow">RELATÓRIO DE DESEMPENHO</p>
              <h2>Visualize os resultados do seu trabalho em gráficos claros</h2>
              <p class="lp-text">
                Chega de dados perdidos em anotações soltas. Registre vendas, despesas, serviços realizados ou metas de estudo em segundos
                e veja tudo ganhar forma automaticamente em gráficos interativos.
              </p>
              <div class="feature-mini-list">
                <div>
                  <span class="mini-ico">${icon('chart')}</span>
                  <div>
                    <strong>Gráficos interativos em tempo real</strong>
                    <p>Evolução de receitas, despesas, resultado líquido e distribuição por categoria e canal.</p>
                  </div>
                </div>
                <div>
                  <span class="mini-ico">${icon('printer')}</span>
                  <div>
                    <strong>Geração de relatório pronto para PDF e CSV</strong>
                    <p>Filtre por período e imprima ou salve um relatório executivo limpo com um clique.</p>
                  </div>
                </div>
                <div>
                  <span class="mini-ico">${icon('sliders')}</span>
                  <div>
                    <strong>Metas personalizadas</strong>
                    <p>Defina objetivos mensais de faturamento, pedidos ou horas de estudo e acompanhe a porcentagem concluída.</p>
                  </div>
                </div>
              </div>
              <div style="margin-top:24px">
                <button type="button" class="btn" data-action="start-register" data-role="company">
                  Experimentar área de relatórios ${icon('arrowRight')}
                </button>
              </div>
            </div>

            <div class="lp-report-preview panel">
              <div class="panel-head-row">
                <div>
                  <span class="pill">Prévia interativa · Relatório Mensal</span>
                  <h3>Evolução do Trabalho</h3>
                </div>
                <strong class="positive-tag">+28,4% no trimestre</strong>
              </div>
              ${CLCharts.comboBarLine(sampleSeries, { ariaLabel: 'Prévia do gráfico de evolução financeira' })}
            </div>
          </div>
        </section>

        <!-- NEGÓCIOS EM DESTAQUE EM PAULISTA -->
        <section class="lp-section">
          <div class="site-container">
            <div class="lp-section-head">
              <div>
                <p class="eyebrow">COMUNIDADE ATIVA EM PAULISTA</p>
                <h2>Negócios locais que crescem com o Conecta Lab</h2>
                <p>Conheça alguns dos estabelecimentos verificados da nossa rede regional.</p>
              </div>
              ${link('cadastro', 'Ver rede completa', 'btn outline')}
            </div>
            <div class="business-grid">
              ${app.businesses.slice(0, 3).map(b => businessCard(b, null, { publicPreview: true })).join('')}
            </div>
          </div>
        </section>

        <!-- PLANOS GRATUITOS E PAGOS (REQUISITO 1) -->
        <section class="lp-section tinted" id="planos">
          <div class="site-container">
            <div class="lp-section-head center">
              <p class="eyebrow">PLANOS FLEXÍVEIS</p>
              <h2>Escolha o plano ideal durante ou após o cadastro</h2>
              <p>Comece gratuitamente e evolua conforme suas necessidades, com transparência e sem fidelidade obrigatória.</p>
            </div>

            <div class="pricing-controls">
              <div class="segmented" role="tablist" aria-label="Tipo de plano">
                <button type="button" class="${previewRole === 'company' ? 'active' : ''}" data-action="lp-plan-role" data-role="company">
                  ${icon('building')} Planos para Empresas
                </button>
                <button type="button" class="${previewRole === 'client' ? 'active' : ''}" data-action="lp-plan-role" data-role="client">
                  ${icon('user')} Planos para Clientes
                </button>
              </div>

              <div class="billing-toggle">
                <button type="button" class="${previewCycle === 'monthly' ? 'active' : ''}" data-action="lp-cycle" data-cycle="monthly">Mensal</button>
                <button type="button" class="${previewCycle === 'annual' ? 'active' : ''}" data-action="lp-cycle" data-cycle="annual">Anual <span class="save-pill">-20%</span></button>
              </div>
            </div>

            <div class="plans-grid">
              ${plans.map(plan => planCard(plan, {
                cycle: previewCycle,
                role: previewRole,
                ctaAction: 'lp-pick-plan',
                ctaLabel: plan.monthlyPrice === 0 ? 'Começar grátis' : `Assinar ${plan.name}`
              })).join('')}
            </div>
          </div>
        </section>

        <!-- DEPOIMENTOS -->
        <section class="lp-section">
          <div class="site-container">
            <div class="lp-section-head center">
              <p class="eyebrow">QUEM USA E RECOMENDA</p>
              <h2>Histórias reais da comunidade de Paulista</h2>
            </div>
            <div class="testimonials-grid">
              ${CLData.TESTIMONIALS.map(t => `
                <article class="testimonial-card">
                  <span class="pill">${esc(t.badge)}</span>
                  <p class="quote">“${esc(t.quote)}”</p>
                  <div class="testimonial-author">
                    <span class="mini-avatar">${esc(CLUI.initials(t.name))}</span>
                    <div>
                      <strong>${esc(t.name)}</strong>
                      <small>${esc(t.role)}</small>
                    </div>
                  </div>
                </article>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- FAQ -->
        <section class="lp-section tinted" id="faq">
          <div class="site-container faq-container">
            <div class="lp-section-head center">
              <p class="eyebrow">PERGUNTAS FREQUENTES</p>
              <h2>Tire suas dúvidas sobre o Conecta Lab</h2>
            </div>
            <div class="faq-list">
              ${CLData.FAQS.map((item, idx) => `
                <details class="faq-item" ${idx === 0 ? 'open' : ''}>
                  <summary>${esc(item.q)} ${icon('chevron')}</summary>
                  <p>${esc(item.a)}</p>
                </details>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- CTA FINAL -->
        <section class="lp-cta-banner">
          <div class="site-container lp-cta-box">
            <div>
              <h2>Pronto para transformar sua rotina em Paulista?</h2>
              <p>Crie sua conta em menos de 2 minutos, escolha seu perfil e personalize seu plano.</p>
            </div>
            <div class="lp-cta-btns">
              ${link('cadastro', 'Criar conta agora', 'btn white lg')}
              ${link('entrar', 'Já tenho conta', 'btn ghost-white lg')}
            </div>
          </div>
        </section>

        <!-- FOOTER -->
        <footer class="site-footer">
          <div class="site-container footer-grid">
            <div>
              ${brand('#/')}
              <p class="footer-desc">Plataforma digital de conexão entre negócios locais, capacitação profissional, relatórios de desempenho e oportunidades em Paulista, Pernambuco.</p>
            </div>
            <div>
              <h4>Plataforma</h4>
              <ul>
                <li><a href="#/" data-scroll="perfis">Para Empresas</a></li>
                <li><a href="#/" data-scroll="perfis">Para Clientes</a></li>
                <li><a href="#/" data-scroll="relatorios">Relatórios</a></li>
                <li><a href="#/" data-scroll="planos">Planos e preços</a></li>
              </ul>
            </div>
            <div>
              <h4>Acesso</h4>
              <ul>
                <li>${link('cadastro', 'Criar nova conta')}</li>
                <li>${link('entrar', 'Entrar na plataforma')}</li>
                <li><a href="#/" data-scroll="faq">Central de dúvidas</a></li>
              </ul>
            </div>
            <div>
              <h4>Atendimento Regional</h4>
              <p class="footer-meta">${icon('pin')} Paulista, Pernambuco · Brasil</p>
              <p class="footer-meta">${icon('phone')} contato@conectalabpaulista.com.br</p>
            </div>
          </div>
          <div class="site-container footer-bottom">
            <span>© 2026 Conecta Lab Paulista. Todos os direitos reservados.</span>
            <span>Feito para fortalecer a economia e os talentos locais.</span>
          </div>
        </footer>
      </div>
    `;
  }

  function loginPage(app) {
    return `
      <div class="auth-page">
        ${publicHeader('entrar', !!app.ui.publicMenuOpen)}
        <div class="auth-split site-container">
          <aside class="auth-aside">
            <img src="assets/bakery.jpg" alt="Negócio local em Paulista">
            <div class="auth-aside-copy">
              <span class="lp-pill light">${icon('spark')} Bem-vindo de volta</span>
              <h2>Sua experiência personalizada espera por você.</h2>
              <p>Acesse seus cursos, relatórios com gráficos, vagas e conexões em Paulista com a interface adaptada ao seu perfil.</p>
            </div>
          </aside>

          <section class="auth-card">
            <div class="auth-card-head">
              <h1>Entrar na conta</h1>
              <p class="muted">Informe seu e-mail e senha cadastrados para continuar.</p>
            </div>

            ${app.ui.authError ? `<div class="alert error">${esc(app.ui.authError)}</div>` : ''}

            <form id="login-form" class="stacked-form">
              <div class="field">
                <label for="login-email">E-mail</label>
                <input id="login-email" name="email" type="email" required placeholder="seu@email.com" autocomplete="email">
              </div>
              <div class="field">
                <label for="login-password">Senha</label>
                <input id="login-password" name="password" type="password" required placeholder="Digite sua senha" autocomplete="current-password">
              </div>
              <button class="btn full lg" type="submit">Entrar na plataforma</button>
            </form>

            <div class="auth-divider"><span>ou acesse uma conta pronta para explorar os perfis</span></div>

            <div class="quick-login-grid">
              <button type="button" class="quick-acc-btn company" data-action="quick-login" data-email="camila@aurora.com.br">
                <span class="qa-ico">${icon('building')}</span>
                <span>
                  <strong>Entrar como Empresa</strong>
                  <small>Padaria Aurora · Plano Profissional</small>
                </span>
              </button>
              <button type="button" class="quick-acc-btn client" data-action="quick-login" data-email="rafael@email.com">
                <span class="qa-ico">${icon('user')}</span>
                <span>
                  <strong>Entrar como Cliente</strong>
                  <small>Rafael Moura · Plano Gratuito</small>
                </span>
              </button>
            </div>

            <p class="auth-switch">Ainda não possui cadastro? ${link('cadastro', 'Criar conta agora', 'text-link')}</p>
          </section>
        </div>
      </div>
    `;
  }

  function registerPage(app) {
    const reg = app.reg;
    const step = reg.step || 1;
    const role = reg.role || 'company';
    const cycle = reg.billingCycle || 'monthly';
    const plans = CLData.PLANS[role];
    const selectedPlan = CLData.getPlan(role, reg.planId || 'free');
    const isPaid = selectedPlan.monthlyPrice > 0;
    const price = cycle === 'annual' ? selectedPlan.annualPrice : selectedPlan.monthlyPrice;
    const annualTotal = (selectedPlan.annualPrice * 12).toFixed(2).replace('.', ',');

    return `
      <div class="auth-page register-page">
        ${publicHeader('cadastro', !!app.ui.publicMenuOpen)}
        <div class="site-container register-wrap">
          <div class="register-head">
            <p class="eyebrow">CADASTRO PERSONALIZADO</p>
            <h1>Crie sua conta no Conecta Lab</h1>
            <p class="muted">Configure seu perfil e escolha o plano ideal para começar.</p>
          </div>

          <!-- STEPPER -->
          <ol class="stepper" aria-label="Etapas do cadastro">
            <li class="${step >= 1 ? 'active' : ''} ${step > 1 ? 'done' : ''}">
              <button type="button" data-action="reg-goto" data-step="1">
                <span>${step > 1 ? icon('check') : '1'}</span>
                <strong>Tipo de perfil</strong>
              </button>
            </li>
            <li class="${step >= 2 ? 'active' : ''} ${step > 2 ? 'done' : ''}">
              <button type="button" data-action="reg-goto" data-step="2" ${step < 2 ? 'disabled' : ''}>
                <span>${step > 2 ? icon('check') : '2'}</span>
                <strong>Seus dados</strong>
              </button>
            </li>
            <li class="${step >= 3 ? 'active' : ''}">
              <button type="button" data-action="reg-goto" data-step="3" ${step < 3 ? 'disabled' : ''}>
                <span>3</span>
                <strong>Escolha do plano</strong>
              </button>
            </li>
          </ol>

          ${app.ui.regError ? `<div class="alert error" style="max-width:860px;margin:0 auto 20px">${esc(app.ui.regError)}</div>` : ''}

          <!-- STEP 1: PERFIL -->
          ${step === 1 ? `
            <div class="reg-card">
              <h2>Como você vai utilizar o Conecta Lab?</h2>
              <p class="muted">A plataforma organiza automaticamente seus cursos, menus e funcionalidades de acordo com o perfil escolhido.</p>

              <div class="role-pick-grid">
                <button type="button" class="role-pick-card ${role === 'company' ? 'selected' : ''}" data-action="reg-role" data-role="company">
                  <div class="rp-top">
                    <span class="rp-icon company">${icon('building')}</span>
                    <span class="rp-radio">${role === 'company' ? icon('check') : ''}</span>
                  </div>
                  <h3>Sou Empresa / Negócio</h3>
                  <p>Para comércios, prestadores, organizações e empreendedores que querem gerenciar resultados e crescer.</p>
                  <ul>
                    <li>${icon('check')} Cursos exclusivos de gestão, caixa e marketing B2B</li>
                    <li>${icon('check')} Relatório de Desempenho completo com gráficos</li>
                    <li>${icon('check')} Publicação de vagas e gestão de candidatos</li>
                    <li>${icon('check')} Vitrine comercial e Rede Empresarial</li>
                  </ul>
                </button>

                <button type="button" class="role-pick-card ${role === 'client' ? 'selected' : ''}" data-action="reg-role" data-role="client">
                  <div class="rp-top">
                    <span class="rp-icon client">${icon('user')}</span>
                    <span class="rp-radio">${role === 'client' ? icon('check') : ''}</span>
                  </div>
                  <h3>Sou Cliente / Público Geral</h3>
                  <p>Para moradores, estudantes e profissionais buscando serviços locais, capacitação e oportunidades.</p>
                  <ul>
                    <li>${icon('check')} Cursos de carreira, finanças pessoais e tecnologia</li>
                    <li>${icon('check')} Busca de negócios, avaliações, cupons e chat</li>
                    <li>${icon('check')} Candidatura direta a vagas em Paulista</li>
                    <li>${icon('check')} Painel Meu Progresso com gráficos de estudo</li>
                  </ul>
                </button>
              </div>

              <div class="reg-footer-actions">
                <span class="muted">Já tem uma conta? ${link('entrar', 'Entrar agora', 'text-link')}</span>
                <button type="button" class="btn lg" data-action="reg-next-1">
                  Continuar como ${role === 'company' ? 'Empresa' : 'Cliente'} ${icon('arrowRight')}
                </button>
              </div>
            </div>
          ` : ''}

          <!-- STEP 2: DADOS -->
          ${step === 2 ? `
            <div class="reg-card">
              <div class="reg-step-banner ${role}">
                ${CLUI.roleBadge(role)}
                <span>Preencha seus dados para personalizar sua experiência</span>
              </div>

              <form id="reg-step2-form" class="stacked-form">
                <div class="form-row">
                  <div class="field">
                    <label for="reg-name">${role === 'company' ? 'Nome do responsável' : 'Nome completo'}</label>
                    <input id="reg-name" name="name" required value="${esc(reg.name || '')}" placeholder="Ex.: Ana Beatriz Silva">
                  </div>
                  <div class="field">
                    <label for="reg-email">E-mail de acesso</label>
                    <input id="reg-email" name="email" type="email" required value="${esc(reg.email || '')}" placeholder="voce@exemplo.com.br">
                  </div>
                </div>

                <div class="form-row">
                  <div class="field">
                    <label for="reg-password">Crie uma senha</label>
                    <input id="reg-password" name="password" type="password" required minlength="4" value="${esc(reg.password || '')}" placeholder="Mínimo 4 caracteres">
                  </div>
                  <div class="field">
                    <label for="reg-phone">WhatsApp / Telefone</label>
                    <input id="reg-phone" name="phone" inputmode="tel" value="${esc(reg.phone || '')}" placeholder="(81) 99999-9999">
                  </div>
                </div>

                ${role === 'company' ? `
                  <hr class="form-sep">
                  <h3 class="form-subhead">${icon('store')} Informações do seu negócio</h3>
                  <div class="form-row">
                    <div class="field">
                      <label for="reg-biz-name">Nome da empresa / negócio</label>
                      <input id="reg-biz-name" name="businessName" required value="${esc(reg.businessName || '')}" placeholder="Ex.: Café Sabor do Bairro">
                    </div>
                    <div class="field">
                      <label for="reg-category">Categoria</label>
                      <select id="reg-category" name="category">
                        ${['Padaria e café', 'Costura e ajustes', 'Flores e presentes', 'Beleza e bem-estar', 'Serviços e espaço', 'Alimentação', 'Comércio local', 'Consultoria e serviços'].map(cat =>
                          `<option value="${cat}" ${reg.category === cat ? 'selected' : ''}>${cat}</option>`
                        ).join('')}
                      </select>
                    </div>
                  </div>
                  <div class="form-row">
                    <div class="field">
                      <label for="reg-neighborhood">Bairro em Paulista</label>
                      <input id="reg-neighborhood" name="neighborhood" required value="${esc(reg.neighborhood || '')}" placeholder="Ex.: Janga, Centro, Vila Mariana">
                    </div>
                    <div class="field">
                      <label for="reg-cnpj">CNPJ ou MEI <small class="muted">(opcional)</small></label>
                      <input id="reg-cnpj" name="cnpj" value="${esc(reg.cnpj || '')}" placeholder="00.000.000/0001-00">
                    </div>
                  </div>
                  <div class="field">
                    <label for="reg-desc">Descrição do negócio</label>
                    <textarea id="reg-desc" name="description" placeholder="Conte resumidamente seus produtos ou serviços...">${esc(reg.description || '')}</textarea>
                  </div>
                ` : `
                  <hr class="form-sep">
                  <h3 class="form-subhead">${icon('spark')} Personalize seus interesses</h3>
                  <div class="field">
                    <label for="reg-neighborhood">Seu bairro em Paulista</label>
                    <input id="reg-neighborhood" name="neighborhood" required value="${esc(reg.neighborhood || '')}" placeholder="Ex.: Janga, Maranguape, Pau Amarelo, Centro">
                  </div>
                  <div class="field">
                    <label>O que você mais deseja explorar?</label>
                    <div class="interest-checks">
                      ${['Finanças Pessoais', 'Carreira', 'Tecnologia', 'Empreendedorismo', 'Serviços locais', 'Desenvolvimento'].map(tag => {
                        const checked = (reg.interests || ['Carreira', 'Finanças Pessoais']).includes(tag);
                        return `
                          <label class="interest-pill ${checked ? 'checked' : ''}">
                            <input type="checkbox" name="interests" value="${tag}" ${checked ? 'checked' : ''}>
                            <span>${tag}</span>
                          </label>
                        `;
                      }).join('')}
                    </div>
                  </div>
                `}

                <div class="reg-footer-actions">
                  <button type="button" class="btn ghost" data-action="reg-goto" data-step="1">${icon('arrow')} Voltar</button>
                  <button type="submit" class="btn lg">Escolher plano ${icon('arrowRight')}</button>
                </div>
              </form>
            </div>
          ` : ''}

          <!-- STEP 3: ESCOLHA DO PLANO (REQUISITO 1) -->
          ${step === 3 ? `
            <div class="reg-card wide">
              <div class="reg-plan-top">
                <div>
                  ${CLUI.roleBadge(role)}
                  <h2>Escolha o plano para iniciar sua conta</h2>
                  <p class="muted">Selecione o plano gratuito ou um plano pago com recursos avançados. Você pode alterar depois a qualquer momento.</p>
                </div>
                <div class="billing-toggle">
                  <button type="button" class="${cycle === 'monthly' ? 'active' : ''}" data-action="reg-cycle" data-cycle="monthly">Mensal</button>
                  <button type="button" class="${cycle === 'annual' ? 'active' : ''}" data-action="reg-cycle" data-cycle="annual">Anual <span class="save-pill">-20%</span></button>
                </div>
              </div>

              <div class="plans-grid">
                ${plans.map(plan => planCard(plan, {
                  cycle,
                  role,
                  selectable: true,
                  isSelected: selectedPlan.id === plan.id,
                  ctaAction: 'reg-select-plan'
                })).join('')}
              </div>

              <form id="reg-finish-form" class="checkout-section">
                ${isPaid ? `
                  <div class="checkout-box">
                    <div class="checkout-left">
                      <h3>${icon('creditCard')} Forma de pagamento</h3>
                      <p class="muted">Ativação imediata dos recursos do plano <strong>${esc(selectedPlan.name)}</strong> com 7 dias de garantia.</p>

                      <div class="pay-methods">
                        <button type="button" class="pay-tab ${(reg.paymentMethod || 'pix') === 'pix' ? 'active' : ''}" data-action="reg-pay-method" data-method="pix">
                          ${icon('qr')} Pix instantâneo
                        </button>
                        <button type="button" class="pay-tab ${reg.paymentMethod === 'card' ? 'active' : ''}" data-action="reg-pay-method" data-method="card">
                          ${icon('creditCard')} Cartão de crédito
                        </button>
                      </div>

                      ${(reg.paymentMethod || 'pix') === 'pix' ? `
                        <div class="pix-box">
                          <div class="pix-qr-mock">${icon('qr')}</div>
                          <div>
                            <strong>Pagamento via Pix com liberação na hora</strong>
                            <p>Ao confirmar, sua assinatura <strong>${esc(selectedPlan.name)}</strong> será ativada instantaneamente e o recibo ficará disponível na aba Planos.</p>
                          </div>
                        </div>
                      ` : `
                        <div class="card-fields">
                          <div class="field">
                            <label for="card-holder">Nome impresso no cartão</label>
                            <input id="card-holder" name="cardHolder" required value="${esc(reg.name || '')}" placeholder="NOME COMPLETO">
                          </div>
                          <div class="form-row">
                            <div class="field">
                              <label for="card-num">Número do cartão</label>
                              <input id="card-num" name="cardNumber" required inputmode="numeric" maxlength="19" placeholder="0000 0000 0000 0000">
                            </div>
                            <div class="form-row compact">
                              <div class="field">
                                <label for="card-exp">Validade</label>
                                <input id="card-exp" name="cardExp" required maxlength="5" placeholder="MM/AA">
                              </div>
                              <div class="field">
                                <label for="card-cvv">CVV</label>
                                <input id="card-cvv" name="cardCvv" required maxlength="4" inputmode="numeric" placeholder="123">
                              </div>
                            </div>
                          </div>
                        </div>
                      `}
                    </div>

                    <div class="checkout-summary">
                      <h4>Resumo do pedido</h4>
                      <div class="sum-row"><span>Perfil</span><strong>${role === 'company' ? 'Empresa' : 'Cliente'}</strong></div>
                      <div class="sum-row"><span>Plano escolhido</span><strong>${esc(selectedPlan.name)}</strong></div>
                      <div class="sum-row"><span>Ciclo</span><strong>${cycle === 'annual' ? 'Anual (20% OFF)' : 'Mensal'}</strong></div>
                      <div class="sum-row total">
                        <span>Total</span>
                        <strong>R$ ${price.toFixed(2).replace('.', ',')}<small>/mês</small></strong>
                      </div>
                      ${cycle === 'annual' ? `<p class="sum-note">Cobrança anual equivalente a R$ ${annualTotal}/ano.</p>` : ''}
                      <p class="sum-secure">${icon('shield')} Ambiente seguro · Troque ou cancele quando quiser</p>
                    </div>
                  </div>
                ` : `
                  <div class="free-confirm-bar">
                    <div>
                      <strong>Plano ${esc(selectedPlan.name)} selecionado (R$ 0/mês)</strong>
                      <p>Você poderá fazer upgrade para planos pagos a qualquer momento após entrar na plataforma.</p>
                    </div>
                  </div>
                `}

                <div class="reg-footer-actions">
                  <button type="button" class="btn ghost" data-action="reg-goto" data-step="2">${icon('arrow')} Voltar aos dados</button>
                  <button type="submit" class="btn lg">
                    ${isPaid ? `${icon('check')} Confirmar plano ${esc(selectedPlan.name)} e entrar` : `${icon('check')} Concluir cadastro gratuito`}
                  </button>
                </div>
              </form>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  return {
    landingPage,
    loginPage,
    registerPage
  };
})();
