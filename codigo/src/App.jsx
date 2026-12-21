// Closet Renault — SITE OFICIAL em React desde 2026-12-08 (antes: site/vitrine.html). Mesma estética do HTML original.
// Visual: vitrine.css é cópia fiel do original. O que muda: só o movimento (Lenis + GSAP), em vitrine.js.
// Publicar: npm run build e copiar dist/index.html + dist/assets para ../publicar (fotos e data.js continuam em ../site).
// A versão anterior do teste (visual novo, com galeria 3D) está guardada em src/_v1_visual_novo/.
import { useEffect } from 'react';
import { startVitrine } from './vitrine';
import './vitrine.css';

const IG = 'https://www.instagram.com/closetanarenault/';
const cap = <svg viewBox="0 0 24 24"><path d="M3.5 15.2C3.3 9.6 7.2 5.6 12 5.6s8.3 3.7 8 8.9" /><path d="M3.5 15.2c5.6-1.6 11.4-1.8 16.5-.7l2 1.2c.6.4.3 1.2-.4 1.2-6-.1-12-.5-18.1-1.7z" /><path d="M12 5.6c-1.9 2.4-2.6 5.3-2.4 8.4" /><path d="M14.4 6c1.3 2 1.8 4.4 1.7 7.6" /><circle cx="12" cy="5" r=".7" /></svg>;
const heart = <svg viewBox="0 0 16 16"><path d="M8 13.6S2.4 10.3 2.4 6.1A3.1 3.1 0 0 1 8 4.2a3.1 3.1 0 0 1 5.6 1.9c0 4.2-5.6 7.5-5.6 7.5z" /></svg>;

export default function App() {
  useEffect(() => startVitrine(), []);
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="sec hero" id="top">
        <div className="pnl" id="heroP">
          <svg className="notch" viewBox="0 0 560 61" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 C34 0 46 6 60 22 L78 44 C88 56 98 61 116 61 L444 61 C462 61 472 56 482 44 L500 22 C514 6 526 0 560 0 Z" /></svg>
          <a className="logo" href="#top">CLOSET RENAULT</a>
          <nav className="nav l hu" aria-label="Seções">
            <a href="#looks">LOOKS</a><a href="#todos" id="pecasLink">PEÇAS</a><button id="cupBtn" type="button">CUPONS</button><a className="hideM" href="#novos">NOVIDADES</a><a href={IG} target="_blank" rel="noopener">INSTAGRAM</a>
          </nav>
          <div className="nav r hu">
            <a className="hideM" href="#todos">TODOS OS LOOKS</a>
            <a className="pillb hideM" href={IG} target="_blank" rel="noopener">@CLOSETANARENAULT</a>
            <button className="round" id="favBtn" aria-label="Ver favoritos">{heart}<span className="cnt" id="favCnt" hidden>0</span></button>
            <a className="round capBtn" href="#peca-bones-da-renault" aria-label="Ver os Bonés da Renault" title="Bonés da Renault">{cap}</a>
          </div>
          <svg className="rays hu" viewBox="0 0 1408 924" preserveAspectRatio="none" aria-hidden="true">
            <line x1="704" y1="610" x2="0" y2="300" /><line x1="704" y1="610" x2="0" y2="470" /><line x1="704" y1="610" x2="90" y2="924" />
            <line x1="704" y1="610" x2="1408" y2="300" /><line x1="704" y1="610" x2="1408" y2="470" /><line x1="704" y1="610" x2="1318" y2="924" />
          </svg>
          <a className="ana" id="ana" href="#todos" aria-label="Ver todos os looks"></a>
          <h1 className="hl lw" id="hl"><span className="ln" id="l1"></span><span className="ln" id="l2"></span></h1>
          <div className="ctas hu"><a className="lk" href="#todos">VER OS LOOKS →</a></div>
          <div className="avs hu" id="avs"><i></i><i></i><i></i></div>
          <div className="hinfo hu"><p className="hnum" id="hNum"></p><p className="hcopy">Cada look que a Ana usou, peça por peça, com a loja e o preço de cada uma.</p><a className="lk" href="#todos">VER OS LOOKS →</a></div>
          <span className="hcap hu" aria-hidden="true">CLOSETRENAULT.COM</span>
          <a className="vcard ph hu" id="vcard" href="#" aria-label="Abrir o look do vestido Artemisi"><span className="play"><svg viewBox="0 0 12 14"><path d="M0 0 12 7 0 14Z" /></svg></span><b id="vcardT"></b></a>
        </div>
      </section>

      {/* ================= LOJAS (prévia 19/12: "Você encontra no Closet Renault", modelo da Dafiti) ================= */}
      <section className="sec lojas" id="lojas">
        <div className="pnl">
          <h2 className="lj-t">Você encontra no <em>Closet Renault</em></h2>
          <div className="lj-grid" id="ljGrid"></div>
          <button className="lk lj-mais" id="ljMais" type="button"></button>
        </div>
      </section>

      {/* ================= COLLAGE ================= */}
      <section className="sec col" id="looks">
        <div className="pnl" id="colP"><div className="frame">
          <div className="c-card c-l ph hu cut" id="cl"></div>
          <p className="word hu" id="word">RENAULT</p>
          <p className="wpart w1 hu" aria-hidden="true">RE</p><p className="wpart w2 hu" aria-hidden="true">NA</p><p className="wpart w3 hu" aria-hidden="true">ULT</p>
          <div className="c-card c-r ph hu cut" id="cr"></div>
          <div className="c-card c-c" id="cc" data-id="Dd3qBZcEWgY" role="button" tabIndex={0}>
            <div className="lay" id="ccLay" style={{ opacity: 0 }}>
              <video id="ccVid" src="/colagem/ana_blazer.mp4" poster="/colagem/ana_blazer_poster.jpg" muted loop playsInline autoPlay preload="auto" aria-label="Vídeo da Ana Paula com blazer bordado" />
            </div>
          </div>
          <p className="para p-tr hu">O guarda-roupa da Ana Paula Renault aberto para você: cada look, cada peça e as marcas nacionais que fazem o estilo dela.</p>
          <p className="para p-bl hu">Fan page não oficial, reconhecida pela Ana Paula Renault.</p>
        </div></div>
      </section>

      {/* ================= MARQUEE ================= */}
      <section className="sec mq" id="novos">
        <div className="pnl" id="mqP">
          <div className="row a" id="rowA"></div>
          <div className="row b" id="rowB"></div>
          <div className="mcard" id="mcard" role="button" tabIndex={0} aria-label="Abrir este look"></div>
        </div>
      </section>

      {/* ================= VITRINE POR PEÇA (prévia 2026-12-19: tiras com foto, modelo do site da Dra. Mariana) ================= */}
      <section className="sec cat" id="todos">
        <div className="pnl">
          <div className="v-head">
            <h2>Encontre a <span className="thin">peça</span></h2>
          </div>
          {/* prévia 19/12: vitrine no jeito da Farfetch (categorias, marca em 2 fotos, em alta, 2 lojas, destaques) */}
          <div className="tiras" id="tiras"></div>
          <div className="t-nav"><span className="arraste">Arraste para o lado →</span><span className="t-cont" id="tCont"></span><div className="t-setas"><button type="button" id="tPrev" aria-label="Tiras anteriores">←</button><button type="button" id="tNext" aria-label="Próximas tiras">→</button></div></div>
          <div className="ff-ed" id="ffEd"></div>
          <div className="ff-row">
            <div className="ff-h"><div><h3 id="altaT">Em <em>alta</em></h3><p id="altaTx">O estilo que a Ana mais repete: as peças que mais aparecem nos looks dela.</p></div><div className="ff-setas"><button type="button" data-car="ffAlta" data-d="-1" aria-label="Peças anteriores">←</button><button type="button" data-car="ffAlta" data-d="1" aria-label="Próximas peças">→</button></div></div>
            <div className="ff-car" id="ffAlta"></div>
          </div>
          <div className="ff-duo" id="ffDuo"></div>
          <div className="ff-row">
            <div className="ff-h"><div><h3 id="acT"><em>Acessórios</em></h3><p id="acTx">Bonés, joias, bolsas, óculos, cintos e lenços que a Ana usou.</p></div></div>
            <div className="ff-cats ac" id="ffCats"></div>
          </div>
          <div className="todas"><span className="todas-l">Todas as peças</span><div className="todas-c" id="todasC"></div></div>
          <div className="la">
            <a className="la-ph" id="laPh" href="#" data-id="DdFX-eqkS5B" aria-label="Abrir o look da Bioderma"><span className="la-cap"><b id="laLeg">Bioderma</b> · <span id="laN"></span></span></a>
            <div className="la-tx">
              <h2>Looks <span className="thin">da Ana</span></h2>
              <p className="sub" id="laSub">A produção completa de cada aparição: roupa, sapato, brinco e colar, com o link de todas as peças.</p>
              <div className="la-rows" id="laRows"></div>
              <a className="pillb" href="#looks-da-ana">VER TODOS OS LOOKS →</a>
            </div>
          </div>
          <p className="foot">Preços como saíram nas legendas dos posts; podem ter mudado na loja. Fan page não oficial · <a href={IG} target="_blank" rel="noopener">@closetanarenault</a></p>
        </div>
      </section>

      {/* página de cada tipo de peça / Looks da Ana (abre por cima, endereço #peca-calcas, #looks-da-ana…) */}
      <section className="pg" id="pg" aria-hidden="true" data-lenis-prevent>
        <div className="pg-in">
          <div className="pg-top"><button className="pg-back" id="pgBack" type="button">← Voltar</button><a className="pg-logo" href="#todos">CLOSET RENAULT</a><span></span></div>
          <div className="pg-head"><p className="pg-n" id="pgN"></p><h2 id="pgT"></h2><p className="pg-sub" id="pgSub"></p></div>
          <div className="chips pg-chips" id="pgChips"></div>
          <div id="pgGrid"></div>
          <p className="foot">Preços como saíram nas legendas dos posts; podem ter mudado na loja. Fan page não oficial · <a href={IG} target="_blank" rel="noopener">@closetanarenault</a></p>
        </div>
      </section>

      <div className="scrim" id="scrim"></div>
      <section className="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="mTitle" data-lenis-prevent>
        <button className="m-x" id="mX" aria-label="Fechar"><svg viewBox="0 0 12 12"><path d="M1 1l10 10M11 1L1 11" /></svg></button>
        <div className="m-ph" id="mPh"><img id="mImg" alt="" /><div className="m-sw" id="mSw"></div><a id="mIg" target="_blank" rel="noopener">Ver post no Instagram ↗</a></div>
        <div className="m-in">
          <span className="lvl" id="mTag">LOOK</span>
          <h3 id="mTitle"></h3>
          <div className="dt" id="mDate"></div>
          <div className="m-msg" id="mMsg" hidden></div>
          <div className="pcs" id="mPcs"></div>
          <button className="m-fav" id="mFav">Salvar nos favoritos</button>
          <p className="fine">Preços como saíram na legenda do post; podem ter mudado na loja.</p>
        </div>
      </section>
    </>
  );
}
