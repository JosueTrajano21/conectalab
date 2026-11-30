/* ============================================================================
   Conecta Lab · Paulista — Dados estruturados da plataforma
   Planos, cursos segmentados por perfil, negócios locais, oportunidades e relatórios.
   ============================================================================ */

const CLData = (() => {
  const PLANS = {
    company: [
      {
        id: 'free',
        tier: 0,
        name: 'Essencial',
        tagline: 'Ideal para começar a presença digital do seu negócio em Paulista.',
        monthlyPrice: 0,
        annualPrice: 0,
        badge: null,
        highlighted: false,
        limits: {
          maxVacancies: 1,
          proCourses: false,
          enterpriseCourses: false,
          exportCsv: false,
          annualComparison: false,
          verifiedBadge: false,
          teamMembers: 1
        },
        features: [
          { label: 'Vitrine comercial completa em Paulista', included: true },
          { label: 'Acesso aos 3 cursos empresariais gratuitos', included: true },
          { label: 'Relatório de desempenho básico (30 dias)', included: true },
          { label: 'Publicação de até 1 vaga ativa', included: true },
          { label: 'Chat direto com clientes locais', included: true },
          { label: 'Selo Empresa Verificada + destaque na busca', included: false },
          { label: 'Exportação de relatórios em CSV e visão anual', included: false },
          { label: 'Cursos avançados de precificação, equipe e fiscal', included: false }
        ]
      },
      {
        id: 'pro',
        tier: 1,
        name: 'Profissional',
        tagline: 'Para negócios em crescimento que querem gestão por dados e mais clientes.',
        monthlyPrice: 49.90,
        annualPrice: 39.90,
        badge: 'Mais popular',
        highlighted: true,
        limits: {
          maxVacancies: 5,
          proCourses: true,
          enterpriseCourses: false,
          exportCsv: true,
          annualComparison: true,
          verifiedBadge: true,
          teamMembers: 3
        },
        features: [
          { label: 'Vitrine comercial com selo Empresa Verificada', included: true },
          { label: 'Cursos gratuitos + trilhas Profissionais com certificado', included: true },
          { label: 'Relatórios avançados com comparativo anual e CSV', included: true },
          { label: 'Até 5 vagas ativas com gestão de candidatos', included: true },
          { label: 'Destaque nas buscas locais por categoria', included: true },
          { label: 'Cupom promocional para atrair novos clientes', included: true },
          { label: 'Até 3 membros na equipe de gestão', included: true },
          { label: 'Mentoria mensal e trilha fiscal Empresarial', included: false }
        ]
      },
      {
        id: 'enterprise',
        tier: 2,
        name: 'Empresarial',
        tagline: 'Estrutura completa para empresas consolidadas, equipes e alto volume.',
        monthlyPrice: 119.90,
        annualPrice: 95.90,
        badge: 'Completo',
        highlighted: false,
        limits: {
          maxVacancies: 99,
          proCourses: true,
          enterpriseCourses: true,
          exportCsv: true,
          annualComparison: true,
          verifiedBadge: true,
          teamMembers: 10
        },
        features: [
          { label: 'Tudo do plano Profissional incluído', included: true },
          { label: 'Acesso integral a TODOS os cursos B2B + certificados', included: true },
          { label: 'Vagas ilimitadas com triagem prioritária', included: true },
          { label: 'Relatórios executivos ilimitados (PDF + CSV)', included: true },
          { label: 'Destaque premium na página inicial da comunidade', included: true },
          { label: 'Gestão para até 10 colaboradores e multi-unidade', included: true },
          { label: 'Sessão mensal de mentoria em gestão e finanças', included: true },
          { label: 'Suporte prioritário dedicado em Paulista', included: true }
        ]
      }
    ],
    client: [
      {
        id: 'free',
        tier: 0,
        name: 'Gratuito',
        tagline: 'Explore serviços locais, aprenda habilidades essenciais e encontre vagas.',
        monthlyPrice: 0,
        annualPrice: 0,
        badge: null,
        highlighted: false,
        limits: {
          proCourses: false,
          careerCourses: false,
          coupons: false,
          priorityApply: false,
          exportReport: false
        },
        features: [
          { label: 'Busca completa de negócios e serviços em Paulista', included: true },
          { label: 'Acesso aos 3 cursos gratuitos para o público geral', included: true },
          { label: 'Candidatura direta a vagas da região', included: true },
          { label: 'Favoritos, avaliações e chat com estabelecimentos', included: true },
          { label: 'Painel de progresso pessoal com gráficos', included: true },
          { label: 'Clube de cupons em parceiros locais', included: false },
          { label: 'Cursos exclusivos Conecta+ com certificado', included: false },
          { label: 'Destaque em candidaturas e mentoria de carreira', included: false }
        ]
      },
      {
        id: 'plus',
        tier: 1,
        name: 'Conecta+',
        tagline: 'Acelere seu aprendizado e aproveite benefícios exclusivos no seu bairro.',
        monthlyPrice: 19.90,
        annualPrice: 15.90,
        badge: 'Recomendado',
        highlighted: true,
        limits: {
          proCourses: true,
          careerCourses: false,
          coupons: true,
          priorityApply: true,
          exportReport: true
        },
        features: [
          { label: 'Tudo do plano Gratuito incluído', included: true },
          { label: 'Acesso às trilhas Conecta+ com certificado digital', included: true },
          { label: 'Clube de cupons e descontos em parceiros locais', included: true },
          { label: 'Selo de perfil em destaque ao se candidatar a vagas', included: true },
          { label: 'Exportação do relatório pessoal em PDF e CSV', included: true },
          { label: 'Convites para oficinas presenciais em Paulista', included: true },
          { label: 'Trilha avançada Carreira Pro e revisão de currículo', included: false }
        ]
      },
      {
        id: 'career',
        tier: 2,
        name: 'Carreira Pro',
        tagline: 'Preparação completa para conquistar novas oportunidades e aumentar sua renda.',
        monthlyPrice: 39.90,
        annualPrice: 31.90,
        badge: 'Mais completo',
        highlighted: false,
        limits: {
          proCourses: true,
          careerCourses: true,
          coupons: true,
          priorityApply: true,
          exportReport: true
        },
        features: [
          { label: 'Tudo do plano Conecta+ incluído', included: true },
          { label: 'Acesso total a TODOS os cursos para clientes', included: true },
          { label: 'Acesso antecipado às novas vagas da comunidade', included: true },
          { label: 'Certificados verificados com código de autenticidade', included: true },
          { label: 'Revisão guiada de currículo e portfólio profissional', included: true },
          { label: 'Prioridade máxima em eventos e feiras de emprego', included: true }
        ]
      }
    ]
  };

  const COURSES = [
    /* ================= CURSOS EXCLUSIVOS PARA EMPRESAS ================= */
    {
      id: 'emp-caixa',
      audience: 'company',
      requiredTier: 0,
      planLabel: 'Gratuito',
      name: 'Organize o caixa do seu negócio',
      category: 'Finanças',
      level: 'Essencial',
      duration: '1h 10min',
      instructor: 'Helena Vasconcelos · Consultora Financeira',
      image: 'assets/finance.jpg',
      summary: 'Estruture entradas, saídas, capital de giro e previsibilidade financeira sem depender de planilhas complicadas.',
      lessons: [
        {
          title: 'Por que o fluxo de caixa sustenta a empresa',
          duration: '10 min',
          summary: 'Entenda a diferença entre faturamento, lucro e dinheiro disponível em caixa para evitar surpresas no fim do mês.',
          keyPoints: [
            'Vender bem não garante caixa saudável se os prazos de recebimento e pagamento estiverem desalinhados.',
            'O acompanhamento diário reduz em até 60% o uso de crédito emergencial caro.',
            'Estabeleça um horário fixo de 10 minutos no fechamento do dia para registrar movimentações.'
          ],
          actionTip: 'Anote hoje mesmo o saldo inicial do caixa da sua empresa e defina um caderno ou o painel de Relatórios do Conecta Lab como fonte única.'
        },
        {
          title: 'Separando contas pessoais e contas da empresa',
          duration: '12 min',
          summary: 'Aprenda a definir um pró-labore realista para que as retiradas pessoais não comprometam o crescimento do negócio.',
          keyPoints: [
            'Mantenha contas bancárias ou chaves Pix distintas para pessoa física e jurídica.',
            'Defina um valor fixo mensal (ou quinzenal) para sua retirada como gestor.',
            'Reinvista parte do resultado líquido em estoque, equipamentos ou reserva.'
          ],
          actionTip: 'Calcule quanto você retirou nos últimos 30 dias e transforme esse valor em uma meta organizada de pró-labore.'
        },
        {
          title: 'Classificação inteligente de custos fixos e variáveis',
          duration: '14 min',
          summary: 'Mapeie o que sua empresa paga todo mês independentemente das vendas e o que cresce junto com cada pedido.',
          keyPoints: [
            'Custos fixos: aluguel, energia base, internet, sistemas e equipe fixa.',
            'Custos variáveis: insumos, embalagens, taxas de maquininha e entregas.',
            'Conhecer seu ponto de equilíbrio mostra exatamente quanto precisa vender para empatar.'
          ],
          actionTip: 'Liste seus 5 maiores custos fixos no relatório de desempenho para acompanhar seu peso sobre o faturamento.'
        },
        {
          title: 'Previsão semanal de entradas e compromissos',
          duration: '12 min',
          summary: 'Antecipe semanas de menor movimento e negocie prazos com fornecedores antes de faltar liquidez.',
          keyPoints: [
            'Mapeie boletos e contas com pelo menos 15 dias de antecedência.',
            'Considere prazos de repasse de cartão de crédito e Pix parcelado.',
            'Crie alertas simples para datas de maior concentração de pagamentos.'
          ],
          actionTip: 'Projete os próximos 14 dias listando todas as contas a pagar e recebimentos já confirmados.'
        },
        {
          title: 'Construindo uma reserva de segurança empresarial',
          duration: '10 min',
          summary: 'Saiba como reservar uma pequena porcentagem mensal até acumular de 2 a 3 meses de custos fixos.',
          keyPoints: [
            'Comece reservando 5% de toda entrada líquida assim que ela cai na conta.',
            'Mantenha a reserva em aplicação de liquidez diária separada da conta corrente.',
            'Use a reserva apenas para emergências reais ou oportunidades planejadas de alto retorno.'
          ],
          actionTip: 'Defina sua meta de reserva para os próximos 6 meses e acompanhe o avanço no seu relatório.'
        },
        {
          title: 'Lendo seus resultados e tomando decisões com gráficos',
          duration: '12 min',
          summary: 'Transforme os registros do dia a dia em decisões práticas sobre promoções, compras e metas mensais.',
          keyPoints: [
            'Compare a margem líquida mês a mês, não apenas o faturamento bruto.',
            'Identifique os produtos ou serviços com maior retorno e destaque-os na vitrine.',
            'Gere um relatório mensal para revisar tendências com calma.'
          ],
          actionTip: 'Acesse a aba Relatórios do Conecta Lab e gere o primeiro relatório do seu período atual.'
        }
      ]
    },
    {
      id: 'emp-instagram',
      audience: 'company',
      requiredTier: 0,
      planLabel: 'Gratuito',
      name: 'Instagram e divulgação para negócios locais',
      category: 'Marketing',
      level: 'Essencial',
      duration: '1h 25min',
      instructor: 'Lucas Pedrosa · Especialista em Marketing Local',
      image: 'assets/marketing.jpg',
      summary: 'Atraia clientes do seu bairro com um perfil comercial organizado, fotos autênticas e ofertas claras.',
      lessons: [
        {
          title: 'Perfil comercial que gera confiança imediata',
          duration: '12 min',
          summary: 'Ajuste bio, localização em Paulista, horários e link direto para facilitar o primeiro contato.',
          keyPoints: [
            'Informe na primeira linha o que você faz e em qual bairro atende.',
            'Use foto de perfil nítida com boa iluminação ou logotipo legível.',
            'Deixe um caminho simples para orçamento ou pedido via mensagem.'
          ],
          actionTip: 'Revise hoje a bio do seu negócio e certifique-se de que cidade, bairro e serviço principal estão visíveis.'
        },
        {
          title: 'Fotografia natural com o celular no próprio estabelecimento',
          duration: '15 min',
          summary: 'Aproveite luz de janela, enquadramentos limpos e bastidores reais para valorizar seus produtos.',
          keyPoints: [
            'Prefira luz natural lateral próxima a janelas e evite flash direto.',
            'Limpe o fundo da foto para o produto ou serviço ser o protagonista.',
            'Mostre mãos trabalhando, preparo artesanal e detalhes que geram conexão humana.'
          ],
          actionTip: 'Faça 3 fotos novas do seu produto principal em luz natural e atualize sua galeria.'
        },
        {
          title: 'Calendário simples de 3 publicações por semana',
          duration: '14 min',
          summary: 'Mantenha consistência sem perder horas: alterne produto, bastidores e prova social de clientes.',
          keyPoints: [
            'Segunda ou terça: apresente um serviço ou produto em destaque com preço ou benefício.',
            'Quinta: mostre bastidores, rotina ou dica rápida que demonstra domínio.',
            'Sábado: compartilhe depoimento de cliente ou novidade do fim de semana.'
          ],
          actionTip: 'Anote os temas das próximas 3 postagens em 10 minutos para não improvisar na hora.'
        },
        {
          title: 'Stories que viram conversa e pedido',
          duration: '14 min',
          summary: 'Use enquetes, bastidores curtos e chamadas claras para iniciar atendimentos no privado.',
          keyPoints: [
            'Sequência ideal: contexto do dia → bastidor do produto → convite direto para conversar.',
            'Responda menções e perguntas rapidamente enquanto o interesse está quente.',
            'Salve horários, cardápio/serviços e avaliações nos Destaques.'
          ],
          actionTip: 'Crie um destaque chamado "Como pedir" com 3 telas simples e diretas.'
        },
        {
          title: 'Parcerias entre negócios do mesmo bairro',
          duration: '15 min',
          summary: 'Multiplique alcance unindo forças com estabelecimentos complementares da rede Conecta Lab.',
          keyPoints: [
            'Combine combos ou indicações mútuas com negócios que atendem o mesmo público.',
            'Exemplo: padaria + floricultura para cestas especiais em datas comemorativas.',
            'Use a Rede Empresarial do Conecta Lab para propor parcerias locais.'
          ],
          actionTip: 'Identifique 2 empresas parceiras na Rede Empresarial e envie uma proposta de colaboração.'
        },
        {
          title: 'Medindo o retorno das suas ações de divulgação',
          duration: '15 min',
          summary: 'Saiba quais canais realmente trazem clientes pagantes para investir seu tempo no que funciona.',
          keyPoints: [
            'Pergunte sempre aos novos clientes como conheceram sua empresa.',
            'Acompanhe a origem dos atendimentos no gráfico de canais do Relatório.',
            'Dobre o foco nos formatos que geram mensagens e vendas reais.'
          ],
          actionTip: 'Registre a origem dos próximos 10 atendimentos no seu painel de desempenho.'
        }
      ]
    },
    {
      id: 'emp-atendimento',
      audience: 'company',
      requiredTier: 0,
      planLabel: 'Gratuito',
      name: 'Atendimento que fideliza e gera indicações',
      category: 'Vendas',
      level: 'Essencial',
      duration: '55 min',
      instructor: 'Camila Nascimento · Empreendedora Local',
      image: 'assets/breads.jpg',
      summary: 'Transforme cada conversa presencial ou digital em relacionamento duradouro e vendas recorrentes.',
      lessons: [
        {
          title: 'Acolhimento nos primeiros 30 segundos',
          duration: '10 min',
          summary: 'Como receber o cliente com clareza, simpatia e agilidade tanto no balcão quanto no chat.',
          keyPoints: [
            'Chame o cliente pelo nome sempre que possível.',
            'Responda mensagens com objetividade já trazendo opções úteis.',
            'A primeira impressão define a percepção de valor do seu trabalho.'
          ],
          actionTip: 'Crie 3 mensagens-modelo cordiais para agilizar respostas frequentes sem parecer robótico.'
        },
        {
          title: 'Escuta ativa para recomendar a melhor solução',
          duration: '12 min',
          summary: 'Faça perguntas curtas que ajudam o cliente a decidir com segurança e aumentam o ticket médio.',
          keyPoints: [
            'Pergunte para qual ocasião ou necessidade o cliente está buscando.',
            'Apresente no máximo 2 ou 3 opções bem explicadas para não confundir.',
            'Sugira complementos genuinamente úteis ao pedido principal.'
          ],
          actionTip: 'Mapeie 2 perguntas-chave que sua equipe deve fazer antes de passar um orçamento.'
        },
        {
          title: 'Lidando com imprevistos e críticas com elegância',
          duration: '11 min',
          summary: 'Um problema bem resolvido fideliza mais do que uma venda comum — veja o passo a passo.',
          keyPoints: [
            'Ouça sem interromper e valide o sentimento do cliente.',
            'Assuma a solução rapidamente com prazo claro e transparente.',
            'Faça contato após resolver para confirmar a satisfação.'
          ],
          actionTip: 'Defina uma política simples de troca ou ajuste rápido que toda a equipe conheça.'
        },
        {
          title: 'Pós-venda simples que traz o cliente de volta',
          duration: '11 min',
          summary: 'Pequenos gestos após a entrega que mantêm sua marca lembrada no bairro.',
          keyPoints: [
            'Envie uma mensagem curta 48h depois perguntando se deu tudo certo.',
            'Convide clientes satisfeitos a deixar uma avaliação na sua vitrine Conecta Lab.',
            'Ofereça um mimo ou cupom de retorno para quem volta pela segunda vez.'
          ],
          actionTip: 'Envie mensagem de agradecimento para 3 clientes recentes hoje mesmo.'
        },
        {
          title: 'Construindo reputação 5 estrelas na comunidade',
          duration: '11 min',
          summary: 'Use avaliações reais e consistência operacional para se tornar referência na sua categoria.',
          keyPoints: [
            'Responda todas as avaliações públicas com cordialidade.',
            'Mantenha horários e informações da sua página sempre atualizados.',
            'Transforme elogios recorrentes em destaque no seu perfil empresarial.'
          ],
          actionTip: 'Confira sua nota média no painel Meu Negócio e responda comentários pendentes.'
        }
      ]
    },
    {
      id: 'emp-precificacao',
      audience: 'company',
      requiredTier: 1,
      planLabel: 'Profissional',
      name: 'Precificação estratégica e margem de lucro',
      category: 'Finanças',
      level: 'Intermediário',
      duration: '1h 15min',
      instructor: 'Dr. Marcos Peixoto · Gestão Empresarial',
      image: 'assets/finance.jpg',
      summary: 'Pare de copiar o preço do concorrente: calcule custos reais, markup saudável e promoções que não dão prejuízo.',
      lessons: [
        {
          title: 'Os erros mais comuns ao formar preços',
          duration: '14 min',
          summary: 'Descubra por que multiplicar o custo por dois pode estar corroendo sua margem silenciosamente.',
          keyPoints: [
            'Esquecer taxas de cartão, perdas de estoque e horas trabalhadas distorce o preço.',
            'Copiar preços de grandes redes ignora sua estrutura e diferenciais locais.',
            'Preço baixo sem margem exige volume impossível de sustentar.'
          ],
          actionTip: 'Escolha seu produto mais vendido e revise se todos os custos indiretos entram na conta.'
        },
        {
          title: 'Custo direto, ficha técnica e valor da sua hora',
          duration: '16 min',
          summary: 'Monte fichas técnicas enxutas para produtos ou serviços e precifique o tempo investido.',
          keyPoints: [
            'Calcule o custo unitário exato de cada insumo e embalagem.',
            'Para serviços, defina o valor/hora considerando custos fixos + remuneração desejada.',
            'Atualize fichas técnicas a cada 3 meses conforme variação de fornecedores.'
          ],
          actionTip: 'Monte a ficha técnica de 3 itens campeões de venda do seu negócio.'
        },
        {
          title: 'Margem de contribuição e ponto de equilíbrio',
          duration: '15 min',
          summary: 'Saiba exatamente quanto sobra de cada venda para pagar a estrutura e gerar lucro real.',
          keyPoints: [
            'Margem de contribuição = Preço de venda - Custos e despesas variáveis.',
            'Ponto de equilíbrio = Custos fixos ÷ Margem de contribuição percentual.',
            'Produtos de alta margem devem ter prioridade na exposição.'
          ],
          actionTip: 'Calcule quantas vendas por semana são necessárias para cobrir todos os custos fixos.'
        },
        {
          title: 'Combos, pacotes e escada de valor',
          duration: '15 min',
          summary: 'Aumente o ticket médio criando kits e planos recorrentes que entregam conveniência ao cliente.',
          keyPoints: [
            'Agrupe um item de alta procura com um complemento de ótima margem.',
            'Ofereça 3 faixas de opção (Essencial, Completo, Premium) para facilitar a escolha.',
            'Kits corporativos para escritórios e comércios vizinhos geram receita previsível.'
          ],
          actionTip: 'Desenhe 1 kit promocional com margem protegida para oferecer esta semana.'
        },
        {
          title: 'Como reajustar preços sem perder clientes',
          duration: '15 min',
          summary: 'Comunique reajustes com transparência, antecedência e foco na qualidade entregue.',
          keyPoints: [
            'Avise clientes recorrentes com 15 a 30 dias de antecedência.',
            'Reforce melhorias de qualidade, agilidade ou atendimento junto ao reajuste.',
            'Faça pequenos ajustes periódicos em vez de aumentos bruscos.'
          ],
          actionTip: 'Revise sua tabela de preços e identifique itens defasados há mais de 6 meses.'
        }
      ]
    },
    {
      id: 'emp-equipe',
      audience: 'company',
      requiredTier: 1,
      planLabel: 'Profissional',
      name: 'Gestão de equipes e liderança prática',
      category: 'Gestão',
      level: 'Intermediário',
      duration: '1h 20min',
      instructor: 'Fernanda Lins · Mentora de Operações',
      image: 'assets/team.jpg',
      summary: 'Contrate melhor na sua região, crie rotinas claras e acompanhe metas com uma equipe engajada.',
      lessons: [
        {
          title: 'Como descrever e divulgar vagas que atraem o perfil certo',
          duration: '15 min',
          summary: 'Escreva anúncios claros de responsabilidades, horários e cultura para economizar tempo na seleção.',
          keyPoints: [
            'Detalhe a rotina real da função e o que é obrigatório vs. desejável.',
            'Informe bairro, turno e benefícios de forma transparente.',
            'Use a área Minhas Vagas do Conecta Lab para organizar candidatos.'
          ],
          actionTip: 'Estruture um roteiro de 5 perguntas práticas para sua próxima entrevista.'
        },
        {
          title: 'Primeira semana: integrando novos colaboradores',
          duration: '16 min',
          summary: 'Um checklist simples nos 7 primeiros dias evita retrabalho e acelera a autonomia.',
          keyPoints: [
            'Apresente padrões de atendimento, abertura/fechamento e ferramentas.',
            'Faça acompanhamento breve ao final de cada dia na primeira semana.',
            'Deixe claro a quem recorrer quando surgir uma dúvida.'
          ],
          actionTip: 'Crie um checklist de 1 página com as tarefas essenciais de abertura e fechamento.'
        },
        {
          title: 'Delegação clara e acompanhamento por indicadores',
          duration: '17 min',
          summary: 'Saia do operacional excessivo definindo responsáveis, prazos e resultados esperados.',
          keyPoints: [
            'Delegue o resultado esperado, não apenas microtarefas soltas.',
            'Combine metas semanais visíveis e atingíveis no Relatório de Desempenho.',
            'Revise os números juntos em reuniões rápidas de 15 minutos.'
          ],
          actionTip: 'Escolha 2 metas simples para acompanhar com sua equipe neste mês.'
        },
        {
          title: 'Feedback construtivo que fortalece a confiança',
          duration: '16 min',
          summary: 'Reconheça acertos em público e ajuste desvios em particular com foco em fatos e soluções.',
          keyPoints: [
            'Descreva o comportamento observado e o impacto no cliente, nunca rótulos pessoais.',
            'Construa o combinado de melhoria em conjunto com o colaborador.',
            'Celebre metas batidas e elogios recebidos de clientes.'
          ],
          actionTip: 'Faça um reconhecimento genuíno a alguém da equipe ainda esta semana.'
        },
        {
          title: 'Rotina de melhoria contínua para pequenos negócios',
          duration: '16 min',
          summary: 'Estabeleça rituais mensais leves para evoluir processos, vendas e clima interno.',
          keyPoints: [
            'Reserve 30 minutos no início do mês para revisar o relatório do mês anterior.',
            'Pergunte à equipe: o que travou o atendimento este mês e como simplificar?',
            'Documente aprendizados para manter qualidade mesmo quando você não estiver presente.'
          ],
          actionTip: 'Agende a primeira reunião mensal de revisão de resultados da sua empresa.'
        }
      ]
    },
    {
      id: 'emp-mei',
      audience: 'company',
      requiredTier: 2,
      planLabel: 'Empresarial',
      name: 'Formalização MEI, notas fiscais e rotina jurídica',
      category: 'Gestão',
      level: 'Avançado',
      duration: '1h 30min',
      instructor: 'Dr. Rodrigo Amaral · Contabilidade para PMEs',
      image: 'assets/workspace.jpg',
      summary: 'Mantenha sua empresa regularizada, emita notas sem dor de cabeça e prepare o negócio para vender a outras empresas.',
      lessons: [
        {
          title: 'MEI, ME ou EPP: entendendo o momento certo de evoluir',
          duration: '18 min',
          summary: 'Conheça limites de faturamento, contratação e vantagens tributárias de cada porte.',
          keyPoints: [
            'Acompanhe o faturamento acumulado em 12 meses para não estourar o teto de surpresa.',
            'O Simples Nacional oferece transição organizada conforme o crescimento.',
            'Vender para empresas maiores costuma exigir CNPJ regular e emissão de NF.'
          ],
          actionTip: 'Consulte o gráfico anual do seu Relatório para projetar seu faturamento acumulado no ano.'
        },
        {
          title: 'Obrigações mensais e anuais sem atrasos',
          duration: '18 min',
          summary: 'Organize calendário de DAS, Declaração Anual e guarda digital de comprovantes.',
          keyPoints: [
            'Deixe o pagamento do DAS em lembrete recorrente antes do dia 20.',
            'Organize notas de compra de insumos em pastas mensais digitais.',
            'Mantenha o Relatório Mensal de Receitas Brutas sempre atualizado.'
          ],
          actionTip: 'Exporte seu relatório mensal em CSV para manter o histórico fiscal organizado.'
        },
        {
          title: 'Emissão de NFS-e e NF-e na prática',
          duration: '18 min',
          summary: 'Entenda códigos de serviço, padrão nacional de NFS-e e cuidados para evitar erros fiscais.',
          keyPoints: [
            'Verifique se o CNAE cadastrado corresponde exatamente aos serviços prestados.',
            'Confira dados do tomador antes de confirmar a emissão.',
            'Guarde o XML e o PDF de cada nota emitida.'
          ],
          actionTip: 'Revise seus CNAEs e salve um modelo preenchido dos dados mais frequentes.'
        },
        {
          title: 'Contratos simples e proteção em vendas B2B',
          duration: '18 min',
          summary: 'Combine escopo, prazos, sinal de pagamento e cancelamento por escrito com segurança.',
          keyPoints: [
            'Orçamento aprovado por escrito evita mal-entendidos sobre entregas.',
            'Defina sinal de 30% a 50% em pedidos personalizados ou sob encomenda.',
            'Especifique prazo de validade da proposta e condições de entrega.'
          ],
          actionTip: 'Crie um modelo padrão de proposta comercial de 1 página para pedidos maiores.'
        },
        {
          title: 'Preparando sua empresa para crédito e parcerias',
          duration: '18 min',
          summary: 'Organização financeira e certidões negativas abrem portas para taxas menores e contratos corporativos.',
          keyPoints: [
            'Relatórios consistentes aumentam sua credibilidade perante bancos e parceiros.',
            'Mantenha certidões municipais, estaduais e federais em dia.',
            'Compare Custo Efetivo Total antes de assumir qualquer financiamento.'
          ],
          actionTip: 'Gere o relatório executivo do semestre para ter um retrato profissional da sua empresa.'
        }
      ]
    },

    /* ================= CURSOS EXCLUSIVOS PARA CLIENTES ================= */
    {
      id: 'cli-financas',
      audience: 'client',
      requiredTier: 0,
      planLabel: 'Gratuito',
      name: 'Finanças pessoais e controle do orçamento',
      category: 'Finanças Pessoais',
      level: 'Iniciante',
      duration: '55 min',
      instructor: 'Helena Vasconcelos · Educadora Financeira',
      image: 'assets/finance.jpg',
      summary: 'Organize seu dinheiro sem aperto, saia do improviso e construa sua reserva de tranquilidade passo a passo.',
      lessons: [
        {
          title: 'Raio-X simples da sua renda e gastos do mês',
          duration: '10 min',
          summary: 'Descubra para onde o dinheiro realmente vai sem precisar anotar cada centavo o tempo todo.',
          keyPoints: [
            'Agrupe seus gastos em 4 blocos: moradia/contas, alimentação, transporte e lazer/extras.',
            'Revise a fatura e o extrato dos últimos 30 dias para identificar gastos invisíveis.',
            'Clareza traz alívio: ver os números reais é o primeiro passo para o controle.'
          ],
          actionTip: 'Separe 15 minutos hoje para listar suas contas fixas mensais em ordem de vencimento.'
        },
        {
          title: 'Regra prática 50 · 30 · 20 adaptada à realidade',
          duration: '12 min',
          summary: 'Adapte percentuais flexíveis para equilibrar necessidades essenciais, qualidade de vida e metas.',
          keyPoints: [
            'Essenciais (50% a 65%): contas da casa, mercado, saúde e transporte.',
            'Desejos e lazer (15% a 25%): passeios, compras e pequenos prazeres sem culpa.',
            'Metas e reserva (10% a 20%): quitar dívidas caras ou formar reserva.'
          ],
          actionTip: 'Defina um limite semanal para gastos variáveis (lanches, apps, entregas).'
        },
        {
          title: 'Uso consciente do cartão de crédito e Pix parcelado',
          duration: '11 min',
          summary: 'Evite a bola de neve das parcelas acumuladas e use o cartão como aliado organizado.',
          keyPoints: [
            'Some todas as parcelas já comprometidas para os próximos 3 meses antes de parcelar algo novo.',
            'Nunca pague apenas o mínimo da fatura — os juros rotativos multiplicam dívidas.',
            'Prefira pagar à vista com desconto sempre que possível no comércio local.'
          ],
          actionTip: 'Confira quanto da fatura do próximo mês já está comprometido com parcelas antigas.'
        },
        {
          title: 'Começando sua reserva de emergência mesmo com pouco',
          duration: '11 min',
          summary: 'Constância vence valor alto: veja como criar o hábito de guardar logo que recebe.',
          keyPoints: [
            'Guarde primeiro (mesmo que R$ 30 ou R$ 50) no dia em que o dinheiro entra.',
            'Use uma caixinha ou conta separada com rendimento diário e resgate imediato.',
            'Sua primeira meta: acumular 1 mês das suas despesas essenciais.'
          ],
          actionTip: 'Programe uma transferência automática simbólica no próximo dia de pagamento.'
        },
        {
          title: 'Economizando no dia a dia e apoiando o comércio local',
          duration: '11 min',
          summary: 'Compare preços, planeje compras e aproveite benefícios de negócios perto de você.',
          keyPoints: [
            'Fazer lista antes de ir às compras reduz gastos por impulso em até 30%.',
            'Negócios locais economizam frete e oferecem atendimento próximo e flexível.',
            'Combine metas pessoais com pequenas recompensas ao cumprir o plano mensal.'
          ],
          actionTip: 'Escolha uma meta financeira para os próximos 90 dias e acompanhe seu progresso.'
        }
      ]
    },
    {
      id: 'cli-curriculo',
      audience: 'client',
      requiredTier: 0,
      planLabel: 'Gratuito',
      name: 'Currículo, entrevista e vagas na sua região',
      category: 'Carreira',
      level: 'Iniciante',
      duration: '1h 05min',
      instructor: 'Mariana Costa · Especialista em Carreira',
      image: 'assets/workspace.jpg',
      summary: 'Monte um currículo objetivo que chama atenção de empresas locais e prepare respostas seguras para entrevistas.',
      lessons: [
        {
          title: 'Estrutura moderna de currículo em 1 página',
          duration: '12 min',
          summary: 'O que colocar e o que retirar para que recrutadores entendam seu potencial em 20 segundos.',
          keyPoints: [
            'Cabeçalho limpo: nome, bairro/cidade, telefone/WhatsApp e e-mail profissional.',
            'Objetivo claro alinhado à vaga desejada (evite frases genéricas demais).',
            'Destaque cursos concluídos, projetos práticos e resultados reais.'
          ],
          actionTip: 'Revise seu currículo hoje eliminando dados desnecessários como CPF ou endereço completo.'
        },
        {
          title: 'Como valorizar experiências mesmo sem registro anterior',
          duration: '13 min',
          summary: 'Trabalhos informais, freelas, apoio no negócio da família e cursos contam — saiba apresentar.',
          keyPoints: [
            'Use verbos de ação: "atendi clientes", "organizei estoque", "criei artes".',
            'Cite resultados concretos, pontualidade, domínio de ferramentas e aprendizado rápido.',
            'Inclua os certificados conquistados aqui no Conecta Lab.'
          ],
          actionTip: 'Liste 3 conquistas ou responsabilidades que você já assumiu e transforme em tópicos.'
        },
        {
          title: 'Abordagem certa ao se candidatar em empresas do bairro',
          duration: '13 min',
          summary: 'Como escrever uma mensagem curta e educada que faz sua candidatura se destacar.',
          keyPoints: [
            'Personalize a mensagem citando o nome da empresa e por que gostou da vaga.',
            'Mostre disponibilidade de horário e proximidade em Paulista.',
            'Candidate-se diretamente pela aba Vagas Locais com uma apresentação objetiva.'
          ],
          actionTip: 'Escreva um texto curto de apresentação (4 linhas) pronto para adaptar em cada vaga.'
        },
        {
          title: 'Respondendo as 6 perguntas clássicas de entrevista',
          duration: '14 min',
          summary: 'Treine respostas autênticas sobre "Fale sobre você", pontos fortes, desafios e expectativas.',
          keyPoints: [
            'Fórmula Presente → Passado → Futuro para se apresentar em 90 segundos.',
            'Traga exemplos reais em vez de apenas adjetivos soltos.',
            'Prepare 2 perguntas inteligentes para fazer ao entrevistador no final.'
          ],
          actionTip: 'Pratique sua apresentação em voz alta por 2 minutos antes da próxima entrevista.'
        },
        {
          title: 'Acompanhamento após a entrevista e plano semanal',
          duration: '13 min',
          summary: 'Organize suas candidaturas e mantenha postura profissional até receber o retorno.',
          keyPoints: [
            'Envie uma breve mensagem de agradecimento no mesmo dia.',
            'Acompanhe o status de cada vaga na área Minhas Candidaturas.',
            'Continue estudando entre seleções para fortalecer seu perfil.'
          ],
          actionTip: 'Explore a aba Vagas Locais e envie sua candidatura para uma oportunidade alinhada ao seu perfil.'
        }
      ]
    },
    {
      id: 'cli-digital',
      audience: 'client',
      requiredTier: 0,
      planLabel: 'Gratuito',
      name: 'Ferramentas digitais para o dia a dia e trabalho',
      category: 'Tecnologia',
      level: 'Iniciante',
      duration: '1h 00min',
      instructor: 'Rafael Moura · Designer e Instrutor Digital',
      image: 'assets/marketing.jpg',
      summary: 'Domine documentos na nuvem, planilhas básicas, design rápido e segurança digital para estudar ou trabalhar melhor.',
      lessons: [
        {
          title: 'Organizando arquivos e documentos na nuvem',
          duration: '12 min',
          summary: 'Nunca mais perca currículos, comprovantes ou trabalhos usando pastas sincronizadas no celular e PC.',
          keyPoints: [
            'Crie pastas padrão: Documentos, Currículo, Cursos e Projetos.',
            'Nomeie arquivos de forma clara (ex.: Curriculo_SeuNome_2026.pdf).',
            'Aprenda a compartilhar links com permissão apenas de visualização.'
          ],
          actionTip: 'Crie hoje uma pasta "Carreira e Cursos" na nuvem e salve seus documentos principais.'
        },
        {
          title: 'E-mail profissional e comunicação escrita clara',
          duration: '12 min',
          summary: 'Escreva mensagens objetivas, com assunto claro e tom adequado para trabalho e serviços.',
          keyPoints: [
            'Use assunto direto: "Candidatura - Vaga de Atendente - Seu Nome".',
            'Divida textos longos em parágrafos curtos de 2 a 3 linhas.',
            'Revise anexos e ortografia antes de enviar.'
          ],
          actionTip: 'Configure uma assinatura simples no seu e-mail com nome e telefone.'
        },
        {
          title: 'Planilhas práticas para organizar tarefas e gastos',
          duration: '12 min',
          summary: 'Somas automáticas, filtros simples e organização visual em menos de 15 minutos.',
          keyPoints: [
            'Use fórmulas básicas como SOMA e MÉDIA para economizar tempo.',
            'Mantenha uma coluna para data, descrição, categoria e valor.',
            'Formatação limpa facilita leitura em qualquer entrevista ou projeto.'
          ],
          actionTip: 'Crie uma mini planilha de acompanhamento semanal com 4 colunas.'
        },
        {
          title: 'Criando apresentações e artes limpas sem ser designer',
          duration: '12 min',
          summary: 'Princípios simples de contraste, alinhamento e poucas cores para documentos bonitos.',
          keyPoints: [
            'Use no máximo 2 cores principais e 1 fonte legível.',
            'Deixe espaço em branco ao redor dos textos para facilitar a leitura.',
            'Prefira fotos nítidas e ícones simples em vez de poluição visual.'
          ],
          actionTip: 'Atualize a capa de um documento ou portfólio usando um layout limpo.'
        },
        {
          title: 'Segurança digital, senhas e proteção contra golpes',
          duration: '12 min',
          summary: 'Proteja suas contas bancárias, redes sociais e dados pessoais com hábitos simples.',
          keyPoints: [
            'Ative verificação em duas etapas no WhatsApp e e-mail principal.',
            'Desconfie de links urgentes pedindo códigos recebidos por SMS.',
            'Use senhas diferentes para e-mail, bancos e redes sociais.'
          ],
          actionTip: 'Ative agora a confirmação em duas etapas no seu mensageiro e e-mail.'
        }
      ]
    },
    {
      id: 'cli-renda',
      audience: 'client',
      requiredTier: 1,
      planLabel: 'Conecta+',
      name: 'Da ideia à renda extra: comece prestando serviços',
      category: 'Empreendedorismo',
      level: 'Intermediário',
      duration: '1h 15min',
      instructor: 'Lúcia Andrade · Mentora de Autônomos',
      image: 'assets/tailor.jpg',
      summary: 'Transforme uma habilidade que você já possui em fonte de renda no seu bairro com investimento mínimo.',
      lessons: [
        {
          title: 'Identificando habilidades com demanda perto de você',
          duration: '15 min',
          summary: 'Cruze o que você faz bem com problemas reais que vizinhos e comércios pagam para resolver.',
          keyPoints: [
            'Serviços de alta procura local: reparos, culinária, beleza, aulas, design, organização.',
            'Comece resolvendo um problema específico em vez de oferecer tudo.',
            'Converse com 5 pessoas próximas para validar interesse real.'
          ],
          actionTip: 'Escreva 3 serviços que você conseguiria entregar já na próxima semana.'
        },
        {
          title: 'Definindo seu primeiro pacote e preço justo',
          duration: '15 min',
          summary: 'Estruture um serviço claro com escopo, prazo e preço que valorize seu tempo.',
          keyPoints: [
            'Crie um pacote de entrada fácil de dizer sim.',
            'Inclua deslocamento, materiais e tempo de preparo na conta.',
            'Explique exatamente o que está incluso para evitar retrabalho.'
          ],
          actionTip: 'Monte um mini cartão de serviços com 2 opções e valores.'
        },
        {
          title: 'Conquistando os 5 primeiros clientes no bairro',
          duration: '15 min',
          summary: 'Use sua rede próxima, grupos locais e amostras do seu trabalho para gerar confiança.',
          keyPoints: [
            'Apresente fotos reais de trabalhos feitos (mesmo testes ou projetos pessoais).',
            'Peça indicação educadamente após entregar um excelente serviço.',
            'Mantenha pontualidade rigorosa: ela é seu maior diferencial inicial.'
          ],
          actionTip: 'Envie uma apresentação elegante do seu serviço para 10 contatos próximos.'
        },
        {
          title: 'Organizando agenda e entregas sem estresse',
          duration: '15 min',
          summary: 'Concilie renda extra com trabalho ou estudos usando blocos de horário realistas.',
          keyPoints: [
            'Defina dias e horários fixos dedicados aos atendimentos.',
            'Sempre adicione 20% de margem de tempo para imprevistos.',
            'Registre seus ganhos extras separadamente no seu orçamento.'
          ],
          actionTip: 'Bloqueie na agenda 2 horários fixos na semana para produzir ou atender.'
        },
        {
          title: 'Quando dar o próximo passo e abrir sua conta Empresa',
          duration: '15 min',
          summary: 'Sinais claros de que sua renda extra amadureceu para se tornar um negócio estruturado.',
          keyPoints: [
            'Recorrência mensal de clientes e agenda consistente.',
            'Necessidade de emitir nota fiscal ou formalizar como MEI.',
            'No Conecta Lab, você pode evoluir sua jornada criando sua vitrine empresarial.'
          ],
          actionTip: 'Defina sua meta de faturamento mensal para formalizar seu trabalho.'
        }
      ]
    },
    {
      id: 'cli-comunicacao',
      audience: 'client',
      requiredTier: 1,
      planLabel: 'Conecta+',
      name: 'Comunicação profissional e atendimento ao cliente',
      category: 'Carreira',
      level: 'Intermediário',
      duration: '1h 05min',
      instructor: 'Camila Nascimento · Líder de Atendimento',
      image: 'assets/team.jpg',
      summary: 'Desenvolva postura, empatia e clareza para se destacar em vagas de comércio, serviços e atendimento digital.',
      lessons: [
        {
          title: 'Comunicação clara: voz, postura e presença',
          duration: '13 min',
          summary: 'Como transmitir segurança e cordialidade em atendimentos presenciais e ligações.',
          keyPoints: [
            'Contato visual, sorriso natural e escuta sem pressa criam conexão imediata.',
            'Fale em ritmo calmo e confirme sempre o que o cliente solicitou.',
            'Evite gírias excessivas sem perder naturalidade e calor humano.'
          ],
          actionTip: 'Observe como você inicia conversas e adote uma saudação padronizada e simpática.'
        },
        {
          title: 'Etiqueta profissional no WhatsApp e redes',
          duration: '13 min',
          summary: 'Boas práticas para atender clientes por texto e áudio com agilidade e respeito.',
          keyPoints: [
            'Prefira mensagens de texto curtas e claras; use áudio apenas se necessário.',
            'Organize informações em tópicos para o cliente ler rapidamente.',
            'Encerre confirmando o próximo passo combinado.'
          ],
          actionTip: 'Pratique resumir respostas longas em até 3 frases diretas.'
        },
        {
          title: 'Inteligência emocional com clientes exigentes',
          duration: '13 min',
          summary: 'Mantenha a calma sob pressão e conduza situações tensas para soluções respeitosas.',
          keyPoints: [
            'Não leve a insatisfação para o lado pessoal — o foco é resolver a situação.',
            'Use frases de parceria: "Vamos resolver isso juntos agora".',
            'Respire fundo antes de responder e mantenha tom sereno.'
          ],
          actionTip: 'Anote 3 frases empáticas para usar quando precisar acalmar um atendimento.'
        },
        {
          title: 'Trabalho em equipe e colaboração no ambiente profissional',
          duration: '13 min',
          summary: 'Como se comunicar bem com colegas e gestores para construir boa reputação.',
          keyPoints: [
            'Avise cedo caso um prazo ou tarefa esteja em risco.',
            'Compartilhe informações úteis com quem entra no próximo turno.',
            'Esteja aberto a feedback e demonstre evolução prática.'
          ],
          actionTip: 'Reflita sobre 1 atitude colaborativa que você pode reforçar no dia a dia.'
        },
        {
          title: 'Transformando excelência no atendimento em crescimento',
          duration: '13 min',
          summary: 'Profissionais que cuidam bem das pessoas crescem mais rápido e recebem mais recomendações.',
          keyPoints: [
            'Registre metas batidas e feedbacks positivos para sua evolução profissional.',
            'Busque entender o negócio como um todo além da sua tarefa imediata.',
            'Use seu certificado deste curso para fortalecer suas candidaturas.'
          ],
          actionTip: 'Conclua todas as aulas e emita seu certificado digital Conecta+.'
        }
      ]
    },
    {
      id: 'cli-gestao-tempo',
      audience: 'client',
      requiredTier: 2,
      planLabel: 'Carreira Pro',
      name: 'Produtividade, foco e organização pessoal',
      category: 'Desenvolvimento',
      level: 'Avançado',
      duration: '1h 10min',
      instructor: 'Rafael Moura · Especialista em Produtividade',
      image: 'assets/workspace.jpg',
      summary: 'Aprenda métodos práticos para organizar estudos, trabalho e projetos pessoais sem sobrecarga.',
      lessons: [
        {
          title: 'Priorizando o que realmente move seus objetivos',
          duration: '14 min',
          summary: 'Separe o urgente do importante e escolha até 3 prioridades reais por dia.',
          keyPoints: [
            'Listas com 20 tarefas geram paralisia; foque nas 3 entregas essenciais do dia.',
            'Defina suas prioridades na noite anterior para começar o dia com direção.',
            'Aprenda a dizer "agora não" para distrações de baixo valor.'
          ],
          actionTip: 'Escreva agora as 3 tarefas mais importantes de amanhã.'
        },
        {
          title: 'Blocos de foco e eliminação de distrações',
          duration: '14 min',
          summary: 'Use ciclos de 25 a 45 minutos de atenção plena para aprender e produzir o dobro.',
          keyPoints: [
            'Silencie notificações durante blocos de estudo ou trabalho focado.',
            'Faça pausas curtas de 5 minutos longe da tela para recuperar energia.',
            'Agrupe tarefas parecidas (responder mensagens, pagar contas) em um único bloco.'
          ],
          actionTip: 'Faça 1 bloco de 30 minutos sem notificações para concluir sua próxima aula.'
        },
        {
          title: 'Planejamento semanal realista em 15 minutos',
          duration: '14 min',
          summary: 'Construa uma semana equilibrada que caiba na sua rotina real de trabalho e família.',
          keyPoints: [
            'Comece marcando compromissos fixos e tempo de descanso.',
            'Encaixe seus blocos de estudo nos horários de maior energia.',
            'Deixe espaço livre para imprevistos sem desmontar todo o plano.'
          ],
          actionTip: 'Defina sua meta semanal de horas de estudo no painel Meu Progresso.'
        },
        {
          title: 'Criando hábitos consistentes de aprendizado contínuo',
          duration: '14 min',
          summary: 'Como manter constância mesmo em semanas corridas sem depender apenas de motivação.',
          keyPoints: [
            'Associe o estudo a um hábito existente (ex.: 20 minutos após o café).',
            'Prefira 15 minutos todo dia a 3 horas uma vez por mês.',
            'Acompanhe seu gráfico semanal para visualizar sua evolução real.'
          ],
          actionTip: 'Escolha um horário fixo de 20 minutos e registre sua primeira sessão.'
        },
        {
          title: 'Revisão mensal e celebração de conquistas',
          duration: '14 min',
          summary: 'Avalie o que funcionou, ajuste a rota e documente seu crescimento profissional.',
          keyPoints: [
            'Revise cursos concluídos, candidaturas e aprendizados do mês.',
            'Exporte seu resumo de progresso para acompanhar sua jornada ao longo do ano.',
            'Celebre avanços consistentes — progresso supera perfeição.'
          ],
          actionTip: 'Abra Meu Progresso e gere seu relatório pessoal de desempenho.'
        }
      ]
    }
  ];

  const BUSINESSES = [
    {
      id: 'padaria',
      name: 'Padaria Aurora',
      category: 'Padaria e café',
      neighborhood: 'Vila Mariana',
      distance: '350 m',
      rating: 4.8,
      reviewsCount: 124,
      open: true,
      verified: true,
      featured: true,
      image: 'assets/bakery.jpg',
      postImage: 'assets/breads.jpg',
      description: 'Pães de fermentação natural, café coado na hora e kits para encontros no bairro.',
      about: 'Um espaço acolhedor na Vila Mariana para começar bem o dia. Trabalhamos com pães artesanais assados em pequenas fornadas, café especial de Pernambuco e kits completos para reuniões, equipes e celebrações locais.',
      address: 'Rua das Palmeiras, 214 · Vila Mariana, Paulista',
      hours: 'Segunda a sábado · 6h30 às 20h',
      phone: '(81) 99241-3310',
      owner: 'camila',
      ownerEmail: 'camila@aurora.com.br',
      coupon: '10% OFF em kits de café da manhã com plano Conecta+',
      tags: ['Pães artesanais', 'Café especial', 'Kits para empresas', 'Entrega local'],
      services: [
        { name: 'Cesta Café da Manhã Completa', price: 'R$ 89,00' },
        { name: 'Kit Reunião para Equipes (10 pessoas)', price: 'R$ 165,00' },
        { name: 'Pão de Fermentação Natural (600g)', price: 'R$ 24,00' }
      ],
      reviewsList: [
        { author: 'Rafael Moura', rating: 5, date: 'Há 3 dias', text: 'Melhor pão de queijo e café coado do bairro! Encomendei um kit para reunião e chegou quentinho.' },
        { author: 'Juliana Freitas', rating: 5, date: 'Há 1 semana', text: 'Atendimento super acolhedor da equipe da Camila. Recomendo demais.' }
      ]
    },
    {
      id: 'atelie',
      name: 'Ateliê Linha & Afeto',
      category: 'Costura e ajustes',
      neighborhood: 'Centro',
      distance: '600 m',
      rating: 4.9,
      reviewsCount: 68,
      open: true,
      verified: true,
      featured: true,
      image: 'assets/tailor.jpg',
      postImage: 'assets/tailor.jpg',
      description: 'Costura sob medida, ajustes finos e uniformes personalizados para comércios locais.',
      about: 'Com mais de 15 anos de experiência no Centro de Paulista, produzimos aventais, ecobags e uniformes personalizados para cafés, salões e empresas, além de ajustes cuidadosos para o público geral.',
      address: 'Av. Marechal Floriano, 88 · Centro, Paulista',
      hours: 'Segunda a sexta · 9h às 18h · Sáb 9h às 13h',
      phone: '(81) 98712-4490',
      owner: 'lucia',
      ownerEmail: 'lucia@linhaeafeto.com.br',
      coupon: 'Bainha simples grátis no 2º ajuste com Conecta+',
      tags: ['Ajustes rápidos', 'Uniformes B2B', 'Aventais bordados', 'Sob medida'],
      services: [
        { name: 'Ajustes e reformas de roupas', price: 'A partir de R$ 22,00' },
        { name: 'Kit 5 Aventais Personalizados (B2B)', price: 'R$ 290,00' },
        { name: 'Confecção de peças sob medida', price: 'Sob orçamento' }
      ],
      reviewsList: [
        { author: 'Camila Nascimento', rating: 5, date: 'Há 5 dias', text: 'Os aventais da Padaria Aurora foram feitos aqui. Acabamento impecável e entrega no prazo!' }
      ]
    },
    {
      id: 'flora',
      name: 'Flora da Vila',
      category: 'Flores e presentes',
      neighborhood: 'Janga',
      distance: '800 m',
      rating: 4.9,
      reviewsCount: 54,
      open: true,
      verified: true,
      featured: true,
      image: 'assets/flowers.jpg',
      postImage: 'assets/flowers.jpg',
      description: 'Arranjos florais autorais, plantas ornamentais e presentes com entrega em Paulista.',
      about: 'Selecionamos flores frescas e folhagens tropicais todos os dias. Montamos buquês sob encomenda, assinatura floral para recepções de empresas e kits de presente personalizados.',
      address: 'Av. Cláudio José Gueiros Leite, 1140 · Janga, Paulista',
      hours: 'Terça a sábado · 9h às 18h30',
      phone: '(81) 99605-8821',
      owner: 'marina',
      ownerEmail: 'marina@floradavila.com.br',
      coupon: 'Cartão caligrafado cortesia em qualquer buquê',
      tags: ['Buquês autorais', 'Plantas para casa', 'Assinatura floral', 'Presentes'],
      services: [
        { name: 'Buquê Sazonal do Dia', price: 'R$ 75,00' },
        { name: 'Vaso Terracota + Planta Tropical', price: 'R$ 62,00' },
        { name: 'Assinatura Floral Semanal (Empresas)', price: 'R$ 190,00/mês' }
      ],
      reviewsList: [
        { author: 'Thiago Alves', rating: 5, date: 'Há 2 dias', text: 'Flores lindíssimas e duraram mais de 10 dias! Entrega super rápida no Janga.' }
      ]
    },
    {
      id: 'studio-estilo',
      name: 'Studio Raiz & Estilo',
      category: 'Beleza e bem-estar',
      neighborhood: 'Pau Amarelo',
      distance: '1,2 km',
      rating: 4.7,
      reviewsCount: 41,
      open: true,
      verified: false,
      featured: false,
      image: 'assets/studio.jpg',
      postImage: 'assets/studio.jpg',
      description: 'Barbearia moderna, cuidados capilares e atendimento com hora marcada em ambiente acolhedor.',
      about: 'Espaço pensado para cuidado pessoal sem pressa em Pau Amarelo. Oferecemos cortes masculinos e femininos, barboterapia, hidratação e produtos naturais.',
      address: 'Rua do Farol, 312 · Pau Amarelo, Paulista',
      hours: 'Terça a sábado · 9h às 20h',
      phone: '(81) 98422-1904',
      owner: 'diego',
      ownerEmail: 'diego@raizestilo.com.br',
      coupon: '15% OFF no primeiro atendimento agendado',
      tags: ['Corte e barba', 'Hora marcada', 'Ambiente climatizado'],
      services: [
        { name: 'Corte de Cabelo Personalizado', price: 'R$ 45,00' },
        { name: 'Combo Corte + Barboterapia', price: 'R$ 75,00' },
        { name: 'Hidratação e Finalização', price: 'R$ 55,00' }
      ],
      reviewsList: [
        { author: 'Lucas Ferreira', rating: 5, date: 'Há 4 dias', text: 'Pontualidade nota 10 e ambiente muito agradável.' }
      ]
    },
    {
      id: 'espaco-criar',
      name: 'Café & Coworking Maré',
      category: 'Serviços e espaço',
      neighborhood: 'Janga',
      distance: '950 m',
      rating: 4.9,
      reviewsCount: 49,
      open: true,
      verified: true,
      featured: false,
      image: 'assets/workspace.jpg',
      postImage: 'assets/workspace.jpg',
      description: 'Estações de trabalho com internet fibra, sala de reuniões e café especial por hora ou diária.',
      about: 'Perfeito para autônomos, estudantes e pequenas empresas que precisam de um lugar silencioso, bem iluminado e estruturado para trabalhar ou receber clientes em Paulista.',
      address: 'Rua Beira-Mar, 510 · Janga, Paulista',
      hours: 'Segunda a sexta · 8h às 19h · Sáb 9h às 14h',
      phone: '(81) 99108-7745',
      owner: 'rafael-b2b',
      ownerEmail: 'contato@coworkingmare.com.br',
      coupon: '2 horas extras grátis na diária com Conecta+',
      tags: ['Wi-Fi Fibra', 'Sala de reunião', 'Café especial', 'Eventos'],
      services: [
        { name: 'Diária Estação Compartilhada', price: 'R$ 35,00' },
        { name: 'Sala de Reunião (até 6 pessoas / hora)', price: 'R$ 55,00' },
        { name: 'Plano Mensal Flexível', price: 'R$ 280,00' }
      ],
      reviewsList: [
        { author: 'Beatriz Lima', rating: 5, date: 'Há 6 dias', text: 'Internet super estável, café delicioso e ótimo lugar para focar nos estudos.' }
      ]
    }
  ];

  const PEOPLE = [
    { id: 'camila', name: 'Camila Nascimento', role: 'Empreendedora · Gastronomia', business: 'Padaria Aurora', neighborhood: 'Vila Mariana', bio: 'Fundadora da Padaria Aurora, mentora voluntária em atendimento ao cliente e entusiasta de parcerias entre comércios de bairro.', initials: 'CN', tone: 'peach', kind: 'company' },
    { id: 'lucia', name: 'Lúcia Andrade', role: 'Mestra Costureira & Gestora', business: 'Ateliê Linha & Afeto', neighborhood: 'Centro', bio: 'Produz uniformes e peças sob medida para empresas e famílias de Paulista, formando novos aprendizes em costura criativa.', initials: 'LA', tone: 'lilac', kind: 'company' },
    { id: 'marina', name: 'Marina Silva', role: 'Florista & Paisagista', business: 'Flora da Vila', neighborhood: 'Janga', bio: 'Transforma espaços residenciais e corporativos com arranjos botânicos sustentáveis e fornecedores regionais.', initials: 'MS', tone: 'rose', kind: 'company' },
    { id: 'rafael', name: 'Rafael Moura', role: 'Designer & Instrutor Digital', business: 'Profissional independente', neighborhood: 'Janga', bio: 'Ajuda profissionais e pequenos negócios de Paulista a organizarem sua presença digital com clareza e design acessível.', initials: 'RM', tone: 'mint', kind: 'client' },
    { id: 'diego', name: 'Diego Tavares', role: 'Fundador · Beleza', business: 'Studio Raiz & Estilo', neighborhood: 'Pau Amarelo', bio: 'Construiu um estúdio de cuidado pessoal focado em experiência, fidelização e gestão organizada por indicadores.', initials: 'DT', tone: 'blue', kind: 'company' }
  ];

  const ORGANIZATIONS = [
    { id: 'conecta', name: 'Conecta Lab Paulista', kind: 'Hub de Desenvolvimento Local', neighborhood: 'Paulista', description: 'Plataforma que conecta empresas, profissionais e clientes de Paulista através de educação prática, oportunidades e inteligência de desempenho.', initials: 'CL', tone: 'blue' },
    { id: 'coletivo', name: 'Coletivo Empreender Paulista', kind: 'Associação Comercial Local', neighborhood: 'Centro', description: 'Rede de pequenos empresários que realiza rodadas mensais de negócios, compras coletivas e feiras nos bairros.', initials: 'CP', tone: 'lilac' },
    { id: 'ponte', name: 'Espaço Ponte Inovação', kind: 'Centro de Capacitação', neighborhood: 'Janga', description: 'Oficinas presenciais de tecnologia, finanças e empregabilidade para jovens, autônomos e empreendedores.', initials: 'EP', tone: 'mint' }
  ];

  const OPPORTUNITIES = [
    {
      id: 'v1',
      type: 'Vaga',
      title: 'Atendente de Padaria e Café',
      org: 'Padaria Aurora',
      businessId: 'padaria',
      ownerEmail: 'camila@aurora.com.br',
      area: 'Vila Mariana, Paulista',
      modality: 'Presencial · Meio período ou Integral',
      salary: 'R$ 1.680 + Vale transporte + Café',
      desc: 'Atendimento cordial no balcão, apoio no preparo de cafés, organização da vitrine e montagem de kits para encomenda. Oferecemos treinamento completo.',
      requirements: ['Boa comunicação e simpatia', 'Facilidade de acesso à Vila Mariana', 'Vontade de aprender'],
      date: 'Publicada há 2 dias',
      status: 'Aberta',
      applicants: [
        { name: 'Beatriz Oliveira', email: 'beatriz.o@email.com', note: 'Tenho experiência com atendimento em cafeteria e moro a 10 minutos da padaria.', status: 'Em análise', date: 'Ontem' },
        { name: 'Gabriel Santos', email: 'gabriel.s@email.com', note: 'Concluí o curso de Comunicação Profissional e busco oportunidade no bairro.', status: 'Entrevista', date: 'Há 2 dias' }
      ]
    },
    {
      id: 'v2',
      type: 'Vaga',
      title: 'Auxiliar de Costura e Acabamento',
      org: 'Ateliê Linha & Afeto',
      businessId: 'atelie',
      ownerEmail: 'lucia@linhaeafeto.com.br',
      area: 'Centro, Paulista',
      modality: 'Presencial · Segunda a Sexta',
      salary: 'R$ 1.750 + Bonificação por produção',
      desc: 'Apoio na preparação de tecidos, corte, acabamento de aventais corporativos e organização dos pedidos de clientes do bairro.',
      requirements: ['Noções básicas de máquina reta ou overloque', 'Capricho e atenção aos detalhes'],
      date: 'Publicada há 4 dias',
      status: 'Aberta',
      applicants: [
        { name: 'Sônia Pereira', email: 'sonia.p@email.com', note: 'Trabalho com ajustes há 3 anos e moro no Centro de Paulista.', status: 'Em análise', date: 'Há 2 dias' }
      ]
    },
    {
      id: 'v3',
      type: 'Vaga',
      title: 'Assistente de Atendimento & Redes Sociais',
      org: 'Flora da Vila',
      businessId: 'flora',
      ownerEmail: 'marina@floradavila.com.br',
      area: 'Janga, Paulista',
      modality: 'Híbrido · 30h semanais',
      salary: 'R$ 1.550 + Comissão sobre encomendas',
      desc: 'Atendimento de encomendas pelo WhatsApp, registro fotográfico de arranjos do dia e apoio na publicação de novidades.',
      requirements: ['Boa escrita e agilidade no celular', 'Gosto por fotografia e atendimento'],
      date: 'Publicada há 5 dias',
      status: 'Aberta',
      applicants: []
    },
    {
      id: 'p1',
      type: 'Programa',
      title: 'Feira de Empregabilidade & Networking Paulista',
      org: 'Espaço Ponte Inovação',
      businessId: 'espaco-criar',
      ownerEmail: 'contato@espacoponte.org',
      area: 'Janga, Paulista (Presencial)',
      modality: 'Evento gratuito · Vagas limitadas',
      salary: 'Participação gratuita',
      desc: 'Encontro mensal conectando candidatos da região a 15 empresas locais com vagas abertas, revisão de currículo ao vivo e palestras rápidas.',
      requirements: ['Aberto a todos os moradores de Paulista', 'Leve currículo atualizado ou perfil Conecta Lab'],
      date: 'Próximo sábado · 9h às 13h',
      status: 'Aberta',
      applicants: []
    }
  ];

  /* Lançamentos iniciais de desempenho para Empresas (6 meses + resumo anual) */
  const DEFAULT_COMPANY_RECORDS = [
    { id: 'rec-1', date: '2026-06-12', month: 'Jun', title: 'Kits Café Corporativo — Escritório Central', category: 'Vendas B2B', channel: 'Conecta Lab', type: 'receita', amount: 1850, status: 'Concluído' },
    { id: 'rec-2', date: '2026-06-20', month: 'Jun', title: 'Vendas Balcão — Quinzena', category: 'Loja Física', channel: 'Recorrente', type: 'receita', amount: 4320, status: 'Concluído' },
    { id: 'rec-3', date: '2026-06-25', month: 'Jun', title: 'Compra de Insumos e Embalagens', category: 'Operação', channel: 'Fornecedor', type: 'despesa', amount: 2410, status: 'Concluído' },

    { id: 'rec-4', date: '2026-07-10', month: 'Jul', title: 'Encomendas de Café da Manhã', category: 'Encomendas', channel: 'Instagram', type: 'receita', amount: 2290, status: 'Concluído' },
    { id: 'rec-5', date: '2026-07-22', month: 'Jul', title: 'Vendas Balcão — Julho', category: 'Loja Física', channel: 'Recorrente', type: 'receita', amount: 4680, status: 'Concluído' },
    { id: 'rec-6', date: '2026-07-28', month: 'Jul', title: 'Insumos, Energia e Equipe', category: 'Operação', channel: 'Fornecedor', type: 'despesa', amount: 2680, status: 'Concluído' },

    { id: 'rec-7', date: '2026-08-09', month: 'Ago', title: 'Parceria Evento Coletivo Paulista', category: 'Vendas B2B', channel: 'Conecta Lab', type: 'receita', amount: 2740, status: 'Concluído' },
    { id: 'rec-8', date: '2026-08-21', month: 'Ago', title: 'Vendas Balcão — Agosto', category: 'Loja Física', channel: 'Recorrente', type: 'receita', amount: 4890, status: 'Concluído' },
    { id: 'rec-9', date: '2026-08-26', month: 'Ago', title: 'Reposição de Estoque e Embalagens', category: 'Operação', channel: 'Fornecedor', type: 'despesa', amount: 2890, status: 'Concluído' },

    { id: 'rec-10', date: '2026-09-11', month: 'Set', title: 'Cestas Artesanais sob Encomenda', category: 'Encomendas', channel: 'Indicação', type: 'receita', amount: 3120, status: 'Concluído' },
    { id: 'rec-11', date: '2026-09-23', month: 'Set', title: 'Vendas Balcão — Setembro', category: 'Loja Física', channel: 'Recorrente', type: 'receita', amount: 5250, status: 'Concluído' },
    { id: 'rec-12', date: '2026-09-27', month: 'Set', title: 'Custos Operacionais Setembro', category: 'Operação', channel: 'Fornecedor', type: 'despesa', amount: 3040, status: 'Concluído' },

    { id: 'rec-13', date: '2026-10-14', month: 'Out', title: 'Contrato Recorrente Coworking Maré', category: 'Vendas B2B', channel: 'Conecta Lab', type: 'receita', amount: 3680, status: 'Concluído' },
    { id: 'rec-14', date: '2026-10-24', month: 'Out', title: 'Vendas Balcão — Outubro', category: 'Loja Física', channel: 'Recorrente', type: 'receita', amount: 5640, status: 'Concluído' },
    { id: 'rec-15', date: '2026-10-28', month: 'Out', title: 'Insumos Premium e Manutenção', category: 'Operação', channel: 'Fornecedor', type: 'despesa', amount: 3250, status: 'Concluído' },

    { id: 'rec-16', date: '2026-11-08', month: 'Nov', title: 'Kits Café Corporativo — 4 Equipes', category: 'Vendas B2B', channel: 'Conecta Lab', type: 'receita', amount: 4150, status: 'Concluído' },
    { id: 'rec-17', date: '2026-11-18', month: 'Nov', title: 'Encomendas Especiais de Fim de Semana', category: 'Encomendas', channel: 'Instagram', type: 'receita', amount: 2980, status: 'Concluído' },
    { id: 'rec-18', date: '2026-11-24', month: 'Nov', title: 'Vendas Balcão — Novembro', category: 'Loja Física', channel: 'Recorrente', type: 'receita', amount: 3920, status: 'Concluído' },
    { id: 'rec-19', date: '2026-11-26', month: 'Nov', title: 'Insumos, Embalagens e Equipe', category: 'Operação', channel: 'Fornecedor', type: 'despesa', amount: 3480, status: 'Concluído' },
    { id: 'rec-20', date: '2026-11-28', month: 'Nov', title: 'Entrega Programada — Clínica Janga', category: 'Vendas B2B', channel: 'Indicação', type: 'receita', amount: 1420, status: 'Em andamento' }
  ];

  const DEFAULT_CLIENT_STUDY_LOGS = [
    { id: 'st-1', date: '2026-11-04', week: 'Sem 1', area: 'Finanças Pessoais', minutes: 45, note: 'Aulas de organização do orçamento' },
    { id: 'st-2', date: '2026-11-10', week: 'Sem 2', area: 'Carreira', minutes: 65, note: 'Atualização completa do currículo' },
    { id: 'st-3', date: '2026-11-17', week: 'Sem 3', area: 'Tecnologia', minutes: 50, note: 'Organização de arquivos na nuvem' },
    { id: 'st-4', date: '2026-11-24', week: 'Sem 4', area: 'Carreira', minutes: 80, note: 'Preparação para entrevistas e candidaturas' }
  ];

  /* Contas de exemplo pré-cadastradas (usuários reais podem criar novas contas livremente) */
  const SEED_ACCOUNTS = [
    {
      id: 'acc-camila',
      role: 'company',
      name: 'Camila Nascimento',
      email: 'camila@aurora.com.br',
      password: '123456',
      planId: 'pro',
      billingCycle: 'monthly',
      planStartedAt: '2026-10-15',
      neighborhood: 'Vila Mariana',
      phone: '(81) 99241-3310',
      businessId: 'padaria',
      business: {
        name: 'Padaria Aurora',
        category: 'Padaria e café',
        cnpj: '41.829.310/0001-52',
        neighborhood: 'Vila Mariana',
        address: 'Rua das Palmeiras, 214 · Vila Mariana, Paulista',
        hours: 'Segunda a sábado · 6h30 às 20h',
        phone: '(81) 99241-3310',
        description: 'Pães de fermentação natural, café coado na hora e kits para encontros no bairro.',
        coupon: '10% OFF em kits de café da manhã com plano Conecta+'
      },
      goals: {
        monthlyRevenue: 13500,
        monthlyOrders: 24,
        teamLessons: 12
      },
      lessons: {
        'emp-caixa': [0, 1, 2, 3],
        'emp-atendimento': [0, 1, 2, 3, 4]
      },
      favorites: [],
      applications: []
    },
    {
      id: 'acc-rafael',
      role: 'client',
      name: 'Rafael Moura',
      email: 'rafael@email.com',
      password: '123456',
      planId: 'free',
      billingCycle: 'monthly',
      planStartedAt: '2026-11-01',
      neighborhood: 'Janga',
      phone: '(81) 99812-4002',
      interests: ['Carreira', 'Finanças Pessoais', 'Tecnologia'],
      weeklyStudyGoalMinutes: 120,
      lessons: {
        'cli-financas': [0, 1, 2],
        'cli-curriculo': [0, 1]
      },
      favorites: ['padaria', 'flora'],
      applications: [
        { oppId: 'v3', title: 'Assistente de Atendimento & Redes Sociais', org: 'Flora da Vila', date: '25/11/2026', status: 'Em análise', note: 'Tenho experiência com fotografia de produto e atendimento digital.' }
      ]
    }
  ];

  const TESTIMONIALS = [
    {
      name: 'Camila Nascimento',
      role: 'Fundadora · Padaria Aurora (Vila Mariana)',
      badge: 'Perfil Empresa · Profissional',
      quote: 'Ter os cursos de caixa e o relatório com gráficos no mesmo lugar mudou nossa rotina. Hoje sei exatamente quanto faturamos em kits corporativos toda semana.'
    },
    {
      name: 'Lúcia Andrade',
      role: 'Ateliê Linha & Afeto (Centro)',
      badge: 'Perfil Empresa · Empresarial',
      quote: 'A separação entre área empresarial e área de clientes deixou tudo muito mais direto. Contratamos nossa nova auxiliar aqui e já fechamos 3 parcerias no bairro.'
    },
    {
      name: 'Rafael Moura',
      role: 'Morador do Janga · Paulista',
      badge: 'Perfil Cliente · Conecta+',
      quote: 'Encontro serviços de confiança perto de casa, acompanho meu progresso nos cursos de carreira e ainda uso os cupons dos parceiros locais toda semana.'
    }
  ];

  const FAQS = [
    {
      q: 'Qual a diferença entre a conta de Empresa e a conta de Cliente?',
      a: 'Cada perfil recebe uma plataforma personalizada. Empresas acessam cursos exclusivos de gestão, finanças e vendas, relatórios completos de desempenho do trabalho com gráficos, gestão de vagas e vitrine comercial. Clientes acessam busca de serviços locais, avaliações, vagas de emprego com candidatura direta, cursos de desenvolvimento pessoal e painel de progresso.'
    },
    {
      q: 'Posso começar no plano gratuito e mudar de plano depois?',
      a: 'Sim! Você pode escolher o plano gratuito durante o cadastro e fazer upgrade para um plano pago quando quiser pela aba Planos & Assinatura — ou alterar seu plano a qualquer momento sem multas.'
    },
    {
      q: 'Como funciona o Relatório de Desempenho com gráficos?',
      a: 'Na área de Relatórios você acompanha evolução de receitas, despesas, entregas e metas em gráficos interativos, pode lançar novos resultados do trabalho em segundos, filtrar por período e gerar um relatório pronto para imprimir ou salvar em PDF e CSV.'
    },
    {
      q: 'Os cursos oferecem certificado de conclusão?',
      a: 'Sim. Ao concluir 100% das aulas de qualquer curso liberado no seu plano, o certificado digital com código de autenticidade é emitido instantaneamente e pode ser impresso ou salvo em PDF.'
    }
  ];

  function getPlan(role, planId) {
    const list = PLANS[role] || PLANS.client;
    return list.find(p => p.id === planId) || list[0];
  }

  function getCoursesByRole(role) {
    return COURSES.filter(c => c.audience === role);
  }

  function formatBRL(value) {
    return Number(value || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  return {
    PLANS,
    COURSES,
    BUSINESSES,
    PEOPLE,
    ORGANIZATIONS,
    OPPORTUNITIES,
    DEFAULT_COMPANY_RECORDS,
    DEFAULT_CLIENT_STUDY_LOGS,
    SEED_ACCOUNTS,
    TESTIMONIALS,
    FAQS,
    getPlan,
    getCoursesByRole,
    formatBRL
  };
})();
