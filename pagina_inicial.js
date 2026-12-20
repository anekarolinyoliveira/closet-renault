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
    { nome:'Vestidos',                tipos:['Vestidos'],                          foto:'DgbU5mFEffg',                                 texto:'Do tapete vermelho do TikTok Awards ao dia a dia.' },
    { nome:'Calças',                  tipos:['Calças'],                            foto:'DbtCJBzkVkN',                                 texto:'Alfaiataria, jeans, wide leg e boca de sino.' },
    { nome:'Blusas e camisas',        tipos:['Blusas','Camisetas','Regatas e tops'], foto:'/fotos/DfIdELWj6TS.jpg',                    texto:'Blusas, camisas, camisetas, regatas e tops.' },
    { nome:'Blazers e casacos',       tipos:['Blazers','Jaquetas e casacos'],      foto:'DZBGYI0kfIb',                                 texto:'Alfaiataria, jaquetas, trench coats, quimonos e moletons.' },
    { nome:'Calçados',                tipos:['Calçados'],                          foto:'/previa_fotos/calcados-bota-azul.jpg', posicao:'50% 0%', texto:'Scarpins, botas, sandálias, mules e tênis.' },
    { nome:'Camisetas',               tipos:['Camisetas'],                         foto:'/fotos/Dd2DZxPDyop.jpg',   posicao:'50% 35%', texto:'As estampadas que viraram assunto.' },
    { nome:'Regatas e tops',          tipos:['Regatas e tops'],                    foto:'/previa_fotos/regatas-branca-jeans.jpg', posicao:'48% 0%', texto:'Regatas, croppeds e bodies.' },
    { nome:'Shorts e saias',          tipos:['Shorts e saias'],                    foto:'Dc1uLi6Ea8i',                                 texto:'Shorts de alfaiataria, bermudas e saias.' },
    { nome:'Macacões',                tipos:['Macacões'],                          foto:'loja-fitlegs-princess',                       texto:'Os macacões que ela usou na casa.' },
    { nome:'Conjuntos',               tipos:['Conjuntos'],                         foto:'Dd3qBZcEWgY',                                 texto:'Conjuntos bordados e moda praia.' },
    { nome:'Jaquetas e casacos',      tipos:['Jaquetas e casacos'],                foto:'/previa_fotos/jaquetas-trench-caramelo.jpg', posicao:'48% 30%', texto:'Trench coats, couro, quimonos e moletons.' },
    { nome:'Pijamas',                 tipos:['Pijamas'],                           foto:'/previa_fotos/pijamas-listrado-rosa.jpg', posicao:'52% 30%', texto:'Pijamas para ficar em casa com conforto.' },
    { nome:'Bonés',                   tipos:['Bonés'],                             foto:'Dc9sNBLEdDO',                                 texto:'Os bonés com frase que ela adora.' },
    { nome:'Joias',                   tipos:['Joias'],                             foto:'/previa_fotos/anel-camafeu.jpg', posicao:'45% 45%', texto:'Brincos, colares, pulseiras e broches.' },
    { nome:'Bolsas',                  tipos:['Bolsas'],                            foto:'DcpKVbfgLUZ',              posicao:'80% 88%', texto:'Bolsas do dia a dia e de festa.' },
    { nome:'Óculos, cintos e lenços', tipos:['Óculos, cintos e lenços'],           foto:'/previa_fotos/oculos-preto.jpg', posicao:'50% 40%', texto:'Os detalhes que fecham o look.' },
  ],

  /* 2. EM ALTA
     Jeito automático: para cada tipo da lista, o site pega a peça que mais aparece nos looks.
     Jeito escolhido: escreva em "pecas" um pedaço do nome (loja e/ou peça) de cada peça que
     você quer, na ordem. Ex.: pecas:['Zara Camisa Listrada', 'Santa Lolla Scarpin'].
     Com "pecas" preenchido, o site usa só essas. Vazio [] = automático.
     Peça que não for encontrada é pulada. No automático, só entram peças com link da loja. */
  emAlta: {
    titulo: 'Em alta',
    texto:  'O estilo que a Ana mais repete: as peças que mais aparecem nos looks dela.',
    pecas:  [],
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
     loja = nome da loja igual ao da lista de peças (o botão abre as peças dela).
     look = código do look que abre ao tocar na foto. */
  marca: {
    loja:  'Mondepars',
    texto: 'Do terno creme da Kérastase ao terno preto do Altas Horas: a alfaiataria Mondepars que a Ana usou.',
    fotos: [
      { foto:'/fotos/DZ6ZcX0Ed_G.jpg', look:'DZ6ZcX0Ed_G', posicao:'50% 25%' },
      { foto:'/fotos/DcbcYlpkfCD.jpg', look:'DcbcYlpkfCD', posicao:'50% 0%' },
    ],
  },

  /* 5. DUAS LOJAS — uma foto e um texto para cada loja. */
  duasLojas: [
    { loja:'Francesca', foto:'/fotos/DZBGYI0kfIb.jpg', look:'DZBGYI0kfIb', posicao:'50% 25%', texto:'A alfaiataria branca que virou marca da Ana.' },
    { loja:'Misci',     foto:'/fotos/Dd3qBZcEWgY.jpg', look:'Dd3qBZcEWgY', posicao:'50% 30%', texto:'O conjunto de alfaiataria da TV e outras peças da marca.' },
  ],

  /* 6. LOOKS DA ANA
     fotoGrande: a foto grande ao lado (look = qual look abre; legenda = nome embaixo dela).
     grupos: cada linha da lista. looks = códigos dos looks daquele grupo, na ordem.
     endereco = só letras minúsculas sem acento, sem espaço (vai no link: #looks-da-ana-tv). */
  looksDaAna: {
    texto: 'A produção completa de cada aparição: roupa, sapato, brinco e colar, com o link de todas as peças.',
    fotoGrande: { look:'DdFX-eqkS5B', foto:'', legenda:'Bioderma' },   // foto vazia = foto principal do look
    grupos: [
      { nome:'Programas de TV',         endereco:'tv',        looks:['DcbcYlpkfCD','DYs1rS_xQqt','Dd3qBZcEWgY'] },
      { nome:'Eventos e premiações',    endereco:'eventos',   looks:['DgbU5mFEffg','Dgig04bH3Q9','DdAF9y2gHfI','DdOnlnyDbPG','DZBGYI0kfIb','Dcuf1WAETbg','DcEc_Uzkbyi','DbtCJBzkVkN','Dci2G_ykbBl'] },
      { nome:'Campanhas publicitárias', endereco:'campanhas', looks:['Dgdu6f6Eafc','DZ6ZcX0Ed_G','DdFX-eqkS5B'] },
    ],
  },
};
