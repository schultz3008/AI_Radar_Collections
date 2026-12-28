/* Campos opcionais: preservam compatibilidade com edições anteriores e futuras. */
window.RADAR_EVIDENCE = {
  types: {
    'Estudo independente': {title:'Estudo independente',level:'Pesquisa',hint:'Avalia uma pergunta com método explícito; confira o desenho e o contexto.'},
    'Preprint': {title:'Pesquisa em revisão',level:'Pesquisa preliminar',hint:'Estudo ainda não revisado por pares; não trate como validação definitiva.'},
    'Pesquisa regulatória': {title:'Pesquisa de órgão regulador',level:'Pesquisa regulatória',hint:'Boa referência de riscos e controles; não mede retorno financeiro.'},
    'Pesquisa com parceria comercial': {title:'Pesquisa com parceria comercial',level:'Pesquisa com parceiro',hint:'Pode ter método estruturado; considere o vínculo comercial e a aplicabilidade.'},
    'Case comercial': {title:'Resultado divulgado por empresa',level:'Relato comercial',hint:'Útil como exemplo; não prova ganho causado pela IA sem comparação adequada.'},
    'Relatório comercial': {title:'Relatório de empresa',level:'Relato comercial',hint:'Dados ou análises divulgados pela própria empresa; confirme a metodologia.'},
    'Anúncio estratégico': {title:'Anúncio de mercado',level:'Anúncio',hint:'Indica movimento de mercado, não resultado de cobrança já comprovado.'}
  },
  explain(c){
    const x=c[10]||{}, t=this.types[c[2]]||{title:c[2],level:'Método não classificado',hint:'Confira a fonte e a metodologia antes de usar.'};
    return {title:t.title,level:t.level,hint:t.hint,canal:x.canal||'Não informado nesta ficha',fase:x.fase||'Não informada nesta ficha',aging:x.aging||'Não informado nesta ficha',periodo:x.periodo||'Não informado nesta ficha',amostra:x.amostra||'Não informada nesta ficha',metodo:x.metodo||x.methodology||'Consulte a referência original e as limitações.',indicador:x.indicador||c[5],acao:x.acao||(c[2]==='Anúncio estratégico'?'Acompanhar resultados':'Avaliar antes de testar')};
  }
};
