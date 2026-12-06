/* Closet Renault — lê a planilha da Ane (Google Planilhas publicada como CSV) e monta os looks.
   Para ligar: cole abaixo o link de "Arquivo → Compartilhar → Publicar na web" (aba Looks, formato CSV).
   Se o link estiver vazio ou a planilha não abrir, o site usa o data.js (os looks gravados no site). */
window.CLOSET_SHEET_URL = '';
// teste: abrir o site com ?planilha=<link do CSV> usa esse link no lugar do de cima
try { const q = new URLSearchParams(location.search).get('planilha'); if (q) window.CLOSET_SHEET_URL = q; } catch (e) {}

(function(){
const MESES = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

function parseCSV(text){
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++){
    const c = text[i];
    if (q){
      if (c === '"'){ if (text[i+1] === '"'){ cell += '"'; i++; } else q = false; }
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ','){ row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r'){
      if (c === '\r' && text[i+1] === '\n') i++;
      row.push(cell); rows.push(row); row = []; cell = '';
    } else cell += c;
  }
  if (cell !== '' || row.length){ row.push(cell); rows.push(row); }
  return rows;
}

const norm = s => String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z]/g,'');

// "29/09/2026", "29/09", "2026-09-29" -> {dd, mm, yy}
function parseDate(s){
  s = String(s||'').trim(); let m;
  if ((m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) return {dd:+m[3], mm:+m[2], yy:+m[1]};
  if ((m = s.match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?/))) return {dd:+m[1], mm:+m[2], yy: m[3] ? (m[3].length === 2 ? 2000 + +m[3] : +m[3]) : 2026};
  return null;
}

// "1.680,00" / "1680" / "189.9" / "R$ 145" -> "1.680" / "189,90" / "145"
function fmtPreco(s){
  const raw = String(s||'').trim();
  s = raw.replace(/R\$|\s/g,'');
  if (!s) return '';
  if (!/^[\d.,]+$/.test(s)) return raw;                 // texto livre (ex.: "~1.001 (€170)") fica como está
  let n;
  if (s.includes(',')) n = parseFloat(s.replace(/\./g,'').replace(',','.'));
  else if (/^\d{1,3}(\.\d{3})+$/.test(s)) n = parseFloat(s.replace(/\./g,''));
  else n = parseFloat(s);
  if (!isFinite(n)) return s;
  const frac = Math.round(n * 100) % 100 !== 0;
  return n.toLocaleString('pt-BR', {minimumFractionDigits: frac ? 2 : 0, maximumFractionDigits: 2});
}

const ST = t => { t = norm(t); return t.startsWith('esgot') ? '⚠️' : t.startsWith('presente') ? '🎁' : t.startsWith('encomenda') ? '📞' : '✅'; };

// link de foto -> endereço que o navegador abre
function fotoURL(s){
  s = String(s||'').trim(); if (!s) return '';
  let m = s.match(/\/(fotos|modelo_loja|destaque)\/([^\/?#]+\.(?:jpe?g|png|webp))/i);
  if (m) return `${m[1]}/${m[2]}`;                       // foto que já está no site (qualquer endereço)
  m = s.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{20,})/) || s.match(/docs\.google\.com\/.*[?&]id=([\w-]{20,})/);
  if (m) return `https://drive.google.com/thumbnail?id=${m[1]}&sz=w1400`; // foto no Google Drive
  return s;
}

function autoTitle(pieces){
  const stores = [...new Set(pieces.map(p=>p.loja))];
  return pieces.length === 1 ? pieces[0].peca : 'Look ' + stores.slice(0,3).join(' + ');
}

window.closetFromSheet = function(csv, oldLooks){
  const rows = parseCSV(csv).filter(r => r.some(c => c.trim()));
  if (rows.length < 2) throw new Error('planilha vazia');
  const H = rows[0].map(norm);
  const col = (...names) => H.findIndex(h => names.some(n => h.startsWith(n)));
  const C = {post: col('post'), data: col('data'), loja: col('loja'), peca: col('peca'), preco: col('preco'),
             link: col('linkdapeca','linknaloja','linkdaloja'), st: col('situacao'), ana: col('fotodaana'),
             fl: col('fotodaloja'), obs: col('observ'), titulo: col('titulo','evento')};
  if (C.post < 0 || C.peca < 0) throw new Error('colunas Post/Peça não encontradas');
  const old = Object.fromEntries((oldLooks||[]).map(l => [l.id, l]));
  const oldPiece = {}; (oldLooks||[]).forEach(l => l.pieces.forEach(p => { oldPiece[l.id + '|' + p.loja + '|' + p.peca] = p; }));
  const get = (r, k) => C[k] >= 0 ? String(r[C[k]] || '').trim() : '';

  const posts = new Map();
  rows.slice(1).forEach(r => {
    const id = get(r,'post').replace(/^.*\/p\//,'').replace(/\/.*$/,''), peca = get(r,'peca');
    if (!id || !peca) return;
    if (!posts.has(id)) posts.set(id, {id, date: null, pieces: [], ana: [], fl: [], titulo: ''});
    const P = posts.get(id);
    P.date = P.date || parseDate(get(r,'data'));
    P.titulo = P.titulo || get(r,'titulo');
    const link = get(r,'link'), loja = get(r,'loja') || '—';
    const op = oldPiece[id + '|' + loja + '|' + peca];
    const tipo = !link ? '' : (op && op.link === link && op.tipo) ? op.tipo :
                 /instagram\.com/.test(link) ? '📷' : /[?&](q|searchTerm|busca|search)=|\/search/.test(link) ? '🔎' : '🎯';
    const piece = {loja, peca, preco: fmtPreco(get(r,'preco')), link, tipo, st: ST(get(r,'st'))};
    const obs = get(r,'obs'); if (obs) piece.obs = obs;
    P.pieces.push(piece);
    // uma célula pode ter mais de um link (separados por espaço ou quebra de linha)
    get(r,'ana').split(/\s+/).map(fotoURL).forEach(a => { if (a && !P.ana.includes(a)) P.ana.push(a); });
    get(r,'fl').split(/\s+/).map(fotoURL).forEach(f => { if (f && !P.fl.includes(f)) P.fl.push(f); });
  });

  const looks = [];
  posts.forEach(P => {
    const o = old[P.id], d = P.date || {dd:1, mm:1, yy:2026};
    let main = P.ana[0] || '', mods = P.fl.slice();
    if (!main && mods.length && P.id.startsWith('loja-')) main = mods.shift(); // só foto da loja: ela vira a foto principal
    const l = {id: P.id, pieces: P.pieces, src: P.id.startsWith('loja-') ? 'loja' : 'post'};
    const oldAuto = o ? autoTitle(o.pieces) : null;
    l.title = P.titulo || (o && o.title !== oldAuto ? o.title : autoTitle(P.pieces));
    const stores = [...new Set(P.pieces.map(p=>p.loja))], n = P.pieces.length;
    let short = n === 1 ? P.pieces[0].peca : stores.slice(0,2).join(' + ') + (stores.length > 2 ? ' + mais' : '');
    if (short.length > 34) short = short.slice(0,32).trimEnd() + '…';
    l.short = short;
    l.sub = stores.slice(0,3).join(' · ') + ` — ${n} ` + (n > 1 ? 'peças' : 'peça');
    l.dateLong = (P.id.startsWith('loja-') && d.dd === 1 && d.mm === 4 && d.yy === 2026) ? 'BBB 26' : `${d.dd} de ${MESES[d.mm-1]} de ${d.yy}`;
    if (main && main !== `fotos/${P.id}.jpg`) l.fotoUrl = main;       // foto nova (ex.: Drive)
    else if (o && o.limpa) l.limpa = 1;                               // foto do site sem o botão de play
    if (mods.length) l.modelo = mods;
    if (o && o.roupa) l.roupa = o.roupa;
    l._k = d.yy * 10000 + d.mm * 100 + d.dd; l._d = d;
    l._bbb = (d.yy === 2026 && d.mm <= 4) || l.title === 'Usada no BBB 26';
    looks.push(l);
  });
  looks.sort((a,b) => b._k - a._k);

  // araras: um mês por grupo (maio+junho de 2026 juntas), BBB 26 separado; mais de 18 looks vira parte I e II
  const groups = [];
  looks.forEach(l => {
    let key, name, long;
    if (l._bbb){ key = 'BBB'; name = 'BBB 26'; long = 'do BBB 26'; }
    else {
      const {mm, yy} = l._d, sufixo = yy === 2026 ? '' : ' ' + yy;
      if (yy === 2026 && (mm === 5 || mm === 6)){ key = '2026-05'; name = 'Maio e junho'; long = 'maio e junho'; }
      else { key = yy + '-' + mm; name = cap(MESES[mm-1]) + sufixo; long = MESES[mm-1] + sufixo; }
    }
    let g = groups.find(x => x.key === key);
    if (!g){ g = {key, name, long, ids: []}; groups.push(g); }
    g.ids.push(l.id);
  });
  groups.sort((a,b) => (a.key === 'BBB') - (b.key === 'BBB'));
  const racks = [];
  groups.forEach(g => {
    if (g.ids.length > 18){
      const h = Math.ceil(g.ids.length / 2);
      racks.push({name: g.name + ' I', long: g.long + ' (parte 1)', ids: g.ids.slice(0,h)},
                 {name: g.name + ' II', long: g.long + ' (parte 2)', ids: g.ids.slice(h)});
    } else racks.push({name: g.name, long: g.long, ids: g.ids});
  });
  looks.forEach(l => { delete l._k; delete l._d; delete l._bbb; });
  return {looks, racks};
};
})();
