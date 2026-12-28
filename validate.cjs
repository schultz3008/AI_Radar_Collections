const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname,file),'utf8');
const elements = new Map();
const defaults = {balance:'1000000',rate:'10',cost:'20000',lift:'5',saving:'15',setup:'0',ongoing:'0'};
function get(id) {
  if (!elements.has(id)) elements.set(id,{value:defaults[id]||'',innerHTML:'',textContent:'',insertAdjacentHTML(_,s){this.innerHTML+=s},setAttribute(){},addEventListener(){},querySelector(){return null}});
  return elements.get(id);
}
const ctx = vm.createContext({window:{},document:{getElementById:get,querySelectorAll(){return[]}},history:{replaceState(){}},location:{hash:''},URL,Intl});
const run = code => vm.runInContext(code,ctx,{timeout:3000});
run(read('data.js'));
run(read('evidence.js'));
const editions=ctx.window.RADAR;
assert.ok(Array.isArray(editions)&&editions.length>=3);
const ids = editions.map(e=>e.id);
assert.equal(new Set(ids).size,ids.length);
assert.ok(ids.every((id,i)=>Number.isInteger(id)&&id>0&&(i===0||id>ids[i-1])));
for(const e of editions){
  for(const k of ['date','title','summary','project','portfolio','design','guardrails']) assert.ok(typeof e[k]==='string'&&e[k].trim(), 'Missing '+k+' in '+e.id);
  assert.match(e.date,/^\d{2}\/\d{2}\/\d{4}$/);
  assert.ok(Array.isArray(e.kpis)&&e.kpis.length>0);
  assert.ok(Array.isArray(e.cases)&&e.cases.length>0);
  for(const c of e.cases){
    assert.ok(Array.isArray(c)&&c.length>=10);
    for(let i=0;i<10;i++) assert.ok(typeof c[i]==='string'&&c[i].trim(),'Invalid case '+e.id+' '+i);
    assert.ok(['Brasil','Internacional'].includes(c[1]));
    assert.ok(['Recuperação','Eficiência','Experiência','Qualidade','Governança'].includes(c[3]));
    assert.equal(new URL(c[9]).protocol,'https:');
    for(const source of c[10]?.sources||[]) assert.equal(new URL(source.url).protocol,'https:');
  }
  for(const chart of e.charts||[]) {
    assert.ok(chart.title&&chart.foot&&Number.isFinite(chart.max)&&chart.max>0);
    assert.ok(chart.rows.every(row=>Number.isFinite(row[1])&&row[1]>=0&&row[1]<=chart.max));
  }
}
const html=read('index.html');
const staticArchive=html.match(/<!-- STATIC_ARCHIVE_START -->([\s\S]*?)<!-- STATIC_ARCHIVE_END -->/);
assert.ok(staticArchive,'Biblioteca estática ausente');
assert.equal((staticArchive[1].match(/class="static-issue"/g)||[]).length,editions.length,'Arquivo estático desatualizado: rode node build-static.cjs');
assert.equal((staticArchive[1].match(/class="case"/g)||[]).length,editions.reduce((n,e)=>n+e.cases.length,0));
assert.match(staticArchive[1],/R\$ 88\.000/);
assert.ok(html.indexOf('<meta name="description"') < html.indexOf('</head>'));
const code=html.match(/<script>\n([\s\S]*?)<\/script>/)[1];
run(code);
const count=()=> (get('cards').innerHTML.match(/class="case"/g)||[]).length;
for(const e of editions){run('setActive('+e.id+')');assert.equal(count(),e.cases.length);}
run('setActive(0)');
const total=editions.reduce((sum,e)=>sum+e.cases.length,0);
assert.equal(count(),total);
get('search').value='__no_such_case__';run('renderCards()');assert.equal(count(),0);
get('search').value='';get('region').value='Brasil';run('renderCards()');
assert.equal(count(),editions.flatMap(e=>e.cases).filter(c=>c[1]==='Brasil').length);
assert.match(get('results').innerHTML,/88\.000/);
const route=hash=>JSON.parse(JSON.stringify(run('parseRoute('+JSON.stringify(hash)+')')));
assert.deepEqual(route(''),{view:'home',active:0,part:'resumo'});
assert.deepEqual(route('#biblioteca'),{view:'reading',active:0,part:'casos'});
assert.deepEqual(route('#simulador'),{view:'sim',active:0,part:'resumo'});
for(const e of editions){
  assert.deepEqual(route('#'+e.id),{view:'reading',active:e.id,part:'resumo'});
  assert.deepEqual(route('#'+e.id+'/casos'),{view:'reading',active:e.id,part:'casos'});
  assert.deepEqual(route('#'+e.id+'/aplicar'),{view:'reading',active:e.id,part:'aplicar'});
}
assert.match(get('tabs').innerHTML,/MAIS RECENTE/);
assert.ok(get('tabs').innerHTML.indexOf('data-route="'+editions.at(-1).id+'"')<get('tabs').innerHTML.indexOf('data-route="'+editions[0].id+'"'));

get('region').value=''; get('theme').value='Recuperação';run('renderCards()');
assert.equal(count(),editions.flatMap(e=>e.cases).filter(c=>c[3]==='Recuperação').length);
assert.match(get('goal-plan').innerHTML,/dinheiro recebido/);
assert.equal(get('visuals').innerHTML,'');assert.equal(get('applications').innerHTML,'');
get('theme').value=''; get('channel').value='WhatsApp';run('renderCards()');
assert.equal(count(),editions.flatMap(e=>e.cases).filter(c=>(c[10]?.canais||[c[10]?.canal]).includes('WhatsApp')).length);
get('channel').value='';get('aging').value='5–15 dias';run('renderCards()');assert.equal(count(),1);
get('aging').value='';get('search').value='pagamento';run('renderCards()');assert.ok(count()>0);
run('setActive(0)');assert.equal(count(),total);
assert.match(get('cards').innerHTML,/Cuidado ao interpretar/);assert.match(get('cards').innerHTML,/Faixa de atraso/);
get('lift').value='-2';run('simulate()');assert.match(get('results').innerHTML,/81\.000/);
get('lift').value='5';get('setup').value='12000'; get('ongoing').value='2000';run('simulate()');
assert.match(get('results').innerHTML,/86\.000/);assert.match(get('results').innerHTML,/2 meses/);
get('ongoing').value='9000';run('simulate()');assert.match(get('results').innerHTML,/Sem retorno neste cenário/);
get('setup').value='0';get('ongoing').value='0';
get('saving').value='101';run('simulate()');assert.match(get('results').textContent,/Revise/);
// Validate the view switches and the selected edition in the actual JS logic.
for(const el of elements.values())el.querySelector=()=>null;
ctx.document.documentElement={dataset:{},classList:{add(){}}};ctx.window.scrollTo=()=>{};
function go(hash){ctx.location.hash=hash;run('showRoute()');}
go('');assert.equal(get('home-view').hidden,false);assert.equal(get('reading-view').hidden,true);assert.equal(get('sim-view').hidden,true);
for(const e of editions){
 go('#'+e.id);assert.equal(get('home-view').hidden,true);assert.equal(get('reading-view').hidden,false);assert.equal(get('summary-view').hidden,false);assert.equal(get('cases-view').hidden,true);assert.equal(get('practice-view').hidden,true);assert.ok(get('reading-title').innerHTML.includes(e.title));
 go('#'+e.id+'/casos');assert.equal(get('summary-view').hidden,true);assert.equal(get('cases-view').hidden,false);assert.equal(get('practice-view').hidden,true);assert.equal(count(),e.cases.length);
 go('#'+e.id+'/aplicar');assert.equal(get('cases-view').hidden,true);assert.equal(get('practice-view').hidden,false);assert.ok(get('applications').innerHTML.includes(e.project));
}
go('#biblioteca');assert.equal(get('cases-view').hidden,false);assert.equal(count(),total);
go('#simulador');assert.equal(get('home-view').hidden,true);assert.equal(get('reading-view').hidden,true);assert.equal(get('sim-view').hidden,false);
go('#edicoes');assert.equal(get('home-view').hidden,false);assert.equal(get('reading-view').hidden,true);
console.log('OK: '+editions.length+' edições, '+total+' referências; abas, busca, filtros, simulador e esquema de dados.');
