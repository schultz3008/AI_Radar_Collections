window.RADAR = [
  {
    "id": 1,
    "date": "13/12/2026",
    "title": "IA, humanos ou modelo híbrido?",
    "summary": "A evidência causal recomenda cautela: a automação pode reduzir custo e ampliar escala, mas não necessariamente maximiza recebimentos no longo prazo. A prioridade é testar pagamento efetivo e não apenas acordo.",
    "project": "IA, humano ou atuação conjunta",
    "portfolio": "Atraso inicial (1 a 30 dias)",
    "design": "Distribuir aleatoriamente contas elegíveis, estratificadas por faixa de atraso, saldo e propensão, em três grupos: humano, IA e híbrido. Acompanhar recuperação por 60 dias e reincidência em 90 dias.",
    "kpis": [
      "Recuperação líquida por real distribuído",
      "Taxa de pagamento e conversão acordo → pagamento",
      "Quebra de acordos",
      "Custo por real recuperado",
      "Experiência e qualidade"
    ],
    "guardrails": "Homologar identificação, contestação, dificuldade financeira, pagamento já realizado, descontos permitidos e escalonamento humano.",
    "cases": [
      [
        "NBER — How Good is AI at Twisting Arms?",
        "Internacional",
        "Estudo independente",
        "Recuperação",
        "−1%",
        "menor pagamento após 1 ano",
        "Experimento randomizado e regressão descontínua em chamadas de cobrança; exposição inicial à IA resultou em aproximadamente 1% menos pagamento da dívida inicial após um ano, além de mais atrasos subsequentes.",
        "Tecnologia, população e contexto específicos; resultado não universal.",
        "Avaliar efeito de longo prazo e reincidência; comparar IA, humano e híbrido.",
        "https://www.nber.org/papers/w33669",
        {
          "canal": "Voz",
          "fase": "Atraso inicial",
          "aging": "Primeiros dias",
          "periodo": "Até 1 ano",
          "amostra": "Não informada na ficha atual",
          "metodo": "Experimento randomizado e análise quase-experimental em cobrança de empréstimos ao consumidor na China.",
          "indicador": "Dinheiro pago da parcela inicial",
          "acao": "Planejar teste controlado",
          "canais": [
            "Voz"
          ]
        }
      ],
      [
        "Liberty Latin America / Wonderful",
        "Internacional",
        "Case comercial",
        "Recuperação",
        "~US$ 1 mi",
        "recebidos no piloto",
        "Piloto de oito semanas; 6.271 contas trabalhadas e 5.721 pagamentos válidos. Agente de voz com identificação e encaminhamento ao pagamento; comparação por faixa e dia de distribuição.",
        "Relato do fornecedor; não estabelece recuperação incremental causal.",
        "Estratificar a comparação e medir recebimentos efetivos.",
        "https://www.wonderful.ai/customers/caribbean-telecom-collections",
        {
          "canal": "Voz",
          "fase": "Cobrança e pagamento",
          "aging": "Não informado",
          "periodo": "8 semanas",
          "amostra": "6.271 contas trabalhadas; 5.721 pagamentos válidos",
          "indicador": "Valor efetivamente recebido no piloto",
          "acao": "Testar em pequena escala",
          "canais": [
            "Voz"
          ]
        }
      ],
      [
        "Vonex — Varejo de moda",
        "Brasil",
        "Case comercial",
        "Eficiência",
        "R$ 4,49 mi",
        "valor em acordos",
        "7.099 clientes com acordos; valor negociado equivalente a 39,2 vezes o investimento reportado na plataforma. De novembro/2025 a novembro/2026.",
        "Valor negociado não equivale a caixa; múltiplo informado não é ROI líquido.",
        "Vincular formalização à baixa e ao custo total.",
        "https://vonex.ai/news/cobranca-e-sac-com-ia-no-varejo/",
        {
          "canal": "Não informado",
          "fase": "Negociação de dívida",
          "aging": "Não informado",
          "periodo": "Nov/2025 a nov/2026",
          "amostra": "7.099 clientes com acordos",
          "indicador": "Valor negociado (não recebido)",
          "acao": "Validar recebimento antes de testar"
        }
      ],
      [
        "Talkover — Voz na cobrança",
        "Brasil",
        "Case comercial",
        "Eficiência",
        "+17,3%",
        "resultado líquido informado",
        "Comparação histórica: boletos pagos de 891 a 1.553/mês, valor pago de R$ 157,8 mil a R$ 169,9 mil e custo de voz de R$ 21,1 mil a R$ 9,6 mil. O ganho líquido informado é arredondado.",
        "Sem randomização; meses e critérios de reconhecimento de recebimento podem afetar a comparação; custo de voz não é custo total.",
        "Calcular Net Recovery líquido de todos os custos e comparar grupos equivalentes.",
        "https://talkover.ai/pt-br/solucoes/atraso-recente",
        {
          "canal": "Voz",
          "fase": "Atraso inicial",
          "aging": "Atraso recente; faixa exata não informada",
          "periodo": "Comparação mensal; janela exata não informada",
          "amostra": "Não informada na ficha atual",
          "indicador": "Valor pago menos custo de voz reportado",
          "acao": "Testar custo total e recebimentos",
          "canais": [
            "Voz"
          ]
        }
      ],
      [
        "Bemol — Make, Whisper e ChatGPT",
        "Brasil",
        "Case comercial",
        "Qualidade",
        "Análise",
        "motivos de inadimplência",
        "Agentes orquestrados no Make transcrevem e analisam ligações para identificar causas, padrões e oportunidades de melhoria.",
        "Não demonstra impacto causal sobre recuperação financeira.",
        "Criar taxonomia de motivos, validar amostras e gerar backlog de melhoria contínua.",
        "https://www.make.com/success-stories/make-bemol",
        {
          "canal": "Voz; análise de interações",
          "fase": "Qualidade e causas de inadimplência",
          "aging": "Não informado",
          "indicador": "Análise de motivos; sem resultado financeiro",
          "acao": "Avaliar piloto de qualidade",
          "canais": [
            "Voz",
            "Análise de interações"
          ]
        }
      ],
      [
        "Following the Flow the Law Requires",
        "Internacional",
        "Preprint",
        "Governança",
        "34,9% → 93%",
        "aprovação de cenários",
        "Treinamento com 2.506 conversas e 297 variações de procedimentos; 43 cenários testados, com aprovação de 15 para 40. Teste em procedimentos não vistos pelo agente.",
        "Pré-publicação em contexto tailandês; não certifica conformidade brasileira. A própria especificação pode conter erros.",
        "Biblioteca de cenários críticos, validação humana e testes regressivos de políticas.",
        "https://arxiv.org/abs/2610.18881",
        {
          "canal": "Simulação de procedimentos",
          "fase": "Qualidade e conformidade",
          "aging": "Não se aplica",
          "amostra": "43 cenários testados; 2.506 conversas de treinamento",
          "indicador": "Cenários aprovados em teste",
          "acao": "Adaptar cenários com Compliance",
          "canais": [
            "Simulação de procedimentos"
          ]
        }
      ],
      [
        "Stanford / MIT — Generative AI at Work",
        "Internacional",
        "Estudo independente",
        "Qualidade",
        "+14%",
        "produtividade média (working paper)",
        "Introdução escalonada de assistente generativo para 5.179 atendentes de suporte; maior ganho entre trabalhadores iniciantes e menos experientes. Versão publicada atualizada reporta +15% em 5.172 atendentes.",
        "Suporte ao cliente, não cobrança autônoma; não extrapolar diretamente à recuperação.",
        "Copiloto para operadores e QA; medir qualidade e aprendizagem, além de produtividade.",
        "https://www.nber.org/papers/w31161",
        {
          "canal": "Copiloto de atendimento",
          "fase": "Suporte ao cliente (não cobrança)",
          "aging": "Não se aplica",
          "amostra": "5.179 atendentes (working paper)",
          "metodo": "Introdução escalonada do assistente em atendimento ao cliente; não é teste de cobrança autônoma.",
          "indicador": "Problemas resolvidos por hora",
          "acao": "Testar assistência ao operador",
          "canais": [
            "Copiloto de atendimento"
          ]
        }
      ],
      [
        "InDebted — Collections Playbook 2026",
        "Internacional",
        "Relatório comercial",
        "Experiência",
        "97%",
        "precisão de classificação",
        "Mais de 115 mil mensagens e cerca de 97 mil conversas processadas entre fevereiro/2024 e agosto/2025; resolução reportada de 80%.",
        "Dados próprios; precisão e resolução não medem recuperação incremental.",
        "Classificar intenção, medir resolução e comparar qualidade com auditoria humana.",
        "https://www.indebted.co/en-ca/the-2026-collections-playbook/",
        {
          "canal": "Mensagens",
          "fase": "Experiência e classificação",
          "aging": "Não informado",
          "periodo": "Fev/2024 a ago/2025",
          "amostra": "Mais de 115 mil mensagens; ~97 mil conversas",
          "indicador": "Precisão de classificação informada",
          "acao": "Validar em amostra própria",
          "canais": [
            "Mensagens"
          ]
        }
      ]
    ]
  },
  {
    "id": 2,
    "date": "18/12/2026",
    "title": "Da inteligência à próxima melhor ação",
    "summary": "Os cases indicam potencial em segmentar estratégias de cobrança e combinar canais, automação e intervenção humana. A recomendação é decidir a próxima melhor ação com base no resultado financeiro, na experiência e nos limites da política.",
    "project": "A melhor próxima ação",
    "portfolio": "Dívidas em atraso (1 a 90 dias)",
    "design": "Comparar a estratégia vigente com um fluxo que recomenda canal, momento e abordagem, mantendo elegibilidade e regras negociais equivalentes. Metas hipotéticas: +5% de recuperação líquida e −15% de custo por real recuperado.",
    "kpis": [
      "Recuperação líquida: hipótese +5%",
      "Custo por real recuperado: hipótese −15%",
      "Taxa de pagamento",
      "Conversão e recontato",
      "Qualidade, reclamações e encaminhamento humano"
    ],
    "guardrails": "Minimização de dados, registro das decisões, validação de ofertas, canal humano e revisão de situações sensíveis. Avaliar LGPD e CDC com as áreas responsáveis.",
    "cases": [
      [
        "Helport AI — Cobrança no Sudeste Asiático",
        "Internacional",
        "Case comercial",
        "Recuperação",
        "+25,9%",
        "recuperação relativa no aging 31–90",
        "Taxa de recuperação de 1,02% contra 0,81% no time humano. Em 16–30 dias, atingimento de 72,42% da meta contra 67,58% do melhor fornecedor humano (≈7,2% de ganho relativo; a edição recuperada mencionava +6,9%).",
        "Divulgação da empresa; grupos e janelas não necessariamente equivalentes; atingimento de meta não é taxa de recuperação.",
        "Comparar coortes por aging e desempenho incremental.",
        "https://www.advfn.com/stock-market/NASDAQ/HPAI/stock-news/99927141/helport-ai-deploys-over-300-autonomous-ai-workforc",
        {
          "canal": "Não informado",
          "fase": "Cobrança ativa",
          "aging": "31–90 dias; também 16–30",
          "indicador": "Taxa de recuperação informada",
          "acao": "Comparar coortes equivalentes"
        }
      ],
      [
        "Serasa Experian — Recomendação de estratégia",
        "Brasil",
        "Relatório comercial",
        "Recuperação",
        "NBA",
        "recomendação contextual",
        "Agente integrado ao Serasa Recupera orienta PMEs a partir do perfil e dos dados da dívida.",
        "Anúncio de produto; não demonstra ganho incremental específico do agente.",
        "Testar recomendações de canal, abordagem e oferta com políticas e limites explícitos.",
        "https://www.serasaexperian.com.br/sala-de-imprensa/pmes/serasa-experian-lanca-agente-de-ia-que-recomenda-estrategia-de-cobranca-para-pmes/",
        {
          "canal": "Recomendação de estratégia",
          "fase": "Definir abordagem de cobrança",
          "aging": "Não informado",
          "indicador": "Funcionalidade anunciada, sem ganho medido",
          "acao": "Acompanhar resultados antes de investir",
          "canais": [
            "Recomendação de estratégia"
          ]
        }
      ],
      [
        "PAIR Finance / Fresenius",
        "Internacional",
        "Pesquisa com parceria comercial",
        "Experiência",
        "−36%",
        "estresse emocional",
        "3.514 participantes em 11 países europeus; randomização entre simulações de atendimento humano e de IA. Avaliadas percepção de justiça, confiança, empatia e estigma.",
        "Cenários simulados, não resultados financeiros de contatos reais; estudo divulgado pela empresa parceira.",
        "Avaliar sensação de julgamento, respeito e confiança em pesquisas de CX.",
        "https://pairfinance.com/no/newsroom/pressreleases/european-ai-study/",
        {
          "canal": "Atendimento simulado",
          "fase": "Experiência do cliente",
          "aging": "Não se aplica",
          "amostra": "3.514 participantes em 11 países",
          "metodo": "Randomização entre cenários simulados; parceria comercial.",
          "indicador": "Estresse emocional percebido",
          "acao": "Testar experiência em contatos reais",
          "canais": [
            "Atendimento simulado"
          ]
        }
      ],
      [
        "TIM / Ligo — WhatsApp",
        "Brasil",
        "Case comercial",
        "Recuperação",
        "+7,7 p.p.",
        "ganho de recuperação reportado",
        "Mais de 2 milhões de clientes impactados; 25% dos clientes alcançados fecharam negociação fora do horário comercial, segundo divulgação.",
        "Não há detalhamento suficiente do controle e composição de carteira; indicador informado pela operação.",
        "Testar disponibilidade e atendimento fora do horário dentro das regras de contato.",
        "https://ligo.cloud/blog/tecnologia-2/agente-de-ia-ligo-tim/",
        {
          "canal": "WhatsApp",
          "fase": "Negociação de dívida",
          "aging": "Não informado",
          "amostra": "Mais de 2 milhões de clientes impactados",
          "indicador": "Ganho de recuperação reportado (p.p.)",
          "acao": "Testar com controle por carteira",
          "canais": [
            "WhatsApp"
          ]
        }
      ],
      [
        "Pefisa / Trabbe",
        "Brasil",
        "Case comercial",
        "Recuperação",
        "~20% → ~40%",
        "efetividade divulgada",
        "Agente de voz negocia e direciona ao WhatsApp para boleto/Pix. Acordos quase triplicaram e arrecadação mensal mais que dobrou no relato; expansão em cerca de três meses.",
        "Comparação operacional do fornecedor, sem controle independente informado.",
        "Integrar voz, pagamento e confirmação de baixa, distinguindo acordo de arrecadação.",
        "https://trabbe.com.br/cases/pefisa",
        {
          "canal": "Voz e WhatsApp",
          "fase": "Negociação e pagamento",
          "aging": "Não informado",
          "periodo": "Expansão em cerca de 3 meses",
          "indicador": "Efetividade informada, definição a confirmar",
          "acao": "Medir acordos realmente pagos",
          "canais": [
            "Voz",
            "WhatsApp"
          ]
        }
      ],
      [
        "TP.ai FAB Collect",
        "Internacional",
        "Case comercial",
        "Eficiência",
        "40%",
        "taxa de recuperação em implantação",
        "Modelo híbrido combina agentes de IA e especialistas humanos; reporta 40% de recuperação e redução de custo de aproximadamente 40% em comparativo divulgado.",
        "Resultados comerciais de implantações distintas; não garantem os mesmos ganhos em outra carteira.",
        "Testar custo para recuperar com proteções de experiência e qualidade.",
        "https://fintechnews.sg/131581/ai/tp-ai-debt-collection/",
        {
          "canal": "Modelo híbrido",
          "fase": "Negociação de dívida",
          "aging": "Não informado",
          "indicador": "Taxa de recuperação divulgada",
          "acao": "Mensurar custo por real recuperado",
          "canais": [
            "Modelo híbrido"
          ]
        }
      ]
    ]
  },
  {
    "id": 3,
    "date": "25/12/2026",
    "title": "A era dos agentes que executam",
    "summary": "O diferencial competitivo migra da conversa para a execução: consultar sistemas, negociar, formalizar acordos e viabilizar pagamento. A oportunidade é integrar toda a jornada e construir governança de ponta a ponta, sem confundir resultados divulgados por empresas com validação independente.",
    "project": "Cobrança sem atrito",
    "portfolio": "Atraso inicial (1 a 30 dias)",
    "design": "Comparar jornada fragmentada com jornada integrada; manter a política negocial equivalente e atribuir contas aleatoriamente. Medir efeito incremental sobre recuperação líquida por real distribuído e os indicadores de fricção.",
    "kpis": [
      "Recuperação líquida: hipótese +5%",
      "Conversão acordo → pagamento: hipótese +10%",
      "Tempo de resolução: hipótese −30%",
      "Recontato: hipótese −20%",
      "Custo por acordo: hipótese −15%"
    ],
    "guardrails": "Inventariar agentes, políticas, dados e responsáveis; assegurar autenticação, registro do consentimento quando aplicável, auditoria, revisão e encaminhamento para uma pessoa.",
    "cases": [
      [
        "Banco do Brasil / BBTS / AWS — VIC",
        "Brasil",
        "Case comercial",
        "Recuperação",
        "R$ 200 mi",
        "aproximadamente negociados",
        "Em produção desde junho/2026: mais de 30 mil acordos, +306% de conversões reportadas e 50% das interações convertidas em acordo sem intervenção humana, conforme divulgação. Parcelas médias caíram de 33,17 para 14,22 (−57,1%). Comparação com canais digitais anteriores, que contavam com 180 atendentes.",
        "Sem randomização demonstrada; faltam dados sobre recebimentos, quebra e equivalência das carteiras. Valores negociados não são caixa.",
        "Medir prazo médio, valor presente e sustentabilidade das parcelas, além da conversão.",
        "https://portal.letsmediahub.com.br/credito/bbts-vic-ia-acordos-dividas-banco-do-brasil/",
        {
          "canal": "Digital",
          "fase": "Negociação e formalização",
          "aging": "Não informado",
          "periodo": "Desde jun/2026 (divulgação)",
          "amostra": "Mais de 30 mil acordos",
          "indicador": "Valor negociado (não recebido)",
          "acao": "Verificar pagamento e quebra de acordo",
          "canais": [
            "Canal digital"
          ]
        }
      ],
      [
        "Jabuti AGI — Agentes autônomos",
        "Brasil",
        "Case comercial",
        "Recuperação",
        "44% → 48%",
        "taxa de recuperação (+4 p.p.)",
        "Banco não identificado; atrasos de 5 a 15 dias. Em seis meses a participação da IA passou de 10% a 85%, e os repasses a humanos de 80% a 2%. Melhores humanos: 51%; meta anunciada: 53%, não atingimento.",
        "Comparação histórica divulgada pelo fornecedor; sem tamanho amostral, grupo de controle, custo ou satisfação.",
        "Ampliar autonomia gradualmente, condicionada a performance financeira e qualidade.",
        "https://www.tiinside.com.br/fr/04/12/2026/agentes-de-ia-elevam-para-48-a-recuperacao-de-dividas-acima-da-media-historica-de-44/",
        {
          "canal": "Agentes autônomos",
          "fase": "Cobrança ativa",
          "aging": "5–15 dias",
          "periodo": "6 meses",
          "indicador": "Taxa de recuperação divulgada",
          "acao": "Testar autonomia gradualmente",
          "canais": [
            "Agentes autônomos"
          ]
        }
      ],
      [
        "InDebted / Remitter — Jornada integrada",
        "Internacional",
        "Anúncio estratégico",
        "Eficiência",
        "US$ 80 mi",
        "receita projetada da InDebted",
        "Parceria anunciada em 21/12/2026: combina cobrança em nome do credor (prevenção, lembrete, atraso inicial) com cobrança terceirizada (estoque, negociação, resolução). Remitter informou crescimento de 150% em três anos.",
        "Indicadores empresariais, não ganhos de cobrança da parceria; ainda sem resultados conjuntos.",
        "Preservar contexto nas transições entre operação interna, BPOs, carteiras finalizadas e jurídico.",
        "https://www.indebted.co/blog/newsroom/remitter-and-indebted-team-up-to-take-on-the-australian-collections-market/",
        {
          "canal": "Multicanal",
          "fase": "Prevenção até cobrança terceirizada",
          "aging": "Não informado",
          "periodo": "Anúncio em 21/12/2026",
          "indicador": "Receita empresarial projetada; não é recuperação de dívida",
          "acao": "Acompanhar resultados da parceria",
          "canais": [
            "Multicanal"
          ]
        }
      ],
      [
        "Autoridade holandesa — Automated Debt Collection",
        "Internacional",
        "Pesquisa regulatória",
        "Governança",
        "29",
        "empresas selecionadas",
        "Pesquisa publicada em 29/10/2026; seleção correspondeu a cerca de 13% do universo registrado; 17 anunciavam uso de IA. Questionários sobre tratamento de dados, decisões automatizadas, fornecedores e gestão de riscos.",
        "Seleção intencional, não representativa; inclui algoritmos tradicionais. Não mede taxa de adoção do setor.",
        "Inventário central de agentes com finalidade, dados, decisões permitidas, responsável, fornecedores e revisão.",
        "https://autoriteitpersoonsgegevens.nl/actueel/ap-informeert-incassobureaus-over-verantwoorde-inzet-ai",
        {
          "canal": "Vários usos de IA e algoritmos",
          "fase": "Governança e conformidade",
          "aging": "Não se aplica",
          "periodo": "Publicado em 29/10/2026",
          "amostra": "29 empresas selecionadas (não amostra representativa)",
          "metodo": "Pesquisa de autoridade de proteção de dados com seleção intencional.",
          "indicador": "Empresas estudadas, não taxa de adoção",
          "acao": "Revisar governança e riscos",
          "canais": [
            "Vários usos de IA e algoritmos"
          ]
        }
      ],
      [
        "Vonex — Múltiplos credores",
        "Brasil",
        "Case comercial",
        "Eficiência",
        "R$ 2,3 mi",
        "acordos da IA",
        "Operação com cerca de 200 negociadores, 94 APIs e 57 filas. 1.549 acordos formalizados; 211,6 mil conversas, 36.994 (~17,5%) resolvidas exclusivamente pela IA.",
        "Acordos não são arrecadação; evidência comercial sem desenho causal.",
        "Camada central de APIs e políticas reutilizável por agentes, canais e BPOs.",
        "https://vonex.ai/news/negociacao-de-dividas-no-whatsapp/",
        {
          "canal": "WhatsApp",
          "fase": "Negociação de dívida",
          "aging": "Não informado",
          "amostra": "1.549 acordos; 211,6 mil conversas",
          "indicador": "Valor negociado (não recebido)",
          "acao": "Testar integração e pagamento",
          "canais": [
            "WhatsApp"
          ]
        }
      ],
      [
        "Konecta — Orquestração multicanal",
        "Internacional",
        "Case comercial",
        "Qualidade",
        "+85%",
        "contatos produtivos reportados",
        "Implantações iniciais: resolução acima de 95%, auditoria de qualidade e compliance em 100% das interações e implantação em 30–90 dias, segundo fornecedor.",
        "Resultado comercial de implantações iniciais; auditoria total não significa ausência de falhas ou precisão perfeita.",
        "Agente de qualidade para auditoria de interações, calibração e melhoria contínua.",
        "https://konecta.com/index.php/news-insights/news/konecta-launches-ai-powered-debt-collection-solution-to-maximize-recovery-and-protect-customer-relationships",
        {
          "canal": "Multicanal",
          "fase": "Qualidade e contato",
          "aging": "Não informado",
          "periodo": "Implantações iniciais",
          "indicador": "Contatos produtivos reportados",
          "acao": "Validar qualidade com auditoria amostral",
          "canais": [
            "Multicanal"
          ]
        }
      ]
    ]
  },
  {
    "id": 4,
    "date": "01/01/2027",
    "title": "A inteligência por trás da negociação",
    "summary": "A inteligência de cobrança pode melhorar a capacidade de negociação, não apenas substituir operadores ou multiplicar contatos. Estudos experimentais apontam oportunidades para orientar a próxima ação, personalizar abordagens e preservar limites financeiros. Benchmarks reforçam a necessidade de simular clientes diferentes e validar as decisões de agentes. Os resultados são específicos de cada estudo; não significam ganhos garantidos em produção.",
    "project": "Negociação inteligente com autonomia controlada",
    "portfolio": "Garantia locatícia — contas elegíveis, inicialmente atraso inicial",
    "design": "Randomizar por cliente: 50% estratégia vigente (controle) e 50% negociação multiagente (tratamento). Estratificar por saldo, atraso e propensão; manter a mesma política financeira. Dimensionar a amostra previamente; medir recebimentos em 30 e 60 dias e reincidência em 90 dias. Hipótese: personalizar sem ampliar os limites de concessão aumenta recuperação líquida sem elevar riscos.",
    "kpis": [
      "Recuperação líquida: hipótese +5% relativa",
      "Conversão acordo → pagamento: hipótese +10% relativa",
      "Custo por real recuperado: hipótese −15% relativa",
      "Contatos por pagamento: hipótese −20% relativa",
      "Reclamações: sem aumento",
      "Ofertas fora da política: zero"
    ],
    "guardrails": "Autenticar antes de revelar informações sobre dívida; validar ofertas com regras determinísticas e consultar sistemas oficiais; limitar frequência e abordagem, sem constrangimento; suspender automação para analisar contestação; encaminhar vulnerabilidades e exceções a especialistas. Minimizar dados, documentar finalidade, base legal e retenção; prever transparência e revisão de decisões exclusivamente automatizadas que afetem interesses do titular, conforme aplicabilidade do art. 20 da LGPD. Observar art. 6º da LGPD e arts. 42 e 71 do CDC, quando aplicáveis; validar com jurídico e privacidade.",
    "highlights": [
      [
        "+23,4%",
        "Taxa de pagamento",
        "Decisões de contato orientadas por IA; ganho relativo no experimento"
      ],
      [
        "16 modelos",
        "Avaliação de agentes",
        "Benchmark DebtBench"
      ],
      [
        "−63,39%",
        "Ações de cobrança",
        "Estratégia otimizada em pesquisa histórica"
      ],
      [
        "13 métricas",
        "Negociação automatizada",
        "Framework multiagente MADeN"
      ]
    ],
    "cases": [
      [
        "Lu / Li — Large Language Models, Debt Renegotiation, and Contract Enforcement",
        "Internacional",
        "Preprint",
        "Recuperação",
        "Ganho observado",
        "Maior recuperação financeira; magnitude não informada no resumo",
        "Experimento de campo com gestora de ativos inadimplentes na China; negociação por telefone assistida por LLM elevou o dinheiro recebido; mensagens autônomas de LLM generalista superaram as redigidas por humanos. Autorizações de acordo definidas antes da alocação.",
        "Working paper, contexto específico; magnitude não confirmada no resumo consultado; sem confirmação de revisão por pares.",
        "Personalizar a conversa, mantendo condições permitidas por conta e bloqueando concessões fora da política.",
        "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7551119",
        {
          "canal": "Voz e mensagens",
          "canais": [
            "Voz",
            "Mensagens"
          ],
          "fase": "Renegociação",
          "periodo": "Publicado 02/10/2026; revisão 17/12/2026",
          "amostra": "Não informada no resumo consultado",
          "metodo": "Experimento de campo que varia geração, entrega e escopo das respostas, com autoridade de negociação por conta fixada anteriormente.",
          "indicador": "Dinheiro recebido",
          "acao": "Testar negociação com limites fixos"
        }
      ],
      [
        "Yijun Zhou — Artificial Intelligence and Debt Collection",
        "Internacional",
        "Preprint",
        "Recuperação",
        "+23,4%",
        "Taxa relativa de pagamento versus decisões humanas",
        "Um experimento randomizado de cobrança não judicial nos Países Baixos mostrou maior taxa de pagamento com decisões algorítmicas de contato. O algoritmo extraiu sinais preditivos de notas não estruturadas de atendentes.",
        "Pesquisa de decisão de contato, não prova de agente conversacional autônomo; working paper, revisado em 16/01/2025.",
        "Extrair sinais de históricos para recomendar próxima ação, mantendo supervisão e avaliação causal.",
        "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4905228",
        {
          "canal": "Voz",
          "canais": [
            "Voz"
          ],
          "fase": "Cobrança não judicial",
          "periodo": "Revisado em 16/01/2025",
          "amostra": "Não informada no resumo consultado",
          "metodo": "Experimento randomizado: decisões de contato por algoritmo em comparação com operadores.",
          "indicador": "Taxa de pagamento — ganho relativo, não pontos percentuais",
          "acao": "Testar priorização de contato",
          "sources": [
            {
              "label": "Página de pesquisa do autor",
              "url": "https://sites.google.com/view/yijunzhou/research"
            }
          ]
        }
      ],
      [
        "Yang et al. — DebtBench e DebtGPT",
        "Internacional",
        "Estudo independente",
        "Experiência",
        "16 modelos",
        "LLMs avaliados no benchmark",
        "Benchmark com perfis comportamentais diversificados. DebtGPT superou os modelos abertos de referência e teve desempenho comparável ao GPT-4o no ambiente experimental. Trabalho publicado nos anais ACL 2026.",
        "Resultados em ambiente simulado não demonstram recuperação financeira em produção; avaliar riscos de personalização com dados reais.",
        "Construir personas sintéticas de teste, variando dificuldade, intenção, compreensão e comportamento, antes de liberar agentes a clientes.",
        "https://aclanthology.org/2026.acl-long.232/",
        {
          "canal": "Diálogo simulado",
          "canais": [
            "Diálogo simulado"
          ],
          "fase": "Avaliação pré-produção",
          "periodo": "ACL 2026; referência de julho/2026",
          "amostra": "16 LLMs",
          "metodo": "Benchmark computacional com perfis e comparação de modelos; agente treinado para conciliar recuperação e experiência.",
          "indicador": "Desempenho no benchmark, não dinheiro recebido",
          "acao": "Criar testes de personas sintéticas",
          "sources": [
            {
              "label": "Código e dados indicados na publicação",
              "url": "https://github.com/yyuhhhh13/DebtNegotiation"
            }
          ]
        }
      ],
      [
        "Ma et al. — When is AI Superior to Human?",
        "Internacional",
        "Estudo independente",
        "Experiência",
        "Maior taxa",
        "Combinação IA + informações não identificáveis",
        "Experimento randomizado em lembretes por SMS de serviços pós-pagos. Entre as condições testadas, remetente identificado como IA e informações não pessoalmente identificáveis tiveram a maior taxa de pagamento.",
        "Artigo curto de ICIS 2025, contexto de SMS; resumo não informa magnitude do ganho.",
        "Testar mensagens menos invasivas; não revelar dívida a terceiros ou detalhes antes de autenticação.",
        "https://aisel.aisnet.org/icis2025/cyb_security/cyb_security/14/",
        {
          "canal": "SMS",
          "canais": [
            "SMS"
          ],
          "fase": "Lembretes de pagamento",
          "periodo": "14/12/2025",
          "amostra": "Não informada no resumo consultado",
          "metodo": "Experimento de campo randomizado, variando identidade do remetente e tipo de informação no SMS.",
          "indicador": "Taxa de pagamento por combinação experimental",
          "acao": "Testar proteção de privacidade"
        }
      ],
      [
        "Wang et al. — Multi-Agent Debt Negotiation (MADeN)",
        "Internacional",
        "Preprint",
        "Governança",
        "13 métricas",
        "Quatro dimensões de avaliação",
        "Os autores observaram concessões excessivas em LLMs e propuseram arquitetura com planejamento e julgamento das decisões para melhorar a negociação. Avaliaram técnicas de pós-treinamento.",
        "Preprint, experimentos computacionais, sem retorno financeiro comprovado em carteira real.",
        "Separar negociação da autorização: validador de política determinístico bloqueia descontos e condições indevidas.",
        "https://arxiv.org/abs/2502.18228",
        {
          "canal": "Diálogo simulado",
          "canais": [
            "Diálogo simulado"
          ],
          "fase": "Negociação e avaliação",
          "periodo": "25/02/2025",
          "amostra": "13 métricas em quatro dimensões",
          "metodo": "Framework experimental de avaliação e arquitetura multiagente de planejamento e julgamento.",
          "indicador": "Métricas de avaliação, não recuperação real",
          "acao": "Validar ofertas fora do LLM"
        }
      ],
      [
        "Yang et al. — Personalizing Debt Collections",
        "Internacional",
        "Estudo independente",
        "Eficiência",
        "−63,39%",
        "Ações na estratégia otimizada",
        "Referência histórica ICIS 2020: aprendizado por reforço para personalizar cobrança e reduzir intervenções redundantes. A estratégia otimizada sugeriu 63,39% menos ações; os autores também relatam melhoria de recuperação e experimento de campo.",
        "Anterior aos agentes generativos; redução de ações não é redução equivalente de custos, nem efeito garantido em outras carteiras.",
        "Medir produtividade marginal de cada tentativa, reduzindo recontatos sem comprometer recebimentos.",
        "https://aisel.aisnet.org/icis2020/hci_artintel/hci_artintel/18/",
        {
          "canal": "Estratégia de contato",
          "canais": [
            "Estratégia de contato"
          ],
          "fase": "Cobrança de empréstimos",
          "periodo": "14/12/2020 — referência histórica",
          "amostra": "Não informada no resumo consultado",
          "metodo": "Aprendizado por reforço com dados detalhados e experimento de campo para validar valor econômico.",
          "indicador": "Número de ações na estratégia otimizada",
          "acao": "Testar redução de contatos redundantes"
        }
      ]
    ],
    "charts": [
      {
        "title": "Zhou · taxa de pagamento (índice relativo)",
        "rows": [
          [
            "Decisão humana",
            100,
            "100 (base)",
            "base"
          ],
          [
            "Decisão algorítmica",
            123.4,
            "123,4"
          ]
        ],
        "max": 130,
        "foot": "Índice normalizado (humano=100) com ganho relativo de 23,4% reportado; não são taxas absolutas. Working paper."
      },
      {
        "title": "Yang et al. · ações de cobrança (índice relativo)",
        "rows": [
          [
            "Referência",
            100,
            "100 (base)",
            "base"
          ],
          [
            "Otimizada",
            36.61,
            "36,61"
          ]
        ],
        "max": 100,
        "foot": "Índice calculado a partir de 63,39% menos ações na estratégia otimizada do estudo de 2020. Não equivale a redução de custo."
      }
    ],
    "sections": [
      {
        "title": "Arquitetura proposta: cinco funções",
        "paragraphs": [
          "Dados e histórico (CRM, pagamentos, contatos) → estrategista (canal, momento, abordagem) → negociador (intenção e solução) → validador determinístico de políticas → executor (formalização e acompanhamento). Exceções são encaminhadas a especialista humano; auditoria e qualidade acompanham toda a jornada.",
          "O validador não deve depender exclusivamente de outro LLM: a autonomia conversacional deve ser separada da autorização financeira."
        ]
      },
      {
        "title": "Aplicação em garantia locatícia",
        "paragraphs": [
          "Ativo 1–30: personalização de lembretes e prevenção de contatos excessivos. Ativo 31–90: identificar impedimentos e negociar com assistência. Ativo 90+: analisar histórico e sustentabilidade de propostas.",
          "Contratos finalizados: avaliar alternativas elegíveis e capacidade de pagamento sem inferir dados sensíveis. Casos judicializados: triagem e atendimento humano, com controles jurídicos específicos. Ajustar autonomia à complexidade e ao risco."
        ]
      },
      {
        "title": "Simulação financeira ilustrativa",
        "paragraphs": [
          "Saldo R$ 1 milhão; recuperação atual 10%; custo atual R$ 20 mil; ganho relativo de recuperação 5%; economia de custo 15%; custo adicional mensal de IA R$ 3 mil; implantação R$ 0 neste exemplo.",
          "Líquido atual = R$ 100 mil − R$ 20 mil = R$ 80 mil. Líquido projetado = R$ 105 mil − R$ 17 mil − R$ 3 mil = R$ 85 mil. Incremento: R$ 5 mil (+6,25%). Utilize o simulador do Radar para variar todos os parâmetros e incluir implantação e manutenção reais. Valores fictícios, não previsão."
        ]
      },
      {
        "title": "Qualidade e controles",
        "paragraphs": [
          "Monitorar erros críticos, propostas fora da política, identificação, reclamações e recontatos; validar dados e ofertas contra sistemas oficiais. Revisar contestação e casos vulneráveis com especialista. Documentar finalidade, base legal, minimização, retenção e mecanismos de revisão aplicáveis.",
          "Referências legais: LGPD (Lei 13.709/2018, arts. 6º e 20) e CDC (Lei 8.078/1990, arts. 42 e 71, quando aplicáveis). Alinhar controles com jurídico e privacidade."
        ]
      },
      {
        "title": "Insight estratégico da semana",
        "paragraphs": [
          "A vantagem competitiva pode estar menos no agente que melhor conversa e mais na estrutura que controla, avalia e direciona decisões. O conhecimento dos negociadores pode orientar políticas, testes e critérios de qualidade reutilizáveis; qualidade torna-se parte da construção da negociação, não apenas auditoria posterior."
        ]
      },
      {
        "title": "Nota editorial",
        "paragraphs": [
          "Esta edição privilegia evidências acadêmicas; não inclui novos cases brasileiros por falta de fontes primárias inéditas suficientemente verificáveis na pesquisa. Referências de 2020 e 2025 são históricas, não notícias da semana. Os ganhos de pilotos propostos são hipóteses; resultados dos estudos não são comparáveis entre si nem universalizáveis."
        ]
      }
    ]
  }
];
