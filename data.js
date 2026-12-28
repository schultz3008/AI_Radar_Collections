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
  }
];
