# Conecta Lab · Paulista

🌐 **Site ao vivo:** https://josuetrajano21.github.io/conectalab/

Plataforma web completa voltada à conexão entre empresas locais, clientes, capacitação segmentada, oportunidades e acompanhamento de resultados por gráficos em Paulista (PE).

## Principais funcionalidades

1. **Planos gratuitos e pagos no cadastro e pós-cadastro**
   - Fluxo de cadastro guiado em 3 etapas: escolha do perfil (**Empresa** ou **Cliente**), preenchimento de dados personalizados e escolha do plano (Gratuito ou Pago, com ciclo Mensal ou Anual com 20% de desconto e checkout integrado via Pix ou Cartão).
   - Área dedicada **Planos & Assinatura** após o login para fazer upgrade, alterar ciclo ou gerenciar benefícios com desbloqueio imediato de cursos, selo verificado, limites de vagas, cupons e exportação CSV.

2. **Relatório de Desempenho com gráficos interativos**
   - Motor próprio de gráficos SVG responsivos com tooltips interativos: evolução financeira (barras de receita e despesa + linha de resultado líquido), gráficos de rosca (distribuição por categoria e origem de clientes), gráfico de barras semanal (progresso pessoal de clientes) e barras de metas.
   - Lançamento de novos resultados de trabalho ou sessões de estudo com atualização instantânea dos gráficos, filtros por período/categoria, impressão estilizada em PDF (`@media print`) e exportação em CSV.

3. **Separação de conteúdos e experiência personalizada por perfil**
   - **Empresas (`role: company`)**: Painel B2B, Relatório de Desempenho, Cursos Empresariais exclusivos (caixa, Instagram local, atendimento, precificação, liderança, MEI), Gestão de Vagas e Candidatos, Vitrine Comercial com chat/avaliações e Rede Empresarial.
   - **Clientes (`role: client`)**: Portal do Cliente, Explorar Serviços locais com filtros/favoritos/cupons/avaliações/chat, Cursos exclusivos para público geral (finanças pessoais, currículo, tecnologia, renda extra, comunicação e produtividade), Vagas Locais com candidatura direta, Comunidade e Meu Progresso.
   - Proteção de rotas por perfil e tema visual próprio para cada tipo de conta.

## Estrutura do projeto

- `index.html` — Página principal da aplicação
- `styles.css` — Design system responsivo completo + estilos de impressão PDF
- `js/data.js` — Planos, cursos separados por perfil, negócios locais, vagas e dados iniciais
- `js/db.js` — Persistência local em IndexedDB com fallback em `localStorage`
- `js/charts.js` — Gráficos SVG interativos (barras+linha, rosca, colunas e metas)
- `js/ui.js` — Ícones SVG e componentes reutilizáveis
- `js/views-public.js` — Landing page completa, Login e Cadastro em 3 etapas com planos
- `js/views-app.js` — Telas autenticadas separadas para Empresas e Clientes + modais
- `js/app.js` — Roteador com guards de perfil, estado global e eventos
- `assets/` — Fotografias editoriais dos negócios e cursos

## Como executar localmente

Não há etapa de build nem instalação de dependências. Basta servir a pasta raiz com qualquer servidor HTTP estático (por exemplo, `npx serve .` ou `python -m http.server 8080`) ou publicar diretamente via GitHub Pages.

### Contas prontas para teste rápido (na tela Entrar)
- **Empresa (Plano Profissional):** `camila@aurora.com.br` / senha `123456`
- **Cliente (Plano Gratuito):** `rafael@email.com` / senha `123456`
