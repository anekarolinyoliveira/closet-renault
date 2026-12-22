// Lógica da vitrine = a MESMA do site oficial (site/vitrine.html), portada para cá.
// Diferenças (só movimento, nada de estética):
//  · rolagem suave com Lenis (no lugar da rolagem feita à mão)
//  · abertura premium com GSAP: Ana sobe de baixo e assenta, letras do título sobem uma a uma, o resto entra em sequência
//  · colagem, título da vitrine e catálogo entram com GSAP ao rolar; janela do look com peças em sequência
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export function startVitrine() {
let LOOKS = window.CLOSET_LOOKS || [], RACKS = window.CLOSET_RACKS || [];
let byId = Object.fromEntries(LOOKS.map(l=>[l.id,l]));
const $ = id=>document.getElementById(id);
const root = document.documentElement;
root.classList.add('js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const phone = ()=>innerWidth <= 820;
const U = ()=> phone() ? innerWidth/390 : Math.min(innerWidth/1440, innerHeight/956);
const fotoAny = id => (byId[id] && byId[id].fotoUrl) || (byId[id] && byId[id].limpa ? `/destaque/${id}.jpg` : `/fotos/${id}.jpg`);  // 20/12: com versão limpa (sem play/defeito), usa ela em todo lugar
const foto = id => (byId[id] && byId[id].fotoUrl) || `/destaque/${id}.jpg`;
const modSrc = f => f.includes('/') ? f : `/modelo_loja/${f}`;
const capa = id => { const l = byId[id]; if (l && l.modelo && !l.capaAna) return modSrc(l.modelo[0]); return (l && l.capaAna && !l.limpa) ? fotoAny(id) : foto(id); };  // capaAna: foto da Ana na capa, loja só dentro (2026-12-08)
const cleanups = [];
const on = (t, ev, fn, opt)=>{ t.addEventListener(ev, fn, opt); cleanups.push(()=>t.removeEventListener(ev, fn, opt)); };

/* ---------- Lenis (rolagem suave) ---------- */
let lenis = null;
if(!reduce){
  lenis = new Lenis({ lerp: 0.09, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = t=>lenis.raf(t*1000);
  gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
  cleanups.push(()=>{ gsap.ticker.remove(tick); lenis.destroy(); });
}
const goTo = id=>{ const el = $(id); if(lenis) lenis.scrollTo(el, { duration: 1.4 }); else el.scrollIntoView(); };

/* ---------- picks (iguais ao oficial) ---------- */
const ART = 'DgbU5mFEffg';
const PICK = { cc:ART, vcard:ART, avs:['DcO20iakf0b','DeiZostkYF6','DdOnlnyDbPG'],
  mq:[{foto:'campari', video:'/previa_fotos/campari_ana_largo.mp4', poster:'/previa_fotos/campari_ana_largo.jpg', id:'Dgdu6f6Eafc', name:'Ana Paula Renault para Campari', styl:[['Julia Gimenez','juuliagimenez'],['Manoela Muniz','manumuniz__']]}] };  // stylists pedidas 2026-12-09
const bg = (el,src)=>{ el.style.backgroundImage = `url("${src}")`; };
$('cl').style.background = 'url("colagem/blazer_costas.jpg") 50% 45%/cover no-repeat'; $('cr').style.background = 'url("colagem/ana_blazer_feito.jpg") 50% 20%/cover no-repeat';
bg($('vcard'), capa(PICK.vcard)); $('vcard').style.backgroundPosition = '50% 28%';
$('vcardT').textContent = 'Artemisi Gallery · veja na Ana →';
[...$('avs').children].forEach((i,k)=>bg(i, foto(PICK.avs[k])));
$('vcard').dataset.id=PICK.vcard;
$('mcard').innerHTML = PICK.mq.map((m,k)=>`<div class="look cutlook${m.foto?' fotolook':''}${k?'':' on'}" style="background-image:url('${m.foto?`lilas/${m.foto}.webp`:`recorte/${m.cut}.webp`}')${m.size?`;background-size:${m.size};background-position:50% 88%`:''}"></div>`).join('') +
  (PICK.mq[0].video ? `<video class="mvid" src="${PICK.mq[0].video}" poster="${PICK.mq[0].poster}" muted loop playsinline autoplay preload="auto" aria-label="Trecho da propaganda da Campari com a Ana Paula"></video>` : '') +
  `<div class="arch"></div><div class="mhead"><span class="lvl hu" id="lvl">${PICK.mq[0].video?'LANÇAMENTO':'NOVIDADE'}</span><h2 class="ttl lw" id="ttl"><span class="ln" id="t1"></span><span class="ln" id="t2"></span></h2></div><div class="mname" id="mname"></div>`;
/* prévia 20/12: vídeo quadrado da propaganda + foto do último look borrada ao fundo, no lugar das faixas "LOOKS DA ANA / PEÇA POR PEÇA" */
if(PICK.mq[0].video){ $('novos').classList.add('comvideo');  const fb=document.createElement('div'); fb.className='mq-bg'; fb.style.backgroundImage=`url('${fotoAny(PICK.mq[0].id)}')`; $('mqP').prepend(fb); }

/* ---------- stencil + letras (iguais ao oficial) ---------- */
const CUT = {W:[90,50],O:[90,50],R:[90,29],K:[90,27],U:[90,50],T:[180,21],F:[90,29],E:[90,29],S:[90,50],H:[90,29],I:[180,52],Y:[180,50],N:[90,29],X:[180,50],C:[90,52],A:[180,62],
  L:[90,29],M:[90,50],V:[90,50],D:[90,29],P:[90,29],B:[90,29],G:[90,52],'Ç':[90,52],'Ã':[180,62],'Á':[180,62],'É':[90,29]};
function letters(text, stencil){
  return [...text].map(c=>{
    if(c===' ') return stencil ? '<span class="sp"></span>' : '<span class="ch"> </span>';
    const cut = stencil && CUT[c.toUpperCase()];
    return cut ? `<span class="ch st" style="--d:${cut[0]}deg;--p:${cut[1]}%">${c}</span>` : `<span class="ch">${c}</span>`;
  }).join('');
}
$('l1').innerHTML = letters('Permita-se ser mal vista,');
$('l2').innerHTML = letters('nunca mal ') + `<span class="thin">${letters('vestida.')}</span>`;
/* abertura (prévia 19/12): números reais e faixa com as lojas, tirados dos próprios looks */
function abertura(){
  const L = window.CLOSET_LOOKS || []; const lojas = {}; let n = 0;
  L.forEach(l=>(l.pieces||[]).forEach(p=>{ n++; if(p.loja) lojas[p.loja]=(lojas[p.loja]||0)+1; }));
  $('hNum').innerHTML = `${L.length} LOOKS<i></i>${n} PEÇAS<i></i>${Object.keys(lojas).length} LOJAS`;
}
abertura();
$('t1').innerHTML = letters('TODO LOOK COM');
$('t2').innerHTML = `<span class="thin">${letters('LINK', true)}</span>${letters(' DA LOJA')}`;
const rep = (t,n)=>Array.from({length:n},()=>letters(t,true)+'<span class="sp"></span>').join('');
$('rowA').innerHTML = rep('LOOKS DA ANA', 6); $('rowB').innerHTML = rep('PEÇA POR PEÇA', 6);

/* ---------- letras sobem (premium) ---------- */
function rise(line, each, delay, ease='power3.out'){
  const chs = line.querySelectorAll('.ch');
  return gsap.fromTo(chs, { yPercent: 105, opacity: 0, clipPath: 'none' }, { yPercent: 0, opacity: 1, duration: .75, ease, stagger: each, delay });
}

/* ---------- abertura (premium) ---------- */
const failsafe = setTimeout(()=>root.classList.add('done'), 6000);
function heroIntro(){
  clearTimeout(failsafe);
  if(reduce){ root.classList.add('done'); return; }
  const tl = gsap.timeline({ onComplete: ()=>root.classList.add('done') });
  tl.fromTo('.nav', { y: -14, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: 'power3.out', stagger: .08 }, 0);
  // Ana: revelada de baixo para cima, grande, e assenta devagar
  tl.fromTo('#ana', { clipPath: 'inset(100% 0% 0% 0%)', scale: phone()?1.3:1.4, yPercent: 5 },
    { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, yPercent: 0, duration: 1.8, ease: 'expo.out', clearProps: 'transform,clipPath' }, .1);
  tl.fromTo('.rays', { opacity: 0, scale: .85, transformOrigin: '50% 66%' }, { opacity: 1, scale: 1, duration: 1.4, ease: 'power2.out' }, .7);
  tl.add(rise($('l1'), .022, 0), .75);
  tl.add(rise($('l2'), .04, 0, 'back.out(1.7)'), .9);
  tl.fromTo('.ctas', { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: 'power3.out' }, 1.35);
  tl.fromTo(['.hinfo', '.hcap'], { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: .9, ease: 'power3.out', stagger: .1 }, 1.45);
  // detalhe do original: apaga "VESTIDA!" até "VES" e digita de novo
  tl.call(()=>{
    const word = [...$('l2').querySelectorAll('.thin .ch')]; const keep = 3; let k = word.length-1;
    const back = setInterval(()=>{ if(k < keep){ clearInterval(back); setTimeout(()=>{ let j=keep; const fw=setInterval(()=>{ if(j>=word.length){ clearInterval(fw); return; } word[j++].style.visibility=''; },50); },450); return; } word[k--].style.visibility='hidden'; },45);
  }, null, 2.6);
  // ao rolar, a Ana desce um pouco (profundidade)
  gsap.to('#ana', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: true } });
}

/* ---------- colagem e vitrine entram ao rolar (premium) ---------- */
function scrollReveals(){
  if(reduce){ $('ccLay').style.opacity = 1; root.classList.add('done'); return; }
  const col = gsap.timeline({ scrollTrigger: { trigger: '#looks', start: 'top 70%', once: true } });
  col.fromTo('#ccLay', { opacity: 0, clipPath: 'inset(100% 0% 0% 0%)', scale: 1.12 }, { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.3, ease: 'expo.out' }, 0);
  col.fromTo(['#cl', '#cr'], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: .12 }, .15);
  col.fromTo('#word', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' }, .2);
  col.fromTo('.para, .wpart', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', stagger: .1 }, .35);
  // laterais em profundidades diferentes enquanto rola
  gsap.fromTo('#cl', { yPercent: 8 }, { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '#looks', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('#cr', { yPercent: -6 }, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '#looks', start: 'top bottom', end: 'bottom top', scrub: true } });

  const mq = gsap.timeline({ scrollTrigger: { trigger: '#novos', start: 'top 60%', once: true }, onComplete: ()=>{ driftOn = true; root.classList.add('done'); } });
  mq.fromTo('#lvl', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .5, ease: 'power2.out' }, 0);
  mq.add(rise($('t1'), .02, 0), .1);
  mq.add(rise($('t2'), .035, 0, 'back.out(1.7)'), .25);

  gsap.fromTo('.cat .v-head, .tiras, .todas', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', stagger: .1, scrollTrigger: { trigger: '#todos', start: 'top 80%', once: true } });
}

/* ---------- vitrine: faixas seguem a rolagem (+ deriva), igual ao oficial ---------- */
let driftOn=false, drift=0, lastT=performance.now(), raf=0;
let mi = 0;
function setMname(){ const m = PICK.mq[mi]; $('mname').innerHTML = esc(m.name || '') + (m.styl ? `<span class="mstyl">Stylists: ${m.styl.map(([n,ig])=>`<a href="https://www.instagram.com/${ig}/" target="_blank" rel="noopener">${esc(n)}</a>`).join(' e ')}</span>` : ''); $('mcard').dataset.id = m.id || ''; }
setMname();
function rows(now){
  const dt = now - lastT; lastT = now; if(driftOn) drift += .05*U()*dt;
  const top = $('novos').getBoundingClientRect().top;
  const d = -top*.45 + drift, u = U(), o = -6*u;
  const a = $('rowA'), b = $('rowB');
  const wa = a.scrollWidth/6, wb = b.scrollWidth/6;
  const m = (x,w)=>((x % w)+w)%w;
  a.style.transform = `translate3d(${m(d,wa) - wa + o}px,0,0)`;
  b.style.transform = `translate3d(${o - m(d,wb)}px,0,0)`;
  raf = requestAnimationFrame(rows);
}

/* ---------- RENAULT vazado do tamanho certo ---------- */
function fitWord(){
  const w = $('word'); w.style.letterSpacing = '0px';
  const want = (phone() ? 340 : 1384) * U(); const nat = w.getBoundingClientRect().width;
  w.style.letterSpacing = ((want - nat)/6) + 'px';
}

/* ---------- vitrine por peça (PRÉVIA 2026-12-19) ----------
   Tiras com foto (modelo: site da Dra. Mariana) → cada tira abre a página daquele tipo de peça.
   "Todas as peças" = lista da Ane (roupas por subcategoria, calçados, acessórios). "Looks da Ana" = TV, eventos, campanhas. */
const norm = t => (t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const slug = t => norm(t).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
/* classificação: a primeira que bate vence (por isso a ordem importa) */
const TIPOS = [
  ['Pijamas', /^pijama|^camisola|conjunto ana paula/],
  ['Macacões', /macacao/],
  ['Conjuntos', /^conjunto|biquini|calcinha|pixie/],
  ['Vestidos', /vestido/],
  ['Bonés', /bone|chapeu|viseira|bucket|trucker/],
  ['Blazers', /blazer/],
  ['Jaquetas e casacos', /jaqueta|jacket|trench|casaco|quimono|kimono|robe|colete|sobretudo|cardig|moletom/],
  ['Camisetas', /camiset/],
  ['Blusas', /camisa\b|polo/],  // camisas entram em "Blusas e camisas" (pedido da Ane, 20/12)
  ['Blusas', /blusa|tricot|cacharrel/],
  ['Regatas e tops', /regata|\btop\b|cropped|body/],
  ['Calças', /calca|jeans|legging|bootcut/],
  ['Shorts e saias', /saia|short|bermuda/],
  ['Calçados', /sandalia|sapato|tenis|bota|boot|scarpin|\bmules?\b|cilibrina|chinelo|salto|sapatilha|rasteir|mocassim|slingback|louloux/],
  ['Bolsas', /bolsa/],
  ['Joias', /brinco|colar|anel|broche|bracelete|pulseira|choker|joia|gargantilha|amuleto|mix iansa/],
  ['Óculos, cintos e lenços', /oculos|cinto|lenco|bandana|cachecol|relogio|tiara|presilha|gravata/],
];
const tipoDe = p => { const t = norm(p.peca + ' ' + p.loja); const hit = TIPOS.find(([,r])=>r.test(norm(p.peca))) || TIPOS.find(([,r])=>r.test(t)); return hit ? hit[0] : 'Outros'; };
/* página 1 = as 6 tiras de antes (mesmas fotos); a seta mostra as outras peças */
const TIRAS_DEF = [
  { nome:'Vestidos', tipos:['Vestidos'], foto:'DgbU5mFEffg', desc:'Do tapete vermelho do TikTok Awards ao dia a dia.' },
  { nome:'Calças', tipos:['Calças'], foto:'DbtCJBzkVkN', desc:'Alfaiataria, jeans, wide leg e boca de sino.' },
  { nome:'Blusas e camisas', tipos:['Blusas','Camisetas','Regatas e tops'], foto:'DYs1rS_xQqt', img:'/fotos/DfIdELWj6TS.jpg', desc:'Blusas, camisas, camisetas, regatas e tops.' },
  { nome:'Blazers e casacos', tipos:['Blazers','Jaquetas e casacos'], foto:'DZBGYI0kfIb', desc:'Alfaiataria, jaquetas, trench coats, quimonos e moletons.' },
  { nome:'Calçados', tipos:['Calçados'], img:'/fotos/DbLzfGQEUk6_2.jpg', pos:'50% 60%', foto:'DZ3sNL8kc7e', desc:'Scarpins, botas, sandálias, mules e tênis.' },
  { nome:'Acessórios', fora:true, tipos:['Bonés','Joias','Bolsas','Óculos, cintos e lenços'], foto:'DckQ8TtEbtF', desc:'Bonés, brincos, colares, bolsas, óculos e cintos.' },
  { nome:'Camisetas', tipos:['Camisetas'], foto:'Dd2DZxPDyop', img:'/fotos/Dd2DZxPDyop.jpg', pos:'50% 35%', desc:'As estampadas que viraram assunto.' },
  { nome:'Regatas e tops', tipos:['Regatas e tops'], foto:'DdKl8EdgGrp', desc:'Regatas, croppeds e bodies.' },
  { nome:'Shorts e saias', tipos:['Shorts e saias'], foto:'Dc1uLi6Ea8i', desc:'Shorts de alfaiataria, bermudas e saias.' },
  { nome:'Macacões', tipos:['Macacões'], foto:'loja-fitlegs-princess', desc:'Os macacões que ela usou na casa.' },
  { nome:'Conjuntos', tipos:['Conjuntos'], foto:'Dd3qBZcEWgY', desc:'Conjuntos bordados e moda praia.' },
  { nome:'Jaquetas e casacos', tipos:['Jaquetas e casacos'], foto:'Df2F1hjkZge', desc:'Trench coats, couro, quimonos e moletons.' },
  { nome:'Pijamas', tipos:['Pijamas'], foto:'DeiHJhTEZfW', desc:'Cetim e conforto para ficar em casa.' },
  { nome:'Bonés', tipos:['Bonés'], foto:'Dc9sNBLEdDO', desc:'Os bonés com frase que ela adora.' },
  { nome:'Joias', tipos:['Joias'], foto:'DcEc_Uzkbyi', img:'/previa_fotos/anel-camafeu.jpg', pos:'45% 45%', desc:'Brincos, colares, pulseiras e broches.' },
  { nome:'Bolsas', tipos:['Bolsas'], foto:'DcpKVbfgLUZ', desc:'Bolsas do dia a dia e de festa.', pos:'80% 88%' },
  { nome:'Óculos, cintos e lenços', tipos:['Óculos, cintos e lenços'], foto:'DeiZostkYF6', img:'/previa_fotos/oculos-preto.jpg', pos:'50% 40%', desc:'Os detalhes que fecham o look.' },
];
/* ---------- pagina_inicial.js: o que a Ane muda sozinha (20/12). Se algo estiver errado lá, fica o padrão daqui. ---------- */
const CI = (window.CLOSET_INICIAL && typeof window.CLOSET_INICIAL==='object') ? window.CLOSET_INICIAL : {};
const TIPO_ALIAS = { 'blusas e camisas':'Blusas', 'camisas':'Blusas', 'blusa':'Blusas', 'camisa':'Blusas' };
const tipoCI = t => { const n = norm(t).trim(); const a = TIPO_ALIAS[n]; if(a) return a; const hit = TIPOS.find(([nm])=>norm(nm)===n); return hit ? hit[0] : String(t||''); };
const ehCaminho = f => typeof f==='string' && (f[0]==='/' || /^https?:/.test(f));
const fotoCI = (f, look) => ehCaminho(f) ? f : (f ? fotoAny(String(f).trim()) : (look ? fotoAny(look) : ''));
const lista = (v, def) => Array.isArray(v) && v.length ? v : def;
const TIRAS = (()=>{ try{
  const v = lista(CI.encontre, null); if(!v) return TIRAS_DEF;
  const t = v.filter(x=>x && x.nome && Array.isArray(x.tipos) && x.tipos.length).map(x=>{
    const o = { nome:String(x.nome), tipos:x.tipos.map(tipoCI), desc:String(x.texto||'') };
    if(ehCaminho(x.foto)) o.img = x.foto; else o.foto = String(x.foto||'').trim();
    if(x.posicao) o.pos = String(x.posicao); return o; });
  if(!t.length) return TIRAS_DEF;
  if(!t.some(x=>slug(x.nome)==='acessorios')) t.push(TIRAS_DEF.find(x=>x.nome==='Acessórios'));
  return t;
} catch(e){ console.warn('pagina_inicial.js (Encontre a peça):', e); return TIRAS_DEF; } })();
const GRUPOS = TIRAS.filter(g=>g.tipos.length>1);
/* a lista da Ane (botões "Todas as peças") */
const ROT = { 'Blusas':'Blusas e camisas' }; const rot = t => ROT[t] || t;
const TODAS = ['Blusas','Camisetas','Regatas e tops','Calças','Shorts e saias','Vestidos','Macacões','Conjuntos','Blazers','Jaquetas e casacos','Pijamas','Calçados','Bonés','Joias','Bolsas','Óculos, cintos e lenços'];
const n2 = i => String(i+1).padStart(2,'0');
/* Looks da Ana: RASCUNHO pelo título do look — a Ane confere e corrige */
const OCASIOES_DEF = [
  { nome:'Programas de TV', s:'tv', ids:['DcbcYlpkfCD','DYs1rS_xQqt','Dd3qBZcEWgY'] },
  { nome:'Eventos e premiações', s:'eventos', ids:['DgbU5mFEffg','Dgig04bH3Q9','DdAF9y2gHfI','DdOnlnyDbPG','DZBGYI0kfIb','Dcuf1WAETbg','DcEc_Uzkbyi','DbtCJBzkVkN','Dci2G_ykbBl'] },
  { nome:'Campanhas publicitárias', s:'campanhas', ids:['Dgdu6f6Eafc','DZ6ZcX0Ed_G','DdFX-eqkS5B'] },
];
const OCASIOES = (()=>{ try{
  const g = lista(CI.looksDaAna && CI.looksDaAna.grupos, null); if(!g) return OCASIOES_DEF;
  const o = g.filter(x=>x && x.nome && Array.isArray(x.looks)).map(x=>({ nome:String(x.nome), s:slug(x.endereco||x.nome), ids:x.looks.map(i=>String(i).trim()) }));
  return o.length ? o : OCASIOES_DEF;
} catch(e){ console.warn('pagina_inicial.js (Looks da Ana):', e); return OCASIOES_DEF; } })();
let PECAS = [], VIS = [];
function indexar(){
  if(byId['DaYJBX2Ebgg']) byId['DaYJBX2Ebgg'].fotoUrl = '/previa_fotos/vestido-assimetrico-renda.jpg';  // foto nova do vestido assimétrico (usuária, 19/12)
  const vis = new Set(RACKS.flatMap(r=>r.ids)); VIS = LOOKS.filter(l=>vis.has(l.id));
  const seen = new Map(); PECAS = [];
  VIS.forEach(l=>l.pieces.forEach(p=>{ const k = norm(p.peca+'|'+p.loja); if(seen.has(k)){ seen.get(k).looks.push(l.id); return; }
    const x = { p, look:l.id, looks:[l.id], tipo:tipoDe(p) }; seen.set(k, x); PECAS.push(x); }));
}
const pecasDe = tipos => PECAS.filter(x=>tipos.includes(x.tipo));
const nLooks = tipos => VIS.filter(l=>l.pieces.some(p=>tipos.includes(tipoDe(p)))).length;
const fotoLook = id => fotoAny(id);  // na página da peça, sempre a foto da Ana usando

function renderVitrine(){
  const tiras = TIRAS.filter(g=>!g.fora && pecasDe(g.tipos).length).map((g,i)=>{ const n = nLooks(g.tipos), np = pecasDe(g.tipos).length;
    return `<a class="tira" href="#peca-${slug(g.nome)}" draggable="false"><span class="tira-im" style="background-image:url('${g.img || fotoAny(g.foto)}')${g.pos?`;background-position:${g.pos}`:''}"></span><span class="tira-txt"><span class="n">${n2(i)}</span><b>${esc(g.nome)}</b><small>${np} ${np>1?'peças':'peça'} · ${n} ${n>1?'looks':'look'}</small><span class="d">${esc(g.desc)}</span><span class="tira-cta">VER ${esc(g.nome.split(',')[0].toUpperCase())} →</span></span></a>`; });
  const pgs = []; for(let i=0;i<tiras.length;i+=6) pgs.push(`<div class="tiras-pg">${tiras.slice(i,i+6).join('')}</div>`);
  if($('tiras')) $('tiras').innerHTML = pgs.join('');
  $('todasC').innerHTML = TODAS.filter(t=>pecasDe([t]).length).map(t=>`<a class="pillb" href="#peca-${slug(t)}">${esc(rot(t).toUpperCase())}</a>`).join('');
  $('laRows').innerHTML = OCASIOES.map((o,i)=>{ const ex = o.ids.map(id=>byId[id]).filter(Boolean).map(l=>l.title.replace(/^(Look - |Ana\/|Ana - |Ana na |Ana Paula Renault para )/,'').replace(/^Ana, /,'').replace(/ BR 26$/,'').replace(/ \(\d.*$/,''));
    return `<a class="la-row" href="#looks-da-ana-${o.s}"><span class="n">0${i+1}</span><span class="t"><b>${esc(o.nome)}</b><small>${esc([...new Map(ex.map(x=>[x.toLowerCase(), x])).values()].slice(0,3).join(', '))}</small></span><i>→</i></a>`; }).join('');
  const LA = CI.looksDaAna || {}, fg = (LA.fotoGrande && LA.fotoGrande.look) ? LA.fotoGrande : { look:'DdFX-eqkS5B', legenda:'Bioderma' };
  $('laPh').style.backgroundImage = `url('${fotoCI(fg.foto, fg.look)}')`; $('laPh').dataset.id = fg.look;
  if(fg.posicao) $('laPh').style.backgroundPosition = fg.posicao;
  if($('laLeg')) $('laLeg').textContent = fg.legenda || ''; $('laPh').setAttribute('aria-label', `Abrir o look ${fg.legenda||''}`.trim());
  if(LA.texto && $('laSub')) $('laSub').textContent = LA.texto;
  const al = byId[fg.look]; $('laN').textContent = al ? `${al.pieces.length} peças` : '';
  /* a foto grande passa sozinha pelos looks das categorias (pedido da Ane, 21/12): a cada 2 s troca com um esmaecer (era 4 s; Ane pediu 2 s em 22/12) */
  const ph = $('laPh'), slides = [{ u:fotoCI(fg.foto, fg.look), id:fg.look, leg:fg.legenda||'', pos:fg.posicao||'' }];
  const fora = new Set(lista(LA.foraDasFotos, []).map(String));
  OCASIOES.forEach(o=>o.ids.forEach(id=>{ const l = byId[id]; if(l && !fora.has(id) && !slides.some(x=>x.id===id)) slides.push({ u:fotoAny(id), id, leg:l.short.replace(/^(Look - |Ana\/|Ana - |Ana na |Ana Paula Renault para )/,'').replace(/^Ana, /,''), pos:'' }); }));
  if(slides.length > 1 && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)){
    const fade = document.createElement('span'); fade.className = 'la-fade'; ph.insertBefore(fade, ph.firstChild);
    let k = 0, pausa = false;
    ph.addEventListener('mouseenter', ()=>pausa = true); ph.addEventListener('mouseleave', ()=>pausa = false);
    const mostra = sl => { ph.style.backgroundImage = `url('${sl.u}')`; ph.style.backgroundPosition = sl.pos || ''; ph.dataset.id = sl.id;
      if($('laLeg')) $('laLeg').textContent = sl.leg; const l = byId[sl.id]; $('laN').textContent = l ? `${l.pieces.length} peças` : ''; ph.setAttribute('aria-label', `Abrir o look ${sl.leg}`.trim()); };
    setInterval(()=>{ if(pausa || document.hidden) return; const r = ph.getBoundingClientRect(); if(r.bottom < 0 || r.top > innerHeight) return;
      k = (k+1) % slides.length; const sl = slides[k], im = new Image();
      im.onload = ()=>{ if($('laLeg')) $('laLeg').textContent = sl.leg; { const l = byId[sl.id]; $('laN').textContent = l ? `${l.pieces.length} peças` : ''; }  // nome do look troca junto com a foto (Ane, 22/12)
        fade.style.transition = 'none'; fade.style.opacity = 0; fade.style.backgroundImage = `url('${sl.u}')`; fade.style.backgroundPosition = sl.pos || '';
        requestAnimationFrame(()=>requestAnimationFrame(()=>{ fade.style.transition = 'opacity .9s ease'; fade.style.opacity = 1; }));
        setTimeout(()=>{ mostra(sl); fade.style.transition = 'none'; fade.style.opacity = 0; }, 950); };
      im.src = sl.u; }, 2000);
  }
}

/* tiras: setas, arrastar com o mouse e "3 de 17" */
(function(){
  const el = $('tiras'); if(!el) return;
  const passo = ()=>{ if(innerWidth > 820) return el.clientWidth; const t = el.querySelector('.tira'); return t ? t.getBoundingClientRect().width + 10 : 300; };
  const upd = ()=>{ const max = el.scrollWidth - el.clientWidth - 2; $('tPrev').disabled = el.scrollLeft <= 2; $('tNext').disabled = el.scrollLeft >= max;
    const tiras = el.querySelectorAll('.tira'); if(!tiras.length){ $('tCont').textContent=''; return; }
    if(innerWidth > 820){ const pg = el.querySelectorAll('.tiras-pg'), at = Math.min(pg.length, Math.round(el.scrollLeft / el.clientWidth) + 1); $('tCont').textContent = `${at} de ${pg.length}`; }
    else { const w = tiras[0].getBoundingClientRect().width + 10, ult = Math.min(tiras.length, Math.round((el.scrollLeft + el.clientWidth) / w)); $('tCont').textContent = `${String(ult).padStart(2,'0')} / ${String(tiras.length).padStart(2,'0')}`; } };
  on($('tPrev'), 'click', ()=>el.scrollBy({ left:-passo(), behavior:'smooth' }));
  on($('tNext'), 'click', ()=>el.scrollBy({ left: passo(), behavior:'smooth' }));
  on(el, 'scroll', upd, { passive:true }); on(window, 'resize', upd);
  // roda do mouse/trackpad na horizontal (shift + roda também)
  on(el, 'wheel', e=>{ const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0); if(!dx) return; e.preventDefault(); e.stopPropagation(); el.scrollLeft += dx; }, { passive:false });
  // arrastar com o mouse (no celular o dedo já rola sozinho)
  let x0 = 0, s0 = 0, desc = false, moveu = false;
  on(el, 'pointerdown', e=>{ if(e.pointerType !== 'mouse' || e.button !== 0) return; desc = true; moveu = false; x0 = e.clientX; s0 = el.scrollLeft; });
  on(window, 'pointermove', e=>{ if(!desc) return; const dx = e.clientX - x0; if(Math.abs(dx) > 6){ moveu = true; el.classList.add('arrastando'); } if(moveu) el.scrollLeft = s0 - dx; });
  on(window, 'pointerup', ()=>{ if(!desc) return; desc = false; el.classList.remove('arrastando'); });
  on(el, 'click', e=>{ if(moveu){ e.preventDefault(); e.stopPropagation(); moveu = false; } }, true);
  window.__tirasUpd = upd;
})();

/* ---------- página (abre por cima da vitrine) ---------- */
let pgOpen = false, pgFiltro = null;
/* REGRA DA USUÁRIA: roupas e calçados SEMPRE com foto da Ana; foto de produto/modelo só nos acessórios.
   posts de marca com várias peças: cada modelo com a própria foto da Ana quando existe.
   p:1 = foto de produto (fundo branco), aparece inteira em vez de cortada. Peça sem foto própria usa a foto do post. */
const FOTO_PECA = {
  'macacao lycra princess preto':'/fotos/loja-fitlegs-princess.jpg',
  'macacao twist shiny secret garden sky':'/fotos/loja-fitlegs-twist.jpg',
  'conjunto ana paula rosa (pijama)':'/fotos/loja-damaria-rosa.jpg',
  'brinco lagosta':'/modelo_loja/loja-negalora-bbb.jpg',
  'mix iansa':'/modelo_loja/loja-negalora-bbb_2.jpg',
  'choker bandana':'/fotos/loja-negalora-bbb.jpg',
  'lenco sertao brasileiro (lenco sol)':'/fotos/loja-sertao-lenco.jpg',
  'lenco cavalo sandro':'/modelo_loja/loja-sertao-amuleto.jpg',
  'bone desarmar cores':'/fotos/loja-asaye-bone.jpg',
  'oculos magrin preto':{ u:'/previa_fotos/oculos-preto.jpg', pos:'50% 40%' },  // foto enviada pela usuária (19/12)
  'anel urania branco grande':{ u:'/previa_fotos/anel-camafeu.jpg', pos:'45% 45%' },  // foto enviada pela usuária (19/12)
  'vestido assimetrico com renda branco marfim':{ u:'/previa_fotos/vestido-assimetrico-renda.jpg', pos:'78% 30%' },  // foto enviada pela usuária (19/12)
  /* looks da Ana com várias peças do mesmo tipo: foto extra do post, foto da loja, ou a foto aproximada na peça */
  'brinco renault':'/modelo_loja/Dgig04bH3Q9.jpg',
  'bolsa mini bambole':'/fotos/DdAF9y2gHfI_2.jpg',
  'cinto faixa':'/fotos/DdAF9y2gHfI_3.jpg',
  'brincos colecao copihue':'/fotos/Dcuf1WAETbg_2.jpg',
  'colar mini casulo branco':['/modelo_loja/DbLzfGQEUk6.jpg',1],
  'sandalia martu lilas (r$ 1.988)':'/fotos/DbLzfGQEUk6_2.jpg',
};
const CANTO = {}, LINKS = {}, IG_PECA = {};
/* pagina_inicial.js → fotosDasPecas: a Ane escolhe a foto do cartão de cada peça (20/12). Vale por cima da lista acima. */
try { (Array.isArray(CI.fotosDasPecas) ? CI.fotosDasPecas : []).forEach(x=>{
  if(!x || !x.peca) return;
  if(x.canto) CANTO[norm(String(x.peca)).trim()] = fotoCI(String(x.canto).trim());  // foto pequena da loja no canto do cartão
  if(x.instagram) IG_PECA[norm(String(x.peca)).trim()] = String(x.instagram);  // botão embaixo da foto ao abrir a peça (22/12)
  if(Array.isArray(x.links)) { const ls = x.links.filter(y=>y && y.link).map(y=>({ nome:String(y.nome||'Ver na loja'), link:String(y.link), foto:y.foto ? fotoCI(String(y.foto)) : '' })); if(ls.length) LINKS[norm(String(x.peca)).trim()] = ls; }  // vários botões de loja na mesma peça (22/12)
  if(!x.foto) return;
  const o = { u:fotoCI(String(x.foto).trim()) };
  if(x.zoom) o.z = /^\d+(\.\d+)?$/.test(String(x.zoom)) ? x.zoom+'%' : String(x.zoom);
  if(x.posicao) o.pos = String(x.posicao);
  if(x.produto) o.prod = 1;
  FOTO_PECA[norm(String(x.peca)).trim()] = o; });
} catch(e){ console.warn('pagina_inicial.js (Fotos das peças):', e); }
const botoesLinks = (p, max) => { const all = LINKS[norm(p.peca)]; if(!all) return ''; const ls = max ? all.slice(0, max) : all, mais = all.length - ls.length; return `<span class="lks">${ls.map(y=>`<a class="pillb" href="${esc(y.link)}" target="_blank" rel="noopener sponsored">${esc(y.nome.toUpperCase())} ↗</a>`).join('')}${mais>0?`<small class="lks-mais">+${mais} ${mais>1?'peças':'peça'} ao abrir o card</small>`:''}</span>`; };
const fotoPeca = x => { const f = FOTO_PECA[norm(x.p.peca)]; if(!f) return { u:fotoLook(x.look) }; if(typeof f === 'string') return { u:f }; return Array.isArray(f) ? { u:f[0], prod:1 } : f; };
/* posts de marca do BBB (id "loja-…"): a Ane juntou todas as peças da marca num look só.
   Na prévia, cada peça dessas abre sozinha, com a própria foto (pedido da usuária, 19/12). */
const solo = x => { const l = byId[x.look]; if(!l || !String(x.look).startsWith('loja-')) return ''; const k = l.pieces.indexOf(x.p); return k<0 ? '' : ` data-pk="${k}"`; };
/* foto pequena da loja no canto: a escolhida em fotosDasPecas (canto) ou, em look de 1 peça com a Ana na capa, a foto da loja do look */
const miniDe = x => { const c = CANTO[norm(x.p.peca)], lk = byId[x.look];
  const u = c || ((lk && lk.capaAna && lk.modelo && lk.pieces.length===1 && !FOTO_PECA[norm(x.p.peca)]) ? modSrc(lk.modelo[0]) : '');
  return u ? `<i class="pc-mini" style="background-image:url('${u}')"></i>` : ''; };
function cardPeca(x){
  const p = x.p, sold = stLabel[p.st], fp = fotoPeca(x);
  const btn = botoesLinks(p, 2) || (p.link ? `<a class="pillb" href="${esc(p.link)}" target="_blank" rel="noopener sponsored">${p.tipo==='📷'?'INSTAGRAM':'VER NA LOJA'} ↗</a>` : `<span class="tag">${sold||'Sem link'}</span>`);
  const mini = miniDe(x);  // foto pequena da loja no canto (look de 1 peça com foto da Ana na capa)
  return `<article class="pcard"><a class="pc-im${fp.prod?' prod':''}" href="#" data-id="${x.look}"${solo(x)} style="background-image:url('${fp.u}')${fp.z?`;background-size:${fp.z}`:''}${fp.pos?`;background-position:${fp.pos}`:''}">${mini}<em>${solo(x)?'Ver a peça':'Ver o look completo'}</em></a>
    <div class="pc-tx"><small>${esc(p.loja)}</small><b>${esc(p.peca)}</b>${p.preco?`<span class="pr">R$ ${esc(p.preco)}</span>`:''}${sold&&p.link?`<span class="nt">${esc(sold)}</span>`:''}</div>${btn}</article>`;
}
function tileLook(id){ const l = byId[id]; if(!l) return '';
  return `<button class="tile" data-id="${id}"><span class="im${l.modelo?' loja':''}" style="background-image:url('${l.modelo?capa(id):fotoAny(id)}')">${l.modelo?`<em style="background-image:url('${l.capaAna?modSrc(l.modelo[0]):fotoAny(id)}')"></em>`:''}</span><b>${esc(l.short)}</b><small>${esc(l.dateLong)} · ${l.pieces.length} ${l.pieces.length>1?'peças':'peça'}</small></button>`; }
function paginaPeca(s){
  if(s==='camisas') s='blusas';  // link antigo da aba Camisas
  /* tira de grupo (ex.: Blusas e camisas) abre com filtros; um tipo sozinho que faz parte de grupo abre o grupo com o filtro marcado */
  let g = GRUPOS.find(G=>slug(G.nome)===s), sub = null, nomeTira = null;
  if(!g){ const ts = TIRAS.find(T=>slug(T.nome)===s && T.tipos.length===1); nomeTira = ts ? ts.nome : null; const t = ts ? ts.tipos[0] : TODAS.find(t=>slug(t)===s); if(!t) return false; g = GRUPOS.find(G=>G.tipos.includes(t)) || null; sub = t; }
  const tipos = sub ? [sub] : g.tipos, list = pecasDe(tipos), n = nLooks(tipos);
  { const O = (CI.ordemDasAbas && typeof CI.ordemDasAbas==='object') ? CI.ordemDasAbas : {};  // ordem escolhida pela Ane (21/12); o resto vai depois, na ordem de sempre
    const pos = x=>{ const o = Array.isArray(O[x.tipo]) ? O[x.tipo].map(String) : []; const i = Math.min(...x.looks.map(id=>{ const k=o.indexOf(id); return k<0?999:k; })); return i; };
    list.sort((a,b)=>pos(a)-pos(b)); }
  const ti = TIRAS.findIndex(T=>slug(T.nome)===s);
  $('pgN').textContent = ti>=0 ? `${n2(ti)} · PEÇA POR PEÇA` : 'PEÇA POR PEÇA';
  $('pgT').textContent = nomeTira || (sub ? rot(sub) : g.nome);
  $('pgSub').textContent = `${list.length} ${list.length>1?'peças':'peça'} em ${n} ${n>1?'looks':'look'} da Ana. Toque na foto para ver o look completo.`;
  const cnt = ts => `<span style="opacity:.55;margin-left:6px">${pecasDe(ts).length}</span>`;
  $('pgChips').innerHTML = g ? [`<a class="pillb" href="#peca-${slug(g.nome)}" aria-pressed="${!sub}">TODAS ${cnt(g.tipos)}</a>`]
      .concat(g.tipos.filter(t=>pecasDe([t]).length).map(t=>`<a class="pillb" href="#peca-${slug(t)}" aria-pressed="${sub===t}">${esc(rot(t).toUpperCase())} ${cnt([t])}</a>`)).join('')
    : TODAS.filter(x=>pecasDe([x]).length).map(x=>`<a class="pillb" href="#peca-${slug(x)}" aria-pressed="${x===sub}">${esc(rot(x).toUpperCase())}</a>`).join('');
  $('pgGrid').className = 'pg-grid'; $('pgGrid').innerHTML = list.map(cardPeca).join('');
  const on = $('pgChips').querySelector('[aria-pressed=true]'); if(on) $('pgChips').scrollLeft = on.offsetLeft - 16;
  return true;
}
on($('ljMais'), 'click', ()=>{ const sec = $('lojas'); const ab = sec.classList.toggle('aberta'); $('ljMais').textContent = ab ? 'MOSTRAR MENOS ↑' : `VER TODAS AS ${LOJAS.length} LOJAS ↓`; if(!ab) sec.scrollIntoView({block:'start'}); if(window.ScrollTrigger) ScrollTrigger.refresh(); });
/* ---------- vitrine no jeito da Farfetch (prévia 19/12) ---------- */
const FF = {
  cats: [ { nome:'Óculos, cintos e lenços', rot:'Óculos,<i class="qb"></i> cintos e lenços', img:'/previa_fotos/oculos-preto.jpg', pos:'50% 40%' },
          { nome:'Bonés', img:'/fotos/Dfx8O1OEbeu.jpg', pos:'50% 30%' },
          { nome:'Joias', img:'/previa_fotos/anel-camafeu.jpg', pos:'45% 45%' },
          { nome:'Bolsas', img:'/fotos/DdAF9y2gHfI_2.jpg', pos:'50% 45%' } ],
  ed: { loja:'Mondepars', fotos:[ ['/fotos/DZ6ZcX0Ed_G.jpg?v=2','DZ6ZcX0Ed_G','60% 12%','130%'], ['/fotos/DcbcYlpkfCD.jpg','DcbcYlpkfCD','50% 5%','135%'] ],
        txt:'Do terno creme da Kérastase ao terno preto do Altas Horas: a alfaiataria Mondepars que a Ana usou.' },
  duo: [ { loja:'Francesca', foto:['/fotos/DZBGYI0kfIb.jpg','DZBGYI0kfIb','50% 25%'], txt:'A alfaiataria branca que virou marca da Ana.' },
         { loja:'Misci', foto:['/fotos/Dd3qBZcEWgY.jpg','Dd3qBZcEWgY','50% 30%'], txt:'O conjunto de alfaiataria da TV e outras peças da marca.' } ],
  alta: ['Vestidos','Conjuntos','Bonés','Jaquetas e casacos','Blazers','Camisetas','Calças','Calçados','Bolsas','Blusas'],
  bicho: /onça|oncinha|animal|leopard|zebra|cobra|tigr|snake|python|píton/i
};
const brl = v => v ? `R$ ${v}` : '';
function cardFF(x){
  const p = x.p, fp = fotoPeca(x);
  return `<article class="ffp"><a class="ffp-im${fp.prod?' prod':''}" href="#" data-id="${x.look}"${solo(x)} style="background-image:url('${fp.u}')${fp.z?`;background-size:${fp.z}`:''}${fp.pos?`;background-position:${fp.pos}`:''}" aria-label="Ver o look com ${esc(p.peca)}">${miniDe(x)}</a>
    <small>${esc(p.loja)}</small><b>${esc(p.peca)}</b>${p.preco?`<span class="pr">${brl(esc(p.preco))}</span>`:''}${p.link?`<a class="ffp-lk" href="${esc(p.link)}" target="_blank" rel="noopener sponsored">Ver na loja ↗</a>`:''}</article>`;
}
function aplicarCI(){
  try{ const A = CI.acessorios || {}; const c = lista(A.cards, null);
    if(c){ const v = c.filter(x=>x && x.tipo).map(x=>{ const nome = tipoCI(x.tipo); return { nome, rot: nome==='Óculos, cintos e lenços' ? 'Óculos,<i class="qb"></i> cintos e lenços' : null, img:fotoCI(x.foto), pos:x.posicao||'50% 50%' }; }); if(v.length) FF.cats = v; }
    if(A.titulo && $('acT')) $('acT').innerHTML = `<em>${esc(A.titulo)}</em>`; if(A.texto && $('acTx')) $('acTx').textContent = A.texto;
  } catch(e){ console.warn('pagina_inicial.js (Acessórios):', e); }
  try{ const M = CI.marca; if(M && M.loja){ const f = lista(M.fotos, null);
    FF.ed = { loja:String(M.loja), chamada:String(M.chamada||'A Ana em'), titulo:String(M.titulo||M.loja), txt:String(M.texto||''), fotos: f ? f.map(x=>[fotoCI(x.foto, x.look), String(x.look||''), x.posicao||'50% 50%', x.zoom ? (/^\d+(\.\d+)?$/.test(String(x.zoom)) ? x.zoom+'%' : String(x.zoom)) : 'cover']) : FF.ed.fotos }; } }
  catch(e){ console.warn('pagina_inicial.js (A Ana em):', e); }
  try{ const d = lista(CI.duasLojas, null); if(d){ const v = d.filter(x=>x && x.loja).map(x=>({ loja:String(x.loja), foto:[fotoCI(x.foto, x.look), String(x.look||''), x.posicao||'50% 50%'], txt:String(x.texto||'') })); if(v.length) FF.duo = v; } }
  catch(e){ console.warn('pagina_inicial.js (Duas lojas):', e); }
  try{ const E = CI.emAlta || {}; const t = lista(E.tipos, null); if(t) FF.alta = t.map(tipoCI);
    FF.altaPecas = lista(E.pecas, []).map(q=>norm(String(q)).replace(/[^a-z0-9]+/g,' ').trim()).filter(Boolean);
    if(E.titulo && $('altaT')){ const w = String(E.titulo).trim().split(/\s+/); const ult = w.pop(); $('altaT').innerHTML = `${w.length?esc(w.join(' '))+' ':''}<em>${esc(ult)}</em>`; }
    if(E.texto && $('altaTx')) $('altaTx').textContent = E.texto;
  } catch(e){ console.warn('pagina_inicial.js (Em alta):', e); }
}
function renderFF(){
  if(!$('ffCats')) return;
  aplicarCI();
  const nT = s => { const t = TODAS.find(t=>slug(t)===s); return t ? pecasDe([t]).length : 0; };
  FF.cats.forEach(c=>{ c.s = slug(c.nome); });
  $('ffCats').innerHTML = FF.cats.map(c=>`<a class="ffc" href="#peca-${c.s}"><span style="background-image:url('${c.img}');background-position:${c.pos}"></span><b>${c.rot||c.nome}</b><small>${nT(c.s)} peças</small></a>`).join('');
  const lj = n => slug(n);
  $('ffEd').innerHTML = `<div class="ffe-fotos">${FF.ed.fotos.map(([u,id,pos,z])=>`<a href="#" data-id="${id}" style="background-image:url('${u}');background-position:${pos};background-size:${z||'cover'}" aria-label="Ver o look"></a>`).join('')}</div>
    <div class="ffe-tx"><span class="ffe-k">${esc(FF.ed.chamada||'A Ana em').toUpperCase()}</span><h3>${esc(FF.ed.titulo||FF.ed.loja)}</h3><p>${esc(FF.ed.txt)}</p><a class="lk" href="#loja-${lj(FF.ed.loja)}">VER AS PEÇAS →</a></div>`;
  $('ffDuo').innerHTML = FF.duo.map(d=>`<div class="ffd"><a class="ffd-im" href="#" data-id="${d.foto[1]}" style="background-image:url('${d.foto[0]}');background-position:${d.foto[2]}" aria-label="Ver o look"></a><h3>${esc(d.loja)}</h3><p>${esc(d.txt)}</p><a class="lk" href="#loja-${lj(d.loja)}">VER AS PEÇAS →</a></div>`).join('');
  const ok = x => x.p.link && !FF.bicho.test(x.p.peca);
  const usados = new Set(), alta = [];
  const chave = x => norm(x.p.loja+' '+x.p.peca).replace(/[^a-z0-9]+/g,' ').trim();
  if(FF.altaPecas && FF.altaPecas.length) FF.altaPecas.forEach(q=>{ const ws = q.split(' '); const c = PECAS.filter(x=>!usados.has(x) && ws.every(w=>chave(x).includes(w))).sort((a,b)=>b.looks.length-a.looks.length)[0]; if(c){ alta.push(c); usados.add(c); } else console.warn('Em alta: não achei a peça', q); });
  else FF.alta.forEach(t=>{ const c = pecasDe([t]).filter(ok).sort((a,b)=>b.looks.length-a.looks.length); if(c[0]){ alta.push(c[0]); usados.add(c[0]); } });
  $('ffAlta').innerHTML = alta.map(cardFF).join('');
  const ordem = new Map(VIS.map((l,i)=>[l.id,i]));
  const fotosUs = new Set(alta.map(x=>fotoPeca(x).u)), porLoja = {}, dest = [];
  PECAS.filter(x=>ok(x) && !usados.has(x)).sort((a,b)=>(ordem.get(a.look)??999)-(ordem.get(b.look)??999)).forEach(x=>{
    if(dest.length>=12) return; const u = fotoPeca(x).u, lj = norm(x.p.loja);
    if(fotosUs.has(u) || (porLoja[lj]||0)>=2) return; fotosUs.add(u); porLoja[lj]=(porLoja[lj]||0)+1; dest.push(x); });
  if($('ffDest')) $('ffDest').innerHTML = dest.map(cardFF).join('');
}
on(document, 'click', e=>{ const b = e.target.closest('[data-car]'); if(!b) return; const el = $(b.dataset.car); const card = el.querySelector('.ffp'); const passo = card ? (card.getBoundingClientRect().width + 20) * (innerWidth>820?2:1) : el.clientWidth*.8; el.scrollBy({ left: passo * Number(b.dataset.d), behavior:'smooth' }); });
/* ---------- lojas: "Você encontra no Closet Renault" (prévia 19/12) ---------- */
let LOJAS = [];
function renderLojas(){
  const m = new Map();
  PECAS.forEach(x=>{ const nome = (x.p.loja||'').trim(); if(!nome) return; const k = slug(nome);
    if(!m.has(k)) m.set(k, { nome, s:k, pecas:[], looks:new Set() }); const o = m.get(k); o.pecas.push(x); x.looks.forEach(id=>o.looks.add(id)); });
  LOJAS = [...m.values()]; LOJAS.forEach(o=>{ o.n = o.pecas.reduce((t,x)=>t+Math.max(1,(LINKS[norm(x.p.peca)]||[]).length),0); });  // card com vários sapatos conta cada um (22/12)
  LOJAS.sort((a,b)=>b.n-a.n || a.nome.localeCompare(b.nome,'pt'));
  $('ljGrid').innerHTML = LOJAS.map((o,i)=>`<a class="lj${i>=15?' esc':''}" href="#loja-${o.s}"><b>${esc(o.nome)}</b><small>${o.n} ${o.n>1?'PEÇAS':'PEÇA'}</small></a>`).join('');
  $('ljMais').textContent = `VER TODAS AS ${LOJAS.length} LOJAS ↓`;
}
function paginaLoja(s){
  const o = LOJAS.find(o=>o.s===s); if(!o) return false;
  $('pgN').textContent = 'VOCÊ ENCONTRA NO CLOSET RENAULT';
  $('pgT').textContent = o.nome;
  $('pgSub').textContent = `${o.n} ${o.n>1?'peças':'peça'} desta loja em ${o.looks.size} ${o.looks.size>1?'looks':'look'} da Ana. Toque na foto para ver o look completo.`;
  $('pgChips').innerHTML = '';
  /* ordem escolhida pela Ane (pagina_inicial.js → ordemDasLojas, 22/12): nomes das peças na ordem; o resto vai depois */
  const OL = (CI.ordemDasLojas && typeof CI.ordemDasLojas==='object') ? CI.ordemDasLojas : {};
  const ord = (Object.entries(OL).find(([k])=>slug(k)===o.s)||[])[1], ol = Array.isArray(ord) ? ord.map(x=>norm(String(x)).trim()) : [];
  const pos = x=>{ const i = ol.indexOf(norm(x.p.peca).trim()); return i<0 ? 999 : i; };
  $('pgGrid').className = 'pg-grid'; $('pgGrid').innerHTML = o.pecas.slice().sort((a,b)=>pos(a)-pos(b)).map(cardPeca).join('');
  return true;
}
function paginaLooks(s){
  const o = OCASIOES.find(o=>o.s===s);
  const todos = VIS.filter(l=>l.pieces.length>1 && !/BBB/.test(l.title)).map(l=>l.id);
  const ids = s==='favoritos' ? favs.slice() : o ? o.ids.filter(id=>byId[id]) : todos;
  $('pgN').textContent = s==='favoritos' ? 'SEUS FAVORITOS' : 'LOOKS DA ANA';
  $('pgT').textContent = s==='favoritos' ? 'Favoritos' : o ? o.nome : 'Looks da Ana';
  $('pgSub').textContent = s==='favoritos' ? 'Os looks que você salvou neste aparelho.' : 'A produção completa de cada aparição, com o link de todas as peças. Toque numa foto para ver.';
  $('pgChips').innerHTML = s==='favoritos' ? '' : [`<a class="pillb" href="#looks-da-ana" aria-pressed="${!o}">TODOS</a>`].concat(OCASIOES.map(x=>`<a class="pillb" href="#looks-da-ana-${x.s}" aria-pressed="${o===x}">${esc(x.nome.toUpperCase())}</a>`)).join('');
  $('pgGrid').className = 'grid'; $('pgGrid').innerHTML = ids.length ? ids.map(tileLook).join('') : `<p class="pg-vazio">Você ainda não salvou nenhum look. Abra um look e toque em <b>Salvar nos favoritos</b>.</p>`;
}
/* ---------- pesquisa (lupa, #busca) — pedido da Ane 22/12 ---------- */
let buscaQ = ''; try{ buscaQ = sessionStorage.getItem('closetBusca') || ''; }catch(e){}
const ROUPA = ['Blusas','Camisetas','Regatas e tops','Calças','Shorts e saias','Vestidos','Macacões','Conjuntos','Blazers','Jaquetas e casacos','Pijamas'];
const SUGEST = ['Bonés','Acessórios','Calçados','Calças','Camisetas','Vestidos','Zara','Rock in Rio'];
const palheiro = x => { const t = x.tipo, extra = TIRAS.filter(T=>T.tipos.includes(t)).map(T=>T.nome).join(' ');
  return norm([x.p.peca, x.p.loja, t, rot(t), extra, ROUPA.includes(t)?'roupa roupas':'', t==='Calçados'?'sapato sapatos':'', (LINKS[norm(x.p.peca)]||[]).map(y=>y.nome).join(' ')].join(' ')); };
function resultadosBusca(){
  const q = norm(buscaQ).trim(), tk = q.split(/\s+/).filter(Boolean);
  if(!tk.length) return `<p class="bs-dica">Escreva o nome de uma peça, loja, tipo (boné, calça, brinco…) ou evento.</p>`;
  const tem = h => tk.every(w=>h.includes(w));
  const cats = TIRAS.map(T=>({ nome:T.nome, h:'#peca-'+slug(T.nome) })).concat(TODAS.filter(t=>!TIRAS.some(T=>slug(T.nome)===slug(t))).map(t=>({ nome:rot(t), h:'#peca-'+slug(t) })))
    .filter(c=>tem(norm(c.nome)) && (c.h.startsWith('#peca-') ? true : true));
  const lojas = LOJAS.filter(o=>tem(norm(o.nome)));
  const pecas = PECAS.filter(x=>tem(palheiro(x)));
  const looks = VIS.filter(l=>tem(norm([l.title, l.short, l.dateLong].join(' ')))).slice(0, 20);
  const n = pecas.length;
  let h = `<p class="bs-res">${n ? `${n} ${n>1?'peças encontradas':'peça encontrada'}` : 'Nenhuma peça encontrada'}${lojas.length?` · ${lojas.length} ${lojas.length>1?'lojas':'loja'}`:''}${looks.length?` · ${looks.length} ${looks.length>1?'looks':'look'}`:''}</p>`;
  if(cats.length || lojas.length) h += `<div class="bs-sec"><small>${lojas.length&&cats.length?'TIPOS E LOJAS':lojas.length?'LOJAS':'TIPOS DE PEÇA'}</small><div class="bs-pills">${cats.map(c=>`<a class="pillb" href="${c.h}">${esc(c.nome.toUpperCase())} →</a>`).join('')}${lojas.map(o=>`<a class="pillb" href="#loja-${o.s}">${esc(o.nome.toUpperCase())} · ${o.n} →</a>`).join('')}</div></div>`;
  if(n) h += `<div class="bs-sec"><small>PEÇAS</small><div class="pg-grid">${pecas.slice(0, 80).map(cardPeca).join('')}</div></div>`;
  if(looks.length) h += `<div class="bs-sec"><small>LOOKS</small><div class="grid">${looks.map(l=>tileLook(l.id)).join('')}</div></div>`;
  if(!n && !looks.length && !lojas.length && !cats.length) h += `<p class="bs-dica">Tente outra palavra, por exemplo: ${SUGEST.slice(0,4).join(', ')}.</p>`;
  return h;
}
function paginaBusca(){
  $('pgN').textContent = 'PESQUISAR NO CLOSET RENAULT';
  $('pgT').textContent = 'Pesquisar';
  $('pgSub').innerHTML = `<label class="bs-box"><svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.6"/><path d="M10.4 10.4 14 14"/></svg><input id="bsIn" type="search" enterkeyhint="search" autocomplete="off" placeholder="Boné, Zara, calça, brinco…" value="${esc(buscaQ)}"><button type="button" id="bsX" aria-label="Limpar"${buscaQ?'':' hidden'}>×</button></label>`;
  $('pgChips').innerHTML = SUGEST.map(t=>`<button class="pillb" type="button" data-bs="${esc(t)}" aria-pressed="${norm(t)===norm(buscaQ).trim()}">${esc(t.toUpperCase())}</button>`).join('');
  $('pgGrid').className = 'bs-out'; $('pgGrid').innerHTML = resultadosBusca();
  const inp = $('bsIn'); let tm = 0;
  const muda = v=>{ buscaQ = v; try{ sessionStorage.setItem('closetBusca', v); }catch(e){} $('bsX').hidden = !v;
    $('pgChips').querySelectorAll('[data-bs]').forEach(b=>b.setAttribute('aria-pressed', norm(b.dataset.bs)===norm(v).trim()));
    clearTimeout(tm); tm = setTimeout(()=>{ $('pgGrid').innerHTML = resultadosBusca(); }, 120); };
  inp.addEventListener('input', ()=>muda(inp.value));
  inp.addEventListener('keydown', e=>{ if(e.key==='Enter'){ e.preventDefault(); inp.blur(); } });
  $('bsX').addEventListener('click', ()=>{ inp.value=''; muda(''); inp.focus(); });
  $('pgChips').onclick = e=>{ const b = e.target.closest('[data-bs]'); if(!b) return; inp.value = b.dataset.bs; muda(b.dataset.bs); };
  if(!phone() || !buscaQ) setTimeout(()=>inp.focus({preventScroll:true}), 350);
  return true;
}
function abrirPg(){
  const h = decodeURIComponent(location.hash.slice(1));
  let ok = false;
  $('pgChips').onclick = null;
  if(h.startsWith('peca-')) ok = paginaPeca(h.slice(5));
  else if(h.startsWith('loja-')) ok = paginaLoja(h.slice(5));
  else if(h==='looks-da-ana' || h.startsWith('looks-da-ana-')){ paginaLooks(h.slice(13)); ok = true; }
  else if(h==='favoritos'){ paginaLooks('favoritos'); ok = true; }
  else if(h==='busca') ok = paginaBusca();
  if(!ok){ fecharPg(); return; }
  const first = !pgOpen; pgOpen = true; $('pg').scrollTop = 0;
  if(lenis) lenis.stop(); document.body.style.overflow = 'hidden';
  $('pg').classList.add('show'); $('pg').setAttribute('aria-hidden','false');
  if(!reduce){
    if(first) gsap.fromTo('#pg', { clipPath:'inset(100% 0% 0% 0%)' }, { clipPath:'inset(0% 0% 0% 0%)', duration:.9, ease:'expo.out', clearProps:'clipPath' });
    gsap.fromTo('#pgT', { yPercent:40, opacity:0 }, { yPercent:0, opacity:1, duration:.8, ease:'power3.out', delay: first?.25:0 });
    gsap.fromTo('#pgGrid > *', { opacity:0, y:30 }, { opacity:1, y:0, duration:.7, ease:'power3.out', stagger:.04, delay: first?.35:.05 });
  }
  if(first && h!=='busca') setTimeout(()=>$('pgBack').focus({preventScroll:true}), 50);
}
function fecharPg(){
  if(!pgOpen) return; pgOpen = false;
  const done = ()=>{ $('pg').classList.remove('show'); $('pg').setAttribute('aria-hidden','true'); };
  if(reduce) done(); else gsap.to('#pg', { clipPath:'inset(0% 0% 100% 0%)', duration:.6, ease:'power3.in', onComplete:()=>{ done(); gsap.set('#pg', { clearProps:'clipPath' }); } });
  if(!modalOpen){ if(lenis) lenis.start(); document.body.style.overflow = ''; }
}
let pgEmpurrada = false;  // a página entrou no histórico (veio de um toque no site)? então "Voltar" = voltar do celular
on(window, 'hashchange', ()=>{ if(!pgOpen) pgEmpurrada = true; abrirPg(); if(!pgOpen) pgEmpurrada = false; });
on($('pg'), 'click', e=>{ const a = e.target.closest('a[href^="#peca-"],a[href^="#looks-da-ana"]'); if(!a || location.hash==='#busca') return; e.preventDefault(); location.replace(a.getAttribute('href')); });
const sairPg = ()=>{ if(pgEmpurrada){ pgEmpurrada = false; history.back(); } else { history.replaceState(null, '', location.pathname + location.search); fecharPg(); } };
on($('pgBack'), 'click', sairPg);
on(document, 'keydown', e=>{ if(e.key==='Escape' && pgOpen && !modalOpen) sairPg(); });

/* ---------- janela do look ---------- */
let favs=[]; try{ favs = JSON.parse(localStorage.getItem('closetRenaultFavs')||'[]').filter(id=>byId[id]); }catch(e){}
const saveFavs=()=>{ try{ localStorage.setItem('closetRenaultFavs', JSON.stringify(favs)); }catch(e){} };
function favCount(){ $('favCnt').hidden = !favs.length; $('favCnt').textContent = favs.length; }
favCount();
const stLabel = {'⚠️':'Esgotado','🎁':'Presente de fã','📞':'Sob encomenda'};
const linkNote = {'🔎':'abre a busca da loja','🏬':'abre a seção da loja','📷':'Instagram da marca'};
let modalOpen=false, curId=null, lastFocus=null;
function pieceHTML(p){
    const sold = /coleção/.test(p.obs||'') ? 'Peça de coleção' : stLabel[p.st];
    const right = botoesLinks(p) || (p.link ? `<a class="pillb" href="${p.link}" target="_blank" rel="noopener sponsored">${p.tipo==='📷'?'INSTAGRAM':'VER NA LOJA'} ↗</a>` : `<span class="tag">${sold||'Sem link'}</span>`);
    const note = [p.obs||'', /coleção/.test(p.obs||'') ? '' : linkNote[p.tipo]||'', (sold&&p.link&&!/coleção/.test(p.obs||''))?sold:''].filter(Boolean).join(' · ');
    return `<div class="pc"><div><div class="s">${esc(p.loja)}</div><div class="n">${esc(p.peca)}</div>${p.cupom?`<button class="cup" data-cup="${esc(p.cupom)}">CUPOM <b>${esc(p.cupom)}</b> · copiar</button>`:''}${p.preco?`<div class="pr">R$ ${esc(p.preco)}</div>`:''}${note?`<div class="nt">${esc(note)}</div>`:''}</div>${right}</div>`;
}
/* pagina_inicial.js → mensagensDeFas: recado do fã que deu o presente, aparece abaixo da data ao abrir o look (21/12) */
const MSG_FA = {};
try { (Array.isArray(CI.mensagensDeFas) ? CI.mensagensDeFas : []).forEach(x=>{ if(x && x.look && x.texto) MSG_FA[String(x.look).trim()] = { texto:String(x.texto), de:x.de ? String(x.de) : '' }; }); }
catch(e){ console.warn('pagina_inicial.js (Mensagens de fãs):', e); }
function openLook(id){
  const l = byId[id]; if(!l) return; curId = id; lastFocus = document.activeElement;
  const src = l.limpa ? foto(id) : fotoAny(id);
  const views = [{t:'Ana', src}].concat((l.extra||[]).map((f,k)=>({t:'Ana '+(k+2), src:`/fotos/${f}`}))).concat((l.modelo||[]).map((f,k)=>({t: l.modelo.length>1 ? 'Loja '+(k+1) : 'Foto da loja', src:modSrc(f)})));
  const show = k=>{ $('mImg').src = views[k].src; $('mPh').style.setProperty('--bg', `url(${views[k].src})`); [...$('mSw').children].forEach((b,j)=>b.setAttribute('aria-pressed', j===k));
    if(!reduce) gsap.fromTo('#mImg', { opacity: 0, scale: .97 }, { opacity: 1, scale: 1, duration: .5, ease: 'power3.out' }); };
  $('mSw').innerHTML = views.length>1 ? views.map((v,k)=>`<button data-k="${k}">${v.t}</button>`).join('') : '';
  $('mSw').onclick = e=>{ const b=e.target.closest('button'); if(b) show(+b.dataset.k); };
  $('mImg').alt = l.title; show(0);
  const ig = $('mIg'); const daLoja = l.src==='loja' && !l.ig; ig.href = l.ig ? `https://www.instagram.com/p/${l.ig}/` : daLoja ? l.pieces[0].link : `https://www.instagram.com/closetanarenault/p/${id}/`; ig.textContent = daLoja ? 'Foto da loja ↗' : 'Ver post no Instagram ↗'; ig.style.display = (daLoja && !l.pieces[0].link) ? 'none' : '';  // look da loja sem link (peça esgotada): sem botão
  $('mTag').textContent = `${l.pieces.length} ${l.pieces.length>1?'PEÇAS':'PEÇA'}`;
  $('mTitle').textContent = l.title; $('mDate').textContent = l.dateLong;
  const ms = MSG_FA[id]; $('mMsg').hidden = !ms; $('mMsg').innerHTML = ms ? `<small>💌 MENSAGEM DO FÃ</small><q>${esc(ms.texto)}</q>${ms.de?`<span>— ${esc(ms.de)}</span>`:''}` : '';
  $('mPcs').innerHTML = l.pieces.map(pieceHTML).join('');
  markFav(); $('mFav').style.display = '';
  modalOpen = true; if(lenis) lenis.stop(); $('scrim').classList.add('show'); $('modal').classList.add('show'); document.body.style.overflow='hidden';
  if(!reduce) gsap.fromTo('#mPcs .pc, #mTitle, #mDate, #mTag', { opacity: 0, x: 22 }, { opacity: 1, x: 0, duration: .55, ease: 'power3.out', stagger: .05, delay: .12 });
  setTimeout(()=>$('mX').focus(), 30);
}
function openPeca(id, k){
  openLook(id); const l = byId[id], p = l && l.pieces[k]; if(!p) return;
  const fp = fotoPeca({ p, look:id }), u = fp.u;
  $('mSw').innerHTML = ''; $('mImg').src = u; $('mImg').alt = p.peca; $('mPh').style.setProperty('--bg', `url(${u})`);
  { const nl = (LINKS[norm(p.peca)]||[]).length; $('mTag').textContent = nl>1 ? `${nl} PEÇAS` : '1 PEÇA'; } $('mTitle').textContent = p.peca; $('mDate').textContent = `${p.loja} · ${l.dateLong}`;
  $('mPcs').innerHTML = pieceHTML(p);
  /* peça com vários sapatos (fotosDasPecas → links): botões com a foto de cada um, das fotos da loja do look (22/12) */
  const ls = LINKS[norm(p.peca)];
  if(ls && ls.length>1 && (ls.some(y=>y.foto) || (l.modelo && l.modelo.length))){
    const vs = ls.some(y=>y.foto) ? [{ t:(FOTO_PECA[norm(p.peca)]||{}).prod ? p.loja.split(' ').slice(0, p.loja.split(' ')[0].length<5 ? 2 : 1).join(' ') : 'Ana', src:u }].concat(ls.filter(y=>y.foto).map(y=>({ t:y.nome, src:y.foto })))  // cada peça com a própria foto da loja
      : [{ t:(FOTO_PECA[norm(p.peca)]||{}).prod ? p.loja.split(' ').slice(0, p.loja.split(' ')[0].length<5 ? 2 : 1).join(' ') : 'Ana', src:u }].concat(l.modelo.slice(0, ls.length).map((f,k)=>({ t:ls[k].nome, src:modSrc(f) })));
    const show = k=>{ $('mImg').src = vs[k].src; $('mPh').style.setProperty('--bg', `url(${vs[k].src})`); [...$('mSw').children].forEach((b,j)=>b.setAttribute('aria-pressed', j===k)); };
    $('mSw').innerHTML = vs.map((v,k)=>`<button data-k="${k}">${esc(v.t)}</button>`).join('');
    $('mSw').onclick = e=>{ const b=e.target.closest('button'); if(b) show(+b.dataset.k); }; show(0);
    const ig = IG_PECA[norm(p.peca)]; if(ig){ $('mIg').href = ig; $('mIg').textContent = 'Instagram da loja ↗'; $('mIg').style.display = ''; } else $('mIg').style.display = 'none';
  }
}
/* cupom: toque para copiar (aba Cupons, 2026-12-08) */
on($('mPcs'), 'click', e=>{ const b=e.target.closest('.cup'); if(!b) return; e.preventDefault(); const c=b.dataset.cup;
  const done=()=>{ b.classList.add('ok'); b.innerHTML='COPIADO ✓ <b>'+c+'</b>'; };
  if(navigator.clipboard) navigator.clipboard.writeText(c).then(done, done); else done(); });
/* CUPONS (menu do topo, 2026-12-08): abre a janela com todos os cupons */
function openCupons(){
  const ids = (window.CLOSET_CUPONS||[]).filter(id=>byId[id]); if(!ids.length) return;
  openLook(ids[0]);
  const pcs = ids.flatMap(id=>byId[id].pieces.filter(p=>p.cupom));
  $('mTag').textContent = `${pcs.length} ${pcs.length>1?'CUPONS':'CUPOM'}`;
  $('mTitle').textContent = 'Cupons'; $('mDate').textContent = 'Descontos para usar nas lojas. Toque no cupom para copiar.';
  $('mPcs').innerHTML = pcs.map(pieceHTML).join('');
  $('mFav').style.display = 'none'; $('mMsg').hidden = true;
}
$('cupBtn').onclick = e=>{ e.preventDefault(); openCupons(); };
function markFav(){ const on = favs.includes(curId); $('mFav').classList.toggle('on', on); $('mFav').textContent = on ? 'Nos seus favoritos ✓' : 'Salvar nos favoritos'; }
function closeLook(){ if(!modalOpen) return; modalOpen=false; if(lenis && !pgOpen) lenis.start(); $('scrim').classList.remove('show'); $('modal').classList.remove('show'); if(!pgOpen) document.body.style.overflow=''; if(lastFocus) lastFocus.focus({preventScroll:true}); }
$('mX').onclick = closeLook; $('scrim').onclick = closeLook;
on(document, 'keydown', e=>{ if(e.key==='Escape') closeLook(); if((e.key==='Enter'||e.key===' ') && e.target.matches('[role=button][data-id],[role=button]#mcard')){ e.preventDefault(); openLook(e.target.dataset.id); } });
$('mFav').onclick = ()=>{ favs = favs.includes(curId) ? favs.filter(x=>x!==curId) : [curId,...favs]; saveFavs(); markFav(); favCount(); };
$('favBtn').onclick = ()=>{ if(!favs.length){ goTo('todos'); return; } location.hash = 'favoritos'; };
on(document, 'click', e=>{
  if(e.target.closest('.mstyl a')) return;  // @ das stylists abre o Instagram, não o look
  const t = e.target.closest('[data-id]'); if(!t || t.closest('.modal')) return;
  if(t.closest('#mcard')) { e.preventDefault(); const id = $('mcard').dataset.id; if(id) openLook(id); else goTo('todos'); return; }
  if(t.matches('.look')) return;
  e.preventDefault(); if(t.dataset.pk) openPeca(t.dataset.id, +t.dataset.pk); else openLook(t.dataset.id);
});
function esc(s){ return String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

/* ---------- começar ---------- */
indexar(); renderVitrine(); renderLojas(); renderFF(); if(window.__tirasUpd) window.__tirasUpd(); if(location.hash) abrirPg();
if(!reduce) gsap.fromTo('#tiras .tira', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', stagger: .07, scrollTrigger: { trigger: '#tiras', start: 'top 85%', once: true } });
if(!reduce) gsap.fromTo('.la-ph, .la-tx', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: .12, scrollTrigger: { trigger: '.la', start: 'top 80%', once: true } });
if(window.CLOSET_SHEET_URL && window.closetFromSheet){
  const u = window.CLOSET_SHEET_URL; fetch(u + (u.includes('?') ? '&' : '?') + 't=' + Date.now(), {cache:'no-store'})
    .then(r=>{ if(!r.ok) throw new Error('HTTP '+r.status); return r.text(); })
    .then(csv=>{ const d = window.closetFromSheet(csv, LOOKS); if(!d.looks.length) throw new Error('sem looks');
      LOOKS = d.looks; RACKS = d.racks; byId = Object.fromEntries(LOOKS.map(l=>[l.id,l]));
      favs = favs.filter(id=>byId[id]); favCount();
      indexar(); renderVitrine(); renderLojas(); renderFF(); abertura(); if(pgOpen) abrirPg(); window.CLOSET_FONTE = 'planilha'; })
    .catch(e=>{ console.warn('Closet Renault: planilha não carregou, usando data.js', e); window.CLOSET_FONTE = 'data.js'; });
}
on(window, 'resize', fitWord);
const heroImg = new Image(); let started=false;
const go = ()=>{ if(started) return; started=true; fitWord(); heroIntro(); scrollReveals(); };
Promise.all([ new Promise(r=>{ heroImg.onload = heroImg.onerror = r; heroImg.src = "/recorte/cachecol.webp"; setTimeout(r, 4000); }),
  document.fonts ? document.fonts.ready : Promise.resolve() ]).then(go);
raf = requestAnimationFrame(rows);

return ()=>{ cancelAnimationFrame(raf); clearTimeout(failsafe); cleanups.forEach(f=>f()); ScrollTrigger.getAll().forEach(t=>t.kill()); };
}
