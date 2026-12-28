# AI_Radar_Collections · Radar IA em Cobrança

Painel estático (HTML, CSS e JavaScript), sem dependências externas, chaves ou backend. Inclui 3 edições de dezembro de 2026 e 20 referências reunidas a partir do histórico recuperável. **Não é a transcrição integral das edições originais.** Links de referência foram localizados durante a consolidação; os casos e hipóteses foram reescritos para visualização. Revise antes de publicar.

## Publicação no GitHub + Cloudflare Pages

1. Crie um repositório no GitHub, de preferência privado durante a revisão.
2. Extraia o ZIP e coloque os arquivos `index.html`, `data.js`, `evidence.js`, `build-static.cjs`, `validate.cjs` e `README.md` na raiz do repositório.
3. Envie os arquivos para a branch `main` pelo GitHub ou:
   ```bash
   git init
   git add index.html data.js validate.cjs README.md
   git commit -m "Publica Radar IA em Cobrança"
   git branch -M main
   git remote add origin URL_DO_SEU_REPOSITORIO
   git push -u origin main
   ```
4. Na Cloudflare, crie um projeto **Pages** conectado ao repositório GitHub. Autorize somente o repositório escolhido.
5. Selecione a branch de produção `main` e framework preset None. Comando de build: `exit 0` (ou deixe em branco); diretório de saída: `.` (raiz do repositório).
6. Inicie o deploy. Confira o endereço `pages.dev` gerado. Cada novo push à branch de produção atualiza o site.

Consulte a documentação oficial para os nomes de menus e configurações: https://developers.cloudflare.com/pages/get-started/git-integration/

## Atualizar com uma nova edição

Em `data.js`, adicione um objeto ao array `window.RADAR` conforme o esquema das edições anteriores. Use um ID inteiro único, título, data, resumo, experimento, carteira, desenho, KPIs, guardrails e array de cases. Cada case segue esta ordem: nome, região, tipo de evidência, tema, valor, rótulo, descrição, limitações, aplicação, link HTTPS. O painel gera a lista de edições automaticamente. A entrada mostra apenas a lista; ao escolher uma edição, a leitura exibe somente o resumo, os casos ou a aplicação daquela edição. A pesquisa consolidada e o simulador são páginas separadas. Os links #3, #3/casos, #3/aplicar, #biblioteca e #simulador mantêm a navegação por hash e suportam o botão Voltar do navegador. Após qualquer mudança no data.js, execute `node build-static.cjs` para atualizar o HTML pre-renderizado com todos os dados (a biblioteca continua legível sem JavaScript). Depois, execute `node validate.cjs` e faça commit dos arquivos `data.js` e `index.html` juntos. Nunca publique dados novos sem regenerar o arquivo estático. Os gráficos/destaques específicos das três primeiras edições são definidos em `index.html`. Para novas edições, inclua opcionalmente `highlights` (até quatro arrays [valor, rótulo, contexto]), `charts` (objetos {title, rows: [[rótulo, número, valor formatado, classe opcional base/hyp]], max, foot}), `sections` (objetos {title, paragraphs: [texto...]}) e um 11º elemento opcional em cada case: {methodology, sources: [{label, url}], canal, canais (array de canais para combinar filtros), fase, aging, periodo, amostra, metodo, indicador, acao}. As novas abas exibem automaticamente esses elementos. Os novos campos são opcionais e a interface explicita “Não informado nesta ficha” quando ausentes. Preencha somente o que a fonte sustenta; não invente canal, faixa, amostra, período ou causalidade. Preserve a distinção de dinheiro recebido, acordos negociados, metas e relatos. A função evidence.js define os textos de orientação por tipo de fonte para a biblioteca e o arquivo estático; não é uma classificação quantitativa de confiabilidade.

A atualização semanal é solicitada à automação Radar IA em Cobrança do ChatGPT. Ela deve consultar o estado atual de `main`, acrescentar a nova edição sem reescrever o histórico, validar o esquema e realizar commit diretamente nessa branch. Se o acesso ou a validação falhar, reportar o erro sem afirmar que a publicação ocorreu. O repositório não utiliza GitHub Actions nem armazena credenciais.

Teste local: `node build-static.cjs && node validate.cjs` (Node.js, sem dependências).

Site oficial: https://radar.caioschultz.com.br/ · Contato: https://www.linkedin.com/in/caioschultz/

## Privacidade e metodologia

O site é estático: os cálculos ocorrem no navegador. Não há coleta de dados, login ou analytics implementados. Um projeto Pages pode ficar público mesmo com repositório privado; revise o conteúdo e utilize controles de acesso do seu ambiente, se necessário. Não publique dados de clientes, métricas internas ou informações confidenciais. O simulador usa valores fictícios e não faz previsão de performance. É possível incluir implantação e custo mensal adicional; use períodos equivalentes e não duplique custos já lançados na redução percentual. O retorno simples em meses é calculado apenas com incremento líquido mensal positivo.

Descreva fontes e metodologia em cada edição; não trate volume negociado como arrecadação ou case comercial como experimento causal.
