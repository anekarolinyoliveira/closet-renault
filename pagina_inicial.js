/* =====================================================================
   CLOSET RENAULT — PÁGINA INICIAL (o que a Ane pode mudar sozinha)
   ---------------------------------------------------------------------
   Aqui ficam os cards, as fotos e os textos destas partes do site:
     1. ENCONTRE A PEÇA  (as faixas grandes com foto)
     2. EM ALTA          (as peças em destaque)
     3. ACESSÓRIOS       (os 4 quadrados)
     4. A ANA EM ...     (as 2 fotos da Mondepars)
     5. DUAS LOJAS       (Francesca e Misci)
     6. LOOKS DA ANA     (a foto grande e a lista de ocasiões)
     7. FOTOS DAS PEÇAS  (a foto do cartão de cada peça)

   COMO ESCREVER
   - Texto sempre entre aspas simples: 'assim'. Se o texto tiver aspas
     simples dentro (ex.: d'água), escreva \' (d\'água).
   - Não apague as vírgulas, colchetes [ ] nem chaves { }.
   - FOTO: o caminho de um arquivo do site, começando com barra.
       Foto principal de um look: só o código, ex. 'DdFX-eqkS5B'
       Outra foto de um look:     '/fotos/CODIGO_2.jpg'
       Foto nova enviada:   salve em previa_fotos/ e use '/previa_fotos/nome.jpg'
   - CÓDIGO DO LOOK: o código do post do Instagram
       instagram.com/closetanarenault/p/DdFX-eqkS5B/  →  'DdFX-eqkS5B'
   - POSICAO (opcional): qual parte da foto aparece quando ela é cortada.
       '50% 50%' = centro · '50% 0%' = topo · '50% 100%' = embaixo
       primeiro número = esquerda/direita, segundo = cima/baixo.
   - Tipos de peça que existem: 'Blusas' (blusas e camisas), 'Camisetas',
       'Regatas e tops', 'Calças', 'Shorts e saias', 'Vestidos', 'Macacões',
       'Conjuntos', 'Blazers', 'Jaquetas e casacos', 'Pijamas', 'Calçados',
       'Bonés', 'Joias', 'Bolsas', 'Óculos, cintos e lenços'

   Depois de mudar: rode  python fonte/gerar_dados.py  e publique
   (veja o CLAUDE.md). Se der algum erro aqui, o site volta sozinho
   para os cards de antes, então nada quebra.
   ===================================================================== */
window.CLOSET_INICIAL = {

  /* 1. ENCONTRE A PEÇA — as faixas, na ordem em que aparecem.
     nome   = título da faixa
     tipos  = quais tipos de peça entram quando a pessoa toca
     foto   = foto da faixa
     posicao, texto = opcionais
     Para tirar uma faixa: apague a linha inteira dela.
     Uma faixa com mais de um tipo vira uma página com filtros (ex.: Blusas e camisas). */
  encontre: [
    { nome:'Blusas e Camisetas',        tipos:['Blusas','Camisetas','Regatas e tops'], foto:'/fotos/DfIdELWj6TS.jpg',                    texto:'Blusas, camisas, camisetas, regatas e tops.' },
    { nome:'Blazers e casacos',       tipos:['Blazers','Jaquetas e casacos'],      foto:'DZBGYI0kfIb',                                 texto:'Alfaiataria, jaquetas, trench coats, quimonos e moletons.' },
    { nome:'Calças',                  tipos:['Calças'],                            foto:'/fotos/DbtCJBzkVkN_3.jpg',                                 texto:'Alfaiataria, jeans, wide leg e boca de sino.' },
    { nome:'Shorts e saias',          tipos:['Shorts e saias'],                    foto:'Dc1uLi6Ea8i',                                 texto:'Shorts de alfaiataria, bermudas e saias.' },
    { nome:'Vestidos',                tipos:['Vestidos'],                          foto:'/previa_fotos/vestidos-preto-tomara-que-caia.jpg', posicao:'54% 0%', texto:'Do tapete vermelho ao dia a dia.' },
    { nome:'Conjuntos',               tipos:['Conjuntos'],                         foto:'Dd3qBZcEWgY',                                 texto:'Conjuntos bordados e moda praia.' },
    { nome:'Macacões',                tipos:['Macacões'],                          foto:'loja-fitlegs-princess',                       texto:'Os macacões que ela usou na casa.' },
    { nome:'Pijamas',                 tipos:['Pijamas'],                           foto:'/previa_fotos/pijamas-listrado-rosa.jpg', posicao:'52% 30%', texto:'Pijamas para ficar em casa com conforto.' },
    { nome:'Bonés da Renault',        tipos:['Bonés'],                             foto:'/previa_fotos/bones-ny-preto.jpg', posicao:'39% 0%', texto:'A coleção de boné da Ana Paula' },
    { nome:'Joias',                   tipos:['Joias'],                             foto:'/previa_fotos/anel-camafeu.jpg', posicao:'45% 45%', texto:'Brincos, colares, pulseiras e broches.' },
    { nome:'Óculos, cintos e lenços', tipos:['Óculos, cintos e lenços'],           foto:'/previa_fotos/oculos-preto.jpg', posicao:'50% 40%', texto:'Os detalhes que fecham o look.' },
    { nome:'Bolsas',                  tipos:['Bolsas'],                            foto:'/previa_fotos/calcas-jeans-bolsa-branca.jpg', posicao:'45% 0%', texto:'Bolsas do dia a dia e de festa.' },
    { nome:'Calçados',                tipos:['Calçados'],                          foto:'/previa_fotos/calcados-bota-azul.jpg?v=2', posicao:'50% 80%', texto:'Scarpins, botas, sandálias, mules e tênis.' },
  ],

  /* 2. EM ALTA
     Jeito automático: para cada tipo da lista, o site pega a peça que mais aparece nos looks.
     Jeito escolhido: escreva em "pecas" um pedaço do nome (loja e/ou peça) de cada peça que
     você quer, na ordem. Ex.: pecas:['Zara Camisa Listrada', 'Santa Lolla Scarpin'].
     Com "pecas" preenchido, o site usa só essas. Vazio [] = automático.
     Peça que não for encontrada é pulada. No automático, só entram peças com link da loja. */
  emAlta: {
    titulo: 'Em alta',
    texto:  'As peças da Ana que todo mundo quer saber onde comprar.',
    pecas:  ['Misci Conjunto blazer e calça bordados', 'Sertão Encantado Camiseta Galo 7 Raios', 'Das Haus Camiseta da Princesa', 'LouLoux Power Boot Bluetim', 'Fitlegs Cacharrel Dedinho Solaris', 'Galeria Asaye Camiseta Desarmar Cores', 'Damaria Conjunto Ana Paula Rosa', 'RS Hype Quimono Linho Puro Bordado Branco'],
    tipos:  ['Vestidos','Conjuntos','Bonés','Jaquetas e casacos','Blazers','Camisetas','Calças','Calçados','Bolsas','Blusas'],
  },

  /* 3. ACESSÓRIOS — os quadrados. "tipo" tem que ser um dos tipos de peça. */
  acessorios: {
    titulo: 'Acessórios',
    texto:  'Bonés, joias, bolsas, óculos, cintos e lenços que a Ana usou.',
    cards: [
      { tipo:'Óculos, cintos e lenços', foto:'/previa_fotos/oculos-preto.jpg', posicao:'50% 40%' },
      { tipo:'Bonés',                   foto:'/fotos/Dfx8O1OEbeu.jpg',         posicao:'50% 30%' },
      { tipo:'Joias',                   foto:'/previa_fotos/anel-camafeu.jpg', posicao:'45% 45%' },
      { tipo:'Bolsas',                  foto:'/fotos/DdAF9y2gHfI_2.jpg',       posicao:'50% 45%' },
    ],
  },

  /* 4. A ANA EM ... — uma loja com 2 fotos lado a lado.
     chamada = a linha pequena de cima (ex.: 'A Ana em', 'Ana Paula Renault em'). Pode mudar à vontade.
     titulo  = o nome grande (ex.: 'Mondepars', 'Ana Paula Renault'). Pode mudar à vontade.
               Vazio = usa o nome da loja.
     loja = nome da loja igual ao da lista de peças (o botão VER AS PEÇAS abre as peças dela).
     look = código do look que abre ao tocar na foto.
     zoom = 'cover' (foto inteira, mais nítida) ou um número para aproximar (130).
     AS DUAS FOTOS TÊM QUE MOSTRAR A ANA DO MESMO TAMANHO e sem perder qualidade:
     hoje as duas estão 'cover'. Evite aproximar: as fotos têm ~700-1000 px e
     ficam borradas com zoom. Se trocar uma foto, escolha uma em que a Ana já
     apareça do tamanho da outra, com 'cover'. Não apague o zoom.
     O python fonte/gerar_dados.py para com erro se alguma foto ficar sem zoom. */
  marca: {
    chamada: 'Ana Paula Renault em',
    titulo:  'Mondepars',
    loja:  'Mondepars',
    texto: 'A Ana de terno: as peças Mondepars que ela usou.',
    fotos: [
      { foto:'/previa_fotos/mondepars-cinza.jpg', look:'loja-domingao-huck', posicao:'50% 20%', zoom:'cover' },
      { foto:'/previa_fotos/mondepars-preto.jpg', look:'DcbcYlpkfCD', posicao:'50% 20%', zoom:'cover' },
    ],
  },

  /* 5. DUAS LOJAS — uma foto e um texto para cada loja. */
  duasLojas: [
    { loja:'Francesca', foto:'/fotos/DZBGYI0kfIb.jpg', look:'DZBGYI0kfIb', posicao:'50% 25%', texto:'A alfaiataria branca que virou marca da Ana.' },
    { loja:'Misci',     foto:'/fotos/Dd3qBZcEWgY.jpg', look:'Dd3qBZcEWgY', posicao:'50% 30%', texto:'Ser brasileiro é abraçar a brasilidade.' },
  ],

  /* 6. LOOKS DA ANA
     fotoGrande: a foto grande ao lado (look = qual look abre; legenda = nome embaixo dela).
     grupos: cada linha da lista. looks = códigos dos looks daquele grupo, na ordem.
     endereco = só letras minúsculas sem acento, sem espaço (vai no link: #looks-da-ana-tv). */
  looksDaAna: {
    texto: 'A produção completa de cada aparição: roupa, sapato, brinco e colar, com o link de todas as peças.',
    fotoGrande: { look:'DdFX-eqkS5B', foto:'', legenda:'Bioderma' },   // foto vazia = foto principal do look
    foraDasFotos: ['Dbn97FhkaxX'],   // looks que NÃO entram na foto grande que passa sozinha
    grupos: [
      { nome:'Programas de TV',         endereco:'tv',        looks:['DcbcYlpkfCD','DYs1rS_xQqt','Dd3qBZcEWgY','loja-domingao-huck','loja-j01-papermoon','loja-acgromann-blazer-branco','loja-tig-patou'] },
      { nome:'Eventos e premiações',    endereco:'eventos',   looks:['DgbU5mFEffg','Dgig04bH3Q9','DdAF9y2gHfI','DdOnlnyDbPG','DZBGYI0kfIb','Dcuf1WAETbg','DcEc_Uzkbyi','DbtCJBzkVkN','Dci2G_ykbBl'] },
      { nome:'Campanhas publicitárias', endereco:'campanhas', looks:['Dgdu6f6Eafc','DZ6ZcX0Ed_G','DdFX-eqkS5B','Dbn97FhkaxX','DbL8JXQkeFl','DbLzfGQEUk6','DbMbHSdkZzt','loja-misci-esteves','Df7gl1rkZZ9','DagGybRkTVu'] },
    ],
  },

  /* 7. FOTOS DAS PEÇAS — a foto do cartão de cada peça (página da loja,
     páginas de peças, Em alta). Peça que não está aqui usa a foto
     principal do look (por isso um look de 5 peças mostra 5 fotos iguais).
     peca    = o nome da peça igual está na lista de peças (maiúsculas e
               acentos não importam)
     foto    = código do look ('DcbcYlpkfCD'), ou caminho ('/fotos/CODIGO_2.jpg',
               '/previa_fotos/nome.jpg', '/modelo_loja/CODIGO.jpg')
     zoom    = opcional: aproxima a foto. 100 = foto inteira, 200 = 2x mais perto.
               Use junto com posicao para mostrar só a peça (ex.: a gravata).
     posicao = opcional: qual parte da foto aparece ('50% 30%')
     produto = opcional: true para foto de produto com fundo branco (aparece
               inteira, sem cortar). Roupas e calçados: de preferência foto da Ana. */
  fotosDasPecas: [
    // Ana/Altas Horas: cada cartão aproxima a foto da Ana na própria peça
    { peca:'Gravata Pina',             foto:'/previa_fotos/peca-gravata-pina.jpg', posicao:'55% 30%' },
    { peca:'Camisa Dua Box',           foto:'/previa_fotos/peca-camisa-dua-box.jpg', posicao:'50% 30%' },
    { peca:'Blazer Kai Lapela Dupla',  foto:'/previa_fotos/peca-blazer-kai-lapela-dupla.jpg', posicao:'50% 30%' },
    { peca:'Calça Kai',                foto:'/previa_fotos/peca-calca-kai.jpg', posicao:'50% 30%' },
    { peca:'Slingback Olivia Preto',   foto:'/modelo_loja/DcbcYlpkfCD.jpg', posicao:'50% 55%' },  // o sapato não aparece na foto da Ana: foto da Vicenza
    { peca:'Camiseta Galo 7 Raios',          canto:'/modelo_loja/DcEc_Uzkbyi.jpg' },   // canto = foto pequena da loja no canto (sem 'foto', fica a foto do look)
    { peca:'Camiseta Desarmar Cores Branca', canto:'/modelo_loja/DaguesNkbV4_2.jpg' },
    { peca:'Blusa Segunda Pele Manga Longa Skin Cropped', canto:'/modelo_loja/Dgig04bH3Q9_2.jpg' },   // TikTok Awards (Look 3): foto principal = Insider; peças da Nega Lora com a foto da Ana de Nega Lora
    { peca:'Saia Envelope Breeze', canto:'/modelo_loja/Dgig04bH3Q9_3.jpg' },
    { peca:'Broche', foto:'/previa_fotos/broche-nega-lora.jpg' },
    { peca:'Bracelete (tamanhos M e G)', foto:'/previa_fotos/braceletes-nega-lora.jpg' },
    { peca:'Regata Clássica Canelada Algodão Off White', foto:'/previa_fotos/regata-rosie.jpg', posicao:'50% 20%', canto:'/modelo_loja/regata-rosie.jpg' },
    { peca:'Bota El Camino Coyote', canto:'/modelo_loja/DdAF9y2gHfI.jpg' },
    { peca:'Pixel (colorido)', canto:'/modelo_loja/DZ3sNL8kc7e.jpg' },
    { peca:'Salto Alto Coque Banana Pop Art', canto:'/modelo_loja/DYs1rS_xQqt.jpg' },
    { peca:'Mais LouLoux da Ana', foto:'/fotos/loja-louloux-loveflyes.jpg?v=2', produto:true, instagram:'https://www.instagram.com/loulouxshoes/',
      links:[ { nome:'Coque Banana', link:'https://www.loulouxshoes.com.br/coque-banana-amarelo' }, { nome:'Love Fly', link:'https://www.loulouxshoes.com.br/love-fly-renault' } ] },
    { peca:'Rino Carmim', canto:'/modelo_loja/louloux-rino-carmim.jpg' },
    { peca:'Rino Mamba', canto:'/modelo_loja/louloux-rino-mamba.jpg' },
    { peca:'Gravata Pina', canto:'/modelo_loja/mondepars-gravata-pina-preta.jpg' },
    { peca:'Camisa Dua Box', canto:'/modelo_loja/mondepars-camisa-dua-box.jpg' },
    { peca:'Blazer Kai Lapela Dupla', canto:'/modelo_loja/mondepars-blazer-kai-lapela-dupla.jpg' },
    { peca:'Calça Kai', canto:'/modelo_loja/mondepars-calca-kai-risca.jpg' },
    { peca:'Blazer Kai Creme', canto:'/modelo_loja/mondepars-blazer-kai-creme.jpg' },
    { peca:'Calça Kai Creme', foto:'/previa_fotos/calca-kai-creme-ana.jpg', posicao:'50% 30%', canto:'/modelo_loja/mondepars-calca-kai-creme.jpg' },
    { peca:'Blazer Kai Cinza Claro', foto:'/previa_fotos/blazer-kai-cinza-ana.jpg', posicao:'50% 20%', canto:'/modelo_loja/mondepars-blazer-kai-cinza-claro.jpg' },
    { peca:'Calça Kai Cinza Claro', canto:'/modelo_loja/mondepars-calca-kai-cinza-claro.jpg' },
    { peca:'Camisa Dua Rosa', foto:'/previa_fotos/camisa-dua-rosa-ana.jpg', posicao:'50% 20%', canto:'/modelo_loja/mondepars-camisa-dua-rosa.jpg' },
    { peca:'Mais Fitlegs da Ana', foto:'/modelo_loja/fitlegs-logo.jpg', produto:true, instagram:'https://www.instagram.com/fitlegsoficial/',
      links:[ { nome:'Top Tie Dye', link:'https://www.fitlegs.com.br/products/top-cropped-shiny-tie-dye-brisa-azul', foto:'/modelo_loja/fitlegs-top-tie-dye.jpg' },
              { nome:'Top Bronze', link:'https://www.fitlegs.com.br/products/top-cropped-shiny-bronze-glow', foto:'/modelo_loja/fitlegs-top-bronze.jpg' },
              { nome:'Legging Bronze', link:'https://www.fitlegs.com.br/products/legging-shiny-bronze-glow', foto:'/modelo_loja/fitlegs-legging-bronze.jpg' },
              { nome:'Top Selva', link:'https://www.fitlegs.com.br/products/top-basic-shiny-poder-da-selva-black', foto:'/modelo_loja/fitlegs-top-selva.jpg' },
              { nome:'Legging Selva', link:'https://www.fitlegs.com.br/products/legging-shiny-poder-da-selva-black', foto:'/modelo_loja/fitlegs-legging-selva.jpg' } ] },
    { peca:'Macacão Lycra Princess Preto', canto:'/modelo_loja/fitlegs-macacao-princess.jpg' },
    { peca:'Macacão Twist Shiny Secret Garden Sky', canto:'/modelo_loja/fitlegs-macacao-twist.jpg' },
    { peca:'Mais Nega Lora da Ana', foto:'/modelo_loja/negalora-logo.jpg', produto:true, instagram:'https://www.instagram.com/negaloraacessorios/',
      links:[ { nome:'Brinco Lagosta', link:'https://www.negaloraacessorios.com/product-page/brinco-lagosta', foto:'/modelo_loja/negalora-brinco-lagosta.jpg' },
              { nome:'Mix Iansã', link:'https://www.negaloraacessorios.com/product-page/mix-ians%C3%A3', foto:'/modelo_loja/negalora-mix-iansa.jpg' } ] },
    { peca:'Choker Bandana e Bandana Lisa',
      links:[ { nome:'Choker Bandana', link:'https://www.negaloraacessorios.com/product-page/c%C3%B3pia-de-choker-bandana-1', foto:'/modelo_loja/negalora-choker-bandana.jpg' },
              { nome:'Bandana Lisa', link:'https://www.negaloraacessorios.com/product-page/bandana-lisa' } ] },
    { peca:'Camisa Listrada e Calça Pijama ZW Collection',
      links:[ { nome:'Camisa', link:'https://www.zara.com/br/pt/camisa-listrada-jacquard-zw-collection-p09479992.html?v1=573167896' },
              { nome:'Calça', link:'https://www.zara.com/br/pt/search?searchTerm=cal%C3%A7a%20pijama%20estruturada%20zw%20collection' } ] },
    { peca:'Jeans ZW Collection Barrel Cintura Média (ref 9632/269/406)', foto:'/previa_fotos/jeans-zw-barrel-ana.jpg', posicao:'50% 20%', canto:'/modelo_loja/zara-jeans-barrel.jpg' },
    { peca:'Sandália de Salto com Tiras Cruzadas (ref 3398/710/420)', foto:'/previa_fotos/sandalia-tiras-zara.jpg', posicao:'50% 40%', canto:'/modelo_loja/Df7gl1rkZZ9.jpg' },
    { peca:'Saia Bordados Franjas ZW Collection', canto:'/modelo_loja/zara-saia-bordados.jpg' },
    { peca:'Moletom Interlock com Capuz – Azulão (ref 3641/814/420)', canto:'/modelo_loja/zara-moletom-azulao.jpg' },
    { peca:'Blazer ajustado gola smoking ZW (ref 2320/178)', canto:'/modelo_loja/zara-blazer-smoking.jpg' },
    { peca:'Blazer e Calça Esteves Lã Fria',
      links:[ { nome:'Blazer', link:'https://www.misci.com/blazer-esteves-la-fria-000407001/p' },
              { nome:'Calça', link:'https://www.misci.com/calca%20esteves%20la%20fria?_q=calca%20esteves%20la%20fria&map=ft' } ] },
    { peca:'Camisa Papermoon White', canto:'/modelo_loja/j01-camisa-papermoon.jpg' },
    { peca:'Calça Papermoon White', canto:'/modelo_loja/j01-calca-papermoon.jpg' },
    { peca:'Scarpin Gia Cinza', canto:'/modelo_loja/francesca-scarpin-gia-cinza.jpg' },
    { peca:'Blazer Alfaiataria Oversized Branco', canto:'/modelo_loja/acgromann-blazer-branco.jpg' },
    { peca:'Calça Alfaiataria Ampla Preto', canto:'/modelo_loja/acgromann-calca-ampla-preta.jpg' },
    { peca:'Body Cavado Tricot Preto', canto:'/modelo_loja/acgromann-body-tricot-preto.jpg' },
    { peca:'Blazer Alfaiataria a Fio Patou Heavy Off White', canto:'/modelo_loja/tig-blazer-patou.jpg' },
    { peca:'Calça Alfaiataria a Fio Crepe Heavy Patou Off White', canto:'/modelo_loja/tig-calca-patou.jpg' },
    { peca:'Scarpin Lexi Couro Branco', canto:'/modelo_loja/schutz-scarpin-lexi-branco.jpg' },
    { peca:'Boné UAI Bege', canto:'/modelo_loja/uai-bone-bege.jpg' },
    { peca:'Boné New York Laranja', canto:'/modelo_loja/loavies-bone-ny-laranja.jpg' },
    { peca:'Power Boot Bluetim',       foto:'/previa_fotos/peca-power-boot-bluetim.jpg', posicao:'50% 60%', canto:'/modelo_loja/DdOnlnyDbPG.jpg' },
  ],

  /* 9. ORDEM DAS ABAS DE PEÇAS — a ordem dos cartões dentro de uma aba (ex.: Bonés da Renault).
     Nome do tipo (lista no topo) → códigos dos looks, na ordem. O que não estiver na lista vem depois, na ordem de sempre. */
  ordemDasAbas: {
    'Bonés': ['loja-uai-bone-bege', 'loja-gilo-iemanja', 'DgYniBtEUrN', 'Dfx8O1OEbeu', 'De7VV_VEca5', 'DckQ8TtEbtF', 'loja-mondepars-bone-marrom', 'loja-bershka-ny', 'DcJ1uNCD3A8', 'DfpXo2uEWbw', 'DgIIgLzkW21', 'Dg6XNKWRVzr', 'loja-disney-mickey', 'loja-youcom-positano', 'Dd1b550Echi', 'DeINWYSkUmD', 'Dc9sNBLEdDO', 'DaguesNkbV4'],
  },

  /* 10. ORDEM DAS LOJAS — a ordem dos cartões na página de uma loja (ex.: Mondepars).
     Nome da loja → nomes das peças (iguais à lista de peças), na ordem. O que não estiver na lista vem depois. */
  ordemDasLojas: {
    'Zara': ['Saia Bordados Franjas ZW Collection','Blazer ajustado gola smoking ZW (ref 2320/178)','Moletom Interlock com Capuz – Azulão (ref 3641/814/420)','Jeans ZW Collection Barrel Cintura Média (ref 9632/269/406)','Sandália de Salto com Tiras Cruzadas (ref 3398/710/420)','Vestido Assimétrico com Renda Branco Marfim','Camisa Listrada e Calça Pijama ZW Collection'],
    'Nega Lora Acessórios': ['Brincos dourados','Choker Bandana e Bandana Lisa','Brinco Renault','Broche','Bracelete (tamanhos M e G)','Mais Nega Lora da Ana'],
    'Mondepars': ['Blazer Kai Creme', 'Calça Kai Creme', 'Blazer Kai Cinza Claro', 'Camisa Dua Rosa', 'Calça Kai Cinza Claro', 'Blazer Kai Lapela Dupla', 'Camisa Dua Box', 'Calça Kai', 'Gravata Pina', 'Boné Azul Marinho', 'Boné Dad Hat Marrom', 'Bootcut Jeans (R$ 860)'],
  },

  /* 8. MENSAGENS DE FÃS — recado de quem deu o presente, aparece num quadrinho abaixo da data quando abre o look.
     look = código do look · texto = a mensagem · de = nome ou @ do fã (opcional, pode apagar) */
  mensagensDeFas: [
    { look:'loja-uai-bone-bege', texto:'Eu e mais algumas fãs queríamos dar um presente de aniversário para a Ana e, sabendo o quanto ela gosta de bonés, procuramos algo que tivesse um significado especial. Foi assim que encontramos a UAI Soul, uma marca que celebra a alma mineira. Como ela tem tanto orgulho das suas raízes, achamos que não poderia ter mais a ver com ela. Foi muito especial ver as fotos e os vídeos dela usando o boné e perceber que ela gostou do nosso presente!', de:'@dudaamarie @heloizelima @TaipaeFogo @ThataCoelho @Mayhem_31 @porragio @midnightfngirl @lainessandero @yeahrenault' },
    { look:'DfpXo2uEWbw', texto:'Um boné, quatro fãs e muito carinho envolvido! Foi muito especial escolher esse presente, e mais especial ainda ver a Ana usando! Mais do que um boné, foi um pedacinho do carinho de nós quatro chegando até ela!', de:'@ddllover_ @lovezjubs @vilanellewife @itxsvick' },
    { look:'De7VV_VEca5', texto:'Escolhi esse boné porque acredito que “samba é reza” traduz muito da sua essência: essa força, essa entrega e essa capacidade de transformar sentimento em expressão. E te ver usando me fez ainda mais feliz: minha cartinha chegou, você sabe um pouquinho do que sinto e do quanto me transformou. Às vezes, o carinho encontra o caminho!', de:'Anna Beatriz Gimenes' },
    { look:'DgIIgLzkW21', texto:'Queríamos dar algo que fosse especial e, quando vimos a frase, pensamos: é dela! Além do mais, nos permitiu demonstrar um pouco do carinho que duas amigas de longa data sentem por ela.', de:'@lovxrnlt @giiselin_' },
  ],
};
