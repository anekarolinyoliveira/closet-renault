# Closet Renault — como editar o site (guia para o Claude)

Este repositório É o site **closetrenault.com** (fan page não oficial @closetanarenault, looks da Ana Paula Renault com a loja de cada peça).
Ele é publicado pelo **GitHub Pages** a partir da branch `main`, pasta raiz: **todo `git push` vai para o ar em ~1 minuto.**
Duas pessoas editam (a Ane, dona do repositório, e a parceira que montou o site). Fale sempre em português, passo a passo, sem termos técnicos.

## Regra de ouro (sempre, nesta ordem)
1. `git pull` ANTES de mexer em qualquer coisa (a outra pessoa pode ter publicado algo).
2. Fazer as mudanças pedidas.
3. `python fonte/gerar_dados.py` (gera `data.js` e troca o `?v=` no `index.html`).
4. Conferir a mensagem: "sem foto: []" tem que estar vazio.
5. `git add -A` → `git commit -m "<o que mudou, em português>"` → `git push`.
6. Esperar ~1 min e conferir em https://closetrenault.com (abrir o mês certo em "Todos os looks"). Se o celular mostrar o antigo: recarregar a página.

Junte várias mudanças num push só quando der. Nunca use `git push --force`.

## Onde fica cada coisa
| O quê | Onde |
|---|---|
| Lista de peças (loja, peça, preço, link) | `fonte/pecas_inicial.md` |
| Regras especiais (esconder look, Ana grande, juntar looks, nomes) | `fonte/gerar_dados.py` (constantes no meio do arquivo) |
| Foto principal da Ana | `fotos/<código>.jpg` |
| Fotos extras da Ana no mesmo look (botões "Ana 2", "Ana 3"…) | `fotos/<código>_2.jpg`, `_3.jpg`… |
| Versão limpa da foto principal (sem botão de play) | `destaque/<código>.jpg` — **se existir, o cartão usa ESTA, não a de `fotos/`** |
| Foto da loja (modelo ou produto) | `modelo_loja/<código>.jpg` (segunda: `<código>_2.jpg`) |
| **Página inicial: cards, fotos e textos** de Encontre a peça, Em alta, Acessórios, "A Ana em…" (Mondepars), duas lojas (Francesca/Misci) e Looks da Ana, **e a foto do cartão de cada peça** | **`pagina_inicial.js`** (pode editar à vontade) |
| Fotos novas para esses cards | `previa_fotos/<nome>.jpg` (ou use uma foto que já está em `fotos/`) |
| Gerado automaticamente — NÃO editar à mão | `data.js` |
| **Visual e funcionamento do site (código React)** — pode mudar tudo | **`codigo/src/`**: `App.jsx` (estrutura e textos fixos das seções), `vitrine.css` (cores, fontes, tamanhos, celular/computador), `vitrine.js` (o que cada seção mostra, menu, abas, busca) |
| Gerado pelo `codigo/montar_site.py` — NÃO editar à mão | `index.html` e `assets/` da raiz (são o código montado) |
| Não apagar | `CNAME`, `.nojekyll` (sem eles o domínio closetrenault.com sai do ar) |

**Código do look** = o código do post do Instagram: em `instagram.com/closetanarenault/p/DdFX-eqkS5B/` o código é `DdFX-eqkS5B`.
**A Ane pode mudar TUDO no site**: dados, fotos, textos, e também o visual e o funcionamento (cores, fontes, tamanhos, ordem e criação de seções, menu, abas, celular e computador). Faça o que ela pedir; não recuse dizendo que é "visual" ou "com quem montou o site".
- Cards, fotos e textos da página inicial: prefira `pagina_inicial.js` (veja "Página inicial" abaixo), que não precisa montar nada.
- Todo o resto: mude o código em `codigo/src/` e siga "Mudar o visual / o código" abaixo.

## A tabela de peças (`fonte/pecas_inicial.md`)
Seção "Peças com loja e preço", uma linha por peça:
```
| # | Post | Data | Loja | Peça | Preço (R$) | Site | St | Link |
| 128 | DboWpFSj4_v | 04/08 | Santa Lolla | Mule Couro Confort ButterCream Amarelo | 289,90 | santalolla.com.br | ✅ | 🎯 [abrir](https://www.santalolla.com.br/mule-couro-confort-buttercream-3006994/p) |
```
- Várias linhas com o MESMO código = várias peças no MESMO look (a ordem das linhas = ordem das peças).
- Ícone do link: 🎯 página exata da peça · 🔎 busca na loja · 🏬 página geral da loja · 📷 Instagram da marca.
- Preço sem "R$". Preço desconhecido: deixe vazio. Cupom: escreva no nome da peça `(cupom CODIGO)` — ele vai sozinho para a aba CUPONS.
- Seção "Esgotadas / sem preço": `| Post | Loja | Peça | Obs |` — aparece no site como esgotado/sem preço.
- Link limpo: tire do fim do link coisas de rastreamento (`?_gl=...`, `?utm_...`, `?entry_path=...`).

## Receitas (pedidos mais comuns)

**Trocar link / preço de uma peça** — editar a linha em `fonte/pecas_inicial.md` (pôr 🎯 se for a página exata). Se o site da loja estiver fora do ar, use o Instagram da marca com 📷.

**Peça esgotada voltou** — tirar a linha de "Esgotadas" e criar a linha na tabela principal (próximo número, data do post, preço, link 🎯).

**Tirar um look do site (sem apagar)** — pôr o código em `OCULTOS = {...}` em `fonte/gerar_dados.py`. Para voltar, tirar de lá.

**Trocar a foto principal da Ana** — salvar a foto nova como `fotos/<código>.jpg` (jpg; se vier png/webp, converter). Se existir `destaque/<código>.jpg`, substituir TAMBÉM (senão o cartão continua mostrando a antiga). Guarde a antiga como `fotos/_antigas/<código>.jpg` antes de substituir.

**Pôr a foto da loja no cartão** — baixar a foto do produto do site da loja e salvar como `modelo_loja/<código>.jpg`.
- Padrão: a foto da LOJA fica grande e a Ana pequenininha no canto.
- Para o contrário (Ana grande, loja pequena no canto): pôr o código em `CAPA_ANA = {...}` em `fonte/gerar_dados.py`.
- Dica para achar a foto: lojas Shopify respondem em `<link do produto>.js` (campo `images`); lojas Nuvemshop têm as fotos em `mitiendanube.com/.../products/...-1024-1024`. Foto com fundo transparente: pôr fundo branco.

**Juntar vários posts num look só** (ex.: Rock in Rio)
1. Em `fonte/pecas_inicial.md`, trocar o código de todas as linhas para o código de UM post (o principal); ordenar as linhas na ordem das peças.
2. Foto nova principal → `fotos/<principal>.jpg` (e `destaque/` se existir). As fotos dos outros posts → `fotos/<principal>_2.jpg`, `_3.jpg`…
3. Nome do look: em `EVENTS` (título ao abrir) e, se quiser o nome no cartão, um `if p['id'] == '<principal>': short = '...'` igual aos que já existem.
4. Se a data ficar errada (o look pega a data da última linha), forçar como no bloco do `DdOnlnyDbPG`.

**Separar uma peça de volta** — voltar o código original da linha dela (a foto original continua em `fotos/<código original>.jpg`) e apagar o `fotos/<principal>_N.jpg` que era dela.

**Look novo** — linha(s) novas na tabela com o código do post + foto `fotos/<código>.jpg`. O mês/arara sai da data.

## Página inicial (`pagina_inicial.js`)
Tudo o que a Ane muda com frequência na parte central do site está nesse arquivo, explicado nos comentários dele. Leia o topo do arquivo antes de mexer.

| Pedido | O que fazer em `pagina_inicial.js` |
|---|---|
| Trocar a foto de uma faixa de "Encontre a peça" | No item dela em `encontre`, trocar `foto`. Foto principal de um look = só o código (`'DdFX-eqkS5B'`); outra foto = caminho (`'/fotos/DdFX-eqkS5B_2.jpg'` ou `'/previa_fotos/nome.jpg'`). Se cortar mal, ajustar `posicao` (`'50% 20%'` mostra mais o alto). |
| Mudar título ou texto de uma faixa | `nome` e `texto` do item. |
| Mudar a ordem / tirar / criar faixa | Mover, apagar ou copiar a linha inteira. `tipos` diz quais peças entram (lista de tipos no topo do arquivo). |
| Trocar a foto de um acessório | `acessorios.cards` → `foto` (e `posicao`). |
| Escolher as peças de "Em alta" | `emAlta.pecas`: um pedaço do nome de cada peça (loja e/ou peça), na ordem, ex. `['Zara Camisa Listrada', 'Santa Lolla Scarpin']`. Vazio `[]` = o site escolhe sozinho. Peça não encontrada é pulada (aparece um aviso no console do navegador). |
| Título/texto de Em alta ou Acessórios | `emAlta.titulo`/`texto`, `acessorios.titulo`/`texto`. A última palavra do título de Em alta fica em itálico. |
| Trocar a loja/fotos/textos do "A Ana em…" (Mondepars) | `marca`: `chamada` (linha pequena de cima, ex. `'Ana Paula Renault em'`) e `titulo` (nome grande, ex. `'Ana Paula Renault'`) — **pode mudar à vontade**; `loja` (igual ao nome na lista de peças, é o que o botão VER AS PEÇAS abre), `texto`, `fotos` (`foto`, `look` que abre ao tocar, `posicao`, `zoom`). **As duas fotos têm que mostrar a Ana do mesmo tamanho e nítidas: nunca apague o `zoom`** (hoje `'cover'` nas duas = foto inteira; número aproxima, mas borra fotos pequenas). Trocou uma foto? Prefira uma em que a Ana já apareça do tamanho da outra com `'cover'`, ajuste a `posicao` e confira no site no computador e no celular. O `gerar_dados.py` para com erro se faltar zoom. |
| Francesca / Misci | `duasLojas`. |
| Looks da Ana: foto grande, legenda, grupos | `looksDaAna.fotoGrande` (`look`, `foto` opcional, `legenda`), `looksDaAna.texto`, `looksDaAna.grupos` (`nome`, `endereco`, `looks` = códigos na ordem). |
| **Foto do cartão de cada peça** (página da loja, páginas de peças, Em alta). Ex.: look de 5 peças mostrando 5 fotos iguais | `fotosDasPecas`: uma linha por peça, `{ peca:'Gravata Pina', foto:'DcbcYlpkfCD', zoom:300, posicao:'54% 35%' }`. `peca` = nome igual à lista de peças. `zoom` aproxima a foto da Ana na peça (100 = inteira); `posicao` escolhe o pedaço. Outra foto: caminho (`'/fotos/CODIGO_2.jpg'`, `'/previa_fotos/nome.jpg'`). `produto:true` = foto de produto com fundo branco, inteira. Conferir abrindo a página da loja (`closetrenault.com/#loja-<nome>`). |

Foto nova mandada pela Ane: converter para .jpg (largura até ~1400 px), salvar em `previa_fotos/`, e usar `'/previa_fotos/<nome>.jpg'`. Roupas e calçados: sempre foto da Ana; foto de produto/modelo só em acessórios.

Depois de editar: `python fonte/gerar_dados.py` — ele confere o arquivo e mostra **"pagina_inicial.js: OK"** (se mostrar ATENÇÃO, corrigir a vírgula/aspas indicada antes de publicar; com erro o site não quebra, mas volta para os cards antigos). Ele também troca o `?v=` do arquivo no `index.html` para o celular baixar a versão nova. Depois, publicar como sempre e conferir no ar.

## Mudar o visual / o código (`codigo/`)
1. `git pull` (sempre).
2. Editar `codigo/src/App.jsx`, `codigo/src/vitrine.css` ou `codigo/src/vitrine.js`.
3. Ver antes de publicar: na pasta `codigo`, `npm run dev` e abrir http://localhost:5188 (usa as fotos e dados reais). Conferir no computador e no celular (janela estreita). Na primeira vez rode `npm install` antes (precisa do Node.js instalado: https://nodejs.org, versão LTS).
4. Montar: na pasta `codigo`, `python montar_site.py` — ele monta, troca `index.html` e `assets/` na raiz e roda o `gerar_dados.py`. Se mostrar ERRO ou "PARE, NÃO PUBLIQUE", corrigir antes.
5. `git add -A` → `git commit -m "<o que mudou>"` → `git push`, esperar ~1 min e conferir em https://closetrenault.com (computador e celular).
- Mudança grande (seção nova, menu novo, cores do site todo)? Descrever para a Ane o que vai ficar diferente e, se ela quiser, mostrar a prévia antes do push.
- Para desfazer uma publicação: `git revert <commit>` e `git push` (nunca `--force`).

## Cuidados
- Nunca apagar fotos sem pedido claro; para tirar algo do site, prefira `OCULTOS`.
- Não editar à mão `assets/` nem `index.html` da raiz: mudar em `codigo/src/` e rodar `python montar_site.py`.
- Não apagar `CNAME` nem `.nojekyll`.
- Depois de publicar, sempre conferir no ar e dizer em uma frase o que mudou.
