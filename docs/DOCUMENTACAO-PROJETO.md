# Conecta Lab · Paulista — Documentação Oficial do Projeto

**Plataforma Digital Integrada para Negócios Locais, Capacitação Segmentada, Oportunidades e Relatórios de Desempenho**

*Versão 2.0 · Paulista, Pernambuco · Site ao vivo: [josuetrajano21.github.io/conectalab](https://josuetrajano21.github.io/conectalab/) · Repositório: [github.com/JosueTrajano21/conectalab](https://github.com/JosueTrajano21/conectalab)*

---

## 1. Visão Geral do Projeto

O **Conecta Lab · Paulista** é uma plataforma web responsiva criada para fortalecer a economia local e acelerar o desenvolvimento profissional de moradores e empreendedores de Paulista (PE).

Em vez de oferecer uma interface genérica que mistura ferramentas de gestão empresarial com navegação de consumidores, o Conecta Lab foi desenhado em torno de **quatro pilares estratégicos**:

1. **Planos gratuitos e pagos no cadastro e pós-cadastro:** modelo freemium transparente que permite começar gratuitamente ou contratar recursos avançados durante o cadastro ou a qualquer momento depois.
2. **Relatório de desempenho visual com gráficos:** área intuitiva que transforma registros de trabalho, receitas, despesas, entregas e horas de estudo em gráficos interativos, metas e relatórios exportáveis em PDF e CSV.
3. **Separação de conteúdos por tipo de usuário:** divisão completa entre **Empresas** (foco em gestão, finanças, vendas, vagas e vitrine B2B) e **Clientes** (foco em serviços do bairro, carreira, finanças pessoais, vagas e cupons).
4. **Personalização integral da experiência:** menus, identidade visual, cursos, permissões de rota e ações rápidas adaptam-se automaticamente ao perfil conectado, mantendo a plataforma organizada, limpa e intuitiva.

---

## 2. Problema Identificado e Solução Proposta

### O Problema
- **Pequenos negócios locais** costumam gerenciar finanças em anotações soltas, têm dificuldade para divulgar seus serviços no bairro, sofrem para contratar pessoas da região e não visualizam facilmente o resultado mensal do próprio trabalho.
- **Moradores e profissionais (clientes)** enfrentam informações espalhadas para encontrar estabelecimentos confiáveis perto de casa, acessar cursos práticos de empregabilidade e acompanhar vagas locais.
- **Plataformas tradicionais** misturam ambos os públicos nas mesmas telas, criando menus poluídos e experiências confusas.

### A Solução: Conecta Lab
Uma única plataforma web com **experiências separadas desde o primeiro clique**:
- **Visitantes** acessam uma landing page moderna que explica os benefícios para Empresas e Clientes, demonstra o relatório em gráfico ao vivo e compara os planos disponíveis.
- **Usuários cadastrados** entram em um ambiente dedicado exclusivamente ao seu perfil, com tema visual distinto (**Azul Corporativo** para Empresas e **Verde-Petróleo** para Clientes) e proteção automática de rotas.

---

## 3. Detalhamento das Funcionalidades

### 3.1 Planos Gratuitos e Pagos (Durante e Após o Cadastro)

O fluxo de cadastro (`#/cadastro`) foi estruturado em **3 etapas guiadas**:
1. **Tipo de perfil:** escolha clara entre *Sou Empresa / Negócio* ou *Sou Cliente / Público Geral*.
2. **Dados personalizados:** formulário adaptado ao perfil (dados comerciais e CNPJ opcional para Empresas; bairro e interesses para Clientes).
3. **Escolha do plano:** seleção entre plano gratuito e planos pagos, com alternador **Mensal / Anual (20% de desconto)** e checkout integrado via **Pix instantâneo** ou **Cartão de Crédito**.

Após o cadastro, a aba **Planos & Assinatura (`#/planos`)** permite consultar o plano ativo, comparar benefícios e fazer upgrade, troca de ciclo ou retorno ao plano gratuito com efeito imediato nos recursos liberados.

#### Planos para Empresas

| Plano | Mensal | Anual (por mês) | Principais Benefícios |
| --- | --- | --- | --- |
| **Essencial** | R$ 0 | R$ 0 | Vitrine comercial em Paulista, 3 cursos B2B gratuitos, relatório básico (30 dias), 1 vaga ativa e chat com clientes. |
| **Profissional** *(Mais popular)* | R$ 49,90 | R$ 39,90 | Selo Empresa Verificada, destaque nas buscas, cursos Profissionais com certificado, relatório anual + exportação CSV, até 5 vagas ativas, cupom promocional e até 3 gestores. |
| **Empresarial** | R$ 119,90 | R$ 95,90 | Tudo do Profissional + acesso integral a todos os cursos B2B, vagas ilimitadas, destaque na página inicial, até 10 colaboradores, mentoria mensal e suporte prioritário. |

#### Planos para Clientes

| Plano | Mensal | Anual (por mês) | Principais Benefícios |
| --- | --- | --- | --- |
| **Gratuito** | R$ 0 | R$ 0 | Busca completa de serviços locais, 3 cursos gratuitos, candidaturas a vagas, favoritos, avaliações, chat e painel de progresso pessoal. |
| **Conecta+** *(Recomendado)* | R$ 19,90 | R$ 15,90 | Tudo do Gratuito + cursos exclusivos Conecta+ com certificado, clube de cupons em parceiros de Paulista, destaque nas candidaturas e exportação PDF/CSV. |
| **Carreira Pro** | R$ 39,90 | R$ 31,90 | Tudo do Conecta+ + acesso total a todos os cursos para clientes, acesso antecipado a novas vagas, certificados verificados e revisão guiada de currículo. |

---

### 3.2 Relatório de Desempenho com Gráficos Interativos

Desenvolvido com motor próprio de gráficos SVG responsivos (`js/charts.js`), garantindo carregamento instantâneo, alta nitidez em qualquer tela e funcionamento mesmo sem internet:

- **Para Empresas (`#/relatorios`):**
  - **KPIs automáticos:** Receita Total, Despesas Operacionais, Resultado Líquido com margem percentual e Atividades Concluídas.
  - **Gráfico Combinado (Barras + Linha):** compara mês a mês (ou semana a semana) receitas, despesas e evolução do resultado líquido, com tooltips detalhados ao passar o mouse.
  - **Gráficos de Rosca (Donut):** exibem a participação de cada categoria de trabalho e dos canais de origem dos clientes (*Conecta Lab*, *Instagram*, *Indicação*, *Recorrente*).
  - **Metas do Mês:** barras de progresso configuráveis (Faturamento, Pedidos/Entregas e Capacitação da Equipe).
  - **Lançamento em tempo real:** o modal *Registrar resultado* permite cadastrar novas receitas, despesas ou entregas atualizando gráficos e tabela na hora.
  - **Geração de Relatório:** botão **Gerar PDF / Imprimir** (layout executivo dedicado via `@media print`) e **Exportar CSV** (liberado nos planos Profissional e Empresarial).

- **Para Clientes (`#/progresso`):**
  - **KPIs pessoais:** Tempo total estudado, aulas concluídas, candidaturas enviadas e negócios favoritos.
  - **Gráfico de Colunas Semanais:** minutos estudados por semana comparados à linha tracejada de meta pessoal.
  - **Gráfico de Rosca:** distribuição do aprendizado por área de interesse.
  - **Registro de sessões de estudo** com atualização imediata e exportação em PDF/CSV.

---

### 3.3 Separação de Conteúdos e Personalização por Perfil

| Dimensão | Perfil Empresa (`company`) | Perfil Cliente (`client`) |
| --- | --- | --- |
| **Tema Visual** | Azul Corporativo (`#1d4ed8`) + Badge *Conta Empresa* | Verde-Petróleo (`#0f766e`) + Badge *Conta Cliente* |
| **Menu Principal** | Painel, Relatórios, Cursos B2B, Minhas Vagas, Meu Negócio, Rede Empresarial, Planos | Início, Explorar Serviços, Cursos, Vagas Locais, Meu Progresso, Comunidade, Planos |
| **Catálogo de Cursos** | **6 cursos empresariais exclusivos:** Organize o Caixa, Instagram Local, Atendimento que Fideliza, Precificação Estratégica (Pro), Gestão de Equipes (Pro) e Formalização MEI/Fiscal (Empresarial). | **6 cursos exclusivos para público geral:** Finanças Pessoais, Currículo e Entrevistas, Ferramentas Digitais, Renda Extra com Serviços (Conecta+), Comunicação Profissional (Conecta+) e Produtividade (Carreira Pro). |
| **Vagas & Oportunidades** | Publicar novas vagas (com controle de cota do plano), encerrar/reabrir e gerenciar status de cada candidato (*Em análise*, *Entrevista*, *Selecionado*). | Explorar vagas abertas, candidatar-se com mensagem personalizada e acompanhar retornos na aba *Minhas Candidaturas*. |
| **Negócios & Chat** | Editar vitrine pública, serviços, cupom promocional, responder chat de clientes e acompanhar avaliações recebidas. | Pesquisar negócios por categoria/bairro, favoritar, resgatar cupons, publicar avaliações com estrelas e conversar no chat. |
| **Segurança de Rotas** | Tentativas de acessar rotas de cliente redirecionam automaticamente para `#/painel`. | Tentativas de acessar rotas de empresa redirecionam automaticamente para `#/inicio`. |

---

## 4. Arquitetura Técnica

A aplicação foi construída com foco em **simplicidade operacional, desempenho instantâneo e facilidade de publicação estática** (sem necessidade de etapa de build):

- **Frontend:** HTML5 semântico, CSS3 modular com Custom Properties e temas por atributo (`[data-role="company"]` e `[data-role="client"]`), JavaScript ES6+ organizado em módulos coesos.
- **Visualização de Dados:** Motor SVG próprio (`js/charts.js`) com tooltips dinâmicos, sem dependência de bibliotecas pesadas de terceiros.
- **Persistência de Dados:** Camada híbrida (`js/db.js`) utilizando **IndexedDB** (`conecta-lab-paulista-v2`) com fallback automático em `localStorage`, mantendo contas, sessões, lançamentos de relatórios, vagas, candidaturas, mensagens, avaliações e progresso de cursos persistidos no navegador.
- **Responsividade & Impressão:** Layout adaptável para Desktop, Tablet e Mobile (com barra de navegação inferior) e folha de estilos `@media print` dedicada para relatórios executivos e certificados de conclusão.

### Estrutura de Diretórios

| Caminho | Responsabilidade |
| --- | --- |
| `index.html` | Ponto de entrada, metadados SEO, favicon SVG e carregamento dos scripts |
| `styles.css` | Sistema de design completo, responsividade, temas por perfil e estilos PDF |
| `js/data.js` | Planos, 12 cursos com conteúdo de aulas, 5 negócios locais, vagas e seed de dados |
| `js/db.js` | Gerenciamento assíncrono do IndexedDB + fallback `localStorage` |
| `js/charts.js` | Geração de gráficos SVG (Barras+Linha, Donut, Colunas e Barras de Metas) |
| `js/ui.js` | Biblioteca de ícones SVG e componentes reutilizáveis (cards, badges, modais) |
| `js/views-public.js` | Landing page pública, página de Login e Wizard de Cadastro em 3 etapas |
| `js/views-app.js` | Todas as telas autenticadas separadas por perfil + modais interativos |
| `js/app.js` | Roteador hash com guards por perfil, controlador de estado e eventos |
| `assets/` | 9 fotografias editoriais otimizadas dos negócios locais e trilhas de ensino |

---

## 5. Guia de Demonstração Ao Vivo (Para Apresentação)

### Contas Prontas para Troca Rápida (na tela *Entrar*)
- **Conta Empresa (Plano Profissional):** `camila@aurora.com.br` · Senha: `123456`
- **Conta Cliente (Plano Gratuito):** `rafael@email.com` · Senha: `123456`

### Sequência Sugerida de Demonstração (5 a 7 minutos)
1. **Landing Page (`#/`):** mostre a apresentação profissional do site, a seção comparando *Área para Empresas* vs. *Área para Clientes*, o gráfico interativo e a alternância de planos (Mensal/Anual).
2. **Cadastro com Plano Pago (`#/cadastro`):** clique em *Criar conta*, passe rapidamente pelas 3 etapas (Perfil → Dados → Escolha do Plano) mostrando como o usuário escolhe plano gratuito ou pago com checkout integrado.
3. **Experiência da Empresa (`#/painel` → `#/relatorios` → `#/cursos`):**
   - Entre na conta *Empresa* e destaque o tema azul e o menu exclusivo B2B.
   - Abra **Relatórios**, passe o mouse nos gráficos, clique em **+ Registrar resultado**, adicione uma receita de R$ 2.500 e mostre o gráfico e os KPIs atualizando ao vivo; clique em **Gerar PDF / Imprimir** para exibir a prévia de impressão.
   - Abra **Cursos B2B** mostrando apenas cursos empresariais e o player de aula com progresso.
4. **Separação e Experiência do Cliente (`#/entrar` → `#/inicio` → `#/explorar` → `#/planos`):**
   - Saia da conta e entre rapidamente como *Cliente*.
   - Mostre a mudança imediata de identidade visual (verde-petróleo), menu e catálogo de cursos (exclusivo para o público geral).
   - Abra um negócio em **Explorar Serviços** e depois acesse **Planos** para demonstrar o upgrade pós-cadastro para o plano *Conecta+* desbloqueando os cursos e cupons em tempo real.

---

## 6. Próximos Passos Evolutivos (Roadmap Pós-Apresentação)

- Integração com backend REST/Node.js e banco de dados relacional (PostgreSQL) para compartilhamento multiusuário em nuvem.
- Gateway de pagamento real (Mercado Pago / Stripe / Pix API) para recorrência automatizada das assinaturas.
- Sistema de notificações em tempo real (e-mail/WhatsApp) para novas candidaturas e mensagens entre clientes e empresas.
- Painel administrativo de moderação regional para expansão do Conecta Lab para outras cidades da Região Metropolitana do Recife.
