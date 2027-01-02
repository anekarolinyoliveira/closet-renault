"""Gera data.js (na raiz do site) a partir de fonte/pecas_inicial.md.

Rodar da raiz do repositório:   python fonte/gerar_dados.py
Depois: git add -A && git commit -m "..." && git push   (o GitHub Pages publica em ~1 min)

Fotos lidas da raiz do repositório:
  fotos/<id>.jpg         foto principal da Ana (obrigatória)
  fotos/<id>_2.jpg ...   fotos extras da Ana no mesmo look
  destaque/<id>.jpg      versão limpa da foto principal (se existir, o cartão usa ESTA)
  modelo_loja/<id>.jpg   foto da loja (modelo ou produto); <id>_2.jpg = segunda foto da loja
Também troca o ?v= do data.js no index.html, para o navegador não mostrar a lista antiga.
"""
import re, json, os, time

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))   # raiz do repositório
MD = os.path.join(HERE, 'fonte', 'pecas_inicial.md')
s = open(MD, encoding='utf-8').read()

posts = {}
def add(pid, piece):
    posts.setdefault(pid, {'id': pid, 'date': '', 'pieces': []})['pieces'].append(piece)

sec = ''
for line in s.split('\n'):
    if line.startswith('## '):
        sec = line
    if not line.startswith('|'):
        continue
    cells = [c.strip() for c in line.strip().strip('|').split('|')]
    if cells[0] in ('#', 'Post') or set(cells[0]) <= set('-: '):
        continue
    if 'com loja e preço' in sec:
        n, pid, date, loja, peca, preco, site, st, link = cells[:9]
        m = re.search(r'\((http[^)]+)\)', link)
        add(pid, {'loja': loja, 'peca': peca, 'preco': preco.replace('R$', '').strip(),
                  'link': m.group(1) if m else '', 'tipo': link[:1] if m else '', 'st': st})
        posts[pid]['date'] = date
    elif 'Esgotadas' in sec:
        pid, loja, peca, obs = cells[:4]
        m = re.search(r'\(link: ([^)]+)\)', obs)
        add(pid, {'loja': loja, 'peca': peca, 'preco': '', 'link': 'https://www.' + m.group(1) if m else '',
                  'tipo': '🏬' if m else '', 'st': '⚠️', 'obs': re.sub(r'\s*\(link: [^)]+\)', '', obs)})
for line in s.split('\n'):
    m = re.match(r'- (\w[\w-]{10}) — (.+?) \((@[\w.]+)', line)
    if m:
        lk = re.search(r'\[link: (http[^\]]+)\]', line)  # presente com link do Instagram de quem fez (pedido da Ane, 2026-12-16)
        if lk:
            add(m.group(1), {'loja': m.group(3), 'peca': m.group(2), 'preco': '', 'link': lk.group(1), 'tipo': '📷',
                             'st': '🎁', 'obs': ''})
        else:
            add(m.group(1), {'loja': m.group(3), 'peca': m.group(2), 'preco': '', 'link': '', 'tipo': '',
                             'st': '🎁', 'obs': 'presente de fã, não está à venda'})

# datas dos posts que não estão na tabela principal
DATES = {'DdOnlnyDbPG': '12/09', 'DdfA5Y9ER5D': '19/09', 'Dd45CxUEYYm': '29/09', 'DeQgd3Tkada': '08/10',
         'Dfx8O1OEbeu': '15/11', 'DbHSmf2EbeK': '22/07', 'DboWpFSj4_v': '04/08', 'DZ6ZcX0Ed_G': '22/06',
         'Datky9kEYoW': '12/07', 'DZ-mVsfkRcs': '24/06', 'DbtCJBzkVkN': '06/08', 'DgbU5mFEffg': '01/12',
         'Dgczj4iEZpz': '02/12', 'DgIIgLzkW21': '24/11', 'DfpXo2uEWbw': '12/11', 'De7VV_VEca5': '25/10',
         'DeIY2WhkSid': '05/10', 'Dd3qBZcEWgY': '29/09', 'DgYniBtEUrN': '30/11'}
EVENTS = {'Dgig04bH3Q9': 'TikTok Awards BR 26', 'DgbU5mFEffg': 'TikTok Awards BR 26',
          'Dgdu6f6Eafc': 'Ana Paula Renault para Campari',
          'DdAF9y2gHfI': 'Rock in Rio', 'DdAL3NTAKO-': 'Rock in Rio', 'DdARJ-RgICp': 'Rock in Rio',
          'DdAdx1EANMo': 'Rock in Rio', 'DdArLBtAFuf': 'Rock in Rio',
          'Dcuf1WAETbg': 'Ana/Practical Magic 2', 'DdHW2WlkSC7': 'Premiere em Los Angeles', 'DbLzfGQEUk6': 'Ana - Carrie Bradshaw', 'DbL8JXQkeFl': 'Ana - Samantha Jones', 'DbMbHSdkZzt': 'Ana - Charlotte York', 'Dc1uLi6Ea8i': 'Look - Los Angeles',
          'DYs1rS_xQqt': 'Ana/Encontro', 'DYs0HXWR4Co': 'Encontro com Patricia Poeta',
          'DYtM6dzxUqe': 'Presente de Patricia Poeta', 'DZBGYI0kfIb': 'Ana na Rio2C', 'DcEc_Uzkbyi': 'Ana no SP2B', 'DcohYyiACRh': 'Ana - Loungerie', 'DckQ8TtEbtF': 'Boné: Mondepars', 'Db6opCqEW7p': 'Ana - Look BRUXONA', 'DZ6ZcX0Ed_G': 'Ana - Kérastase', 'DZ-hRQPEXJl': 'Adidas + Reebok',
          'DffICJIkZd4': 'Rock The Mountain', 'DaguesNkbV4': 'Galeria Asaye no BBB 26',
          'DcKCNAOkR0G': 'Lançamento Fitlegs', 'DaJhlz6kSJp': 'Feita para a Ana',
          'loja-dunia-kimono': 'Atelier Dunia Oliveira no BBB 26', 'loja-louloux-loveflyes': 'LouLoux Shoes no BBB 26', 'loja-negalora-bbb': 'Nega Lora Acessórios no BBB 26', 'loja-amapo-reta': 'Amapô Jeans no BBB 26', 'Dg6XNKWRVzr': 'Boné Polo Ralph Lauren', 'DgYniBtEUrN': 'Boné Warner Bros.', 'Dg_BWJlEdbN': 'Calça Fiji RS Hype', 'loja-fitlegs-princess': 'Fitlegs no BBB 26', 'loja-damaria-rosa': 'Damaria no BBB 26', 'loja-sertao-amuleto': 'Sertão Encantado no BBB 26', 'loja-rshype-quimono-preto': 'RS Hype no BBB 26', 'loja-agayu-iemanja': 'Agayu Brand no BBB 26',
          'DbtCJBzkVkN': 'Look - Summit Mulheres nas Profissões 2026', 'DdFX-eqkS5B': 'Look trench camelo', 'DdOnlnyDbPG': 'Look - Rock In Rio (2º Dia)'}  # 2026-12-08: terno = um look só (pedido da Ane)
SO_MES = {'loja-disney-mickey'}  # só se sabe o mês: mostra 'Junho de 2026' (dia 30 só para ir no fim da aba)
MESES = dict(zip(['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'],
                 ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro',
                  'outubro', 'novembro', 'dezembro']))

# cupom na peça: "Nome (cupom CODIGO)" vira peca="Nome" + cupom="CODIGO" (aba Cupons, 2026-12-08)
for p in posts.values():
    for x in p['pieces']:
        m = re.search(r'\s*\(cupom ([\w-]+)\)', x['peca'])
        if m:
            x['cupom'] = m.group(1); x['peca'] = x['peca'].replace(m.group(0), '').strip()
        if x['preco'].strip() in ('?', '-'):
            x['preco'] = ''
# look do blazer azul (2026-12-09): blazer Zara + regata Rosie + jeans Mondepars num look só, data do blazer, blazer primeiro
b = posts.get('DdOnlnyDbPG')
if b:
    b['date'] = '12/09'
    b['pieces'].sort(key=lambda x: 0 if 'Blazer' in x['peca'] else (1 if 'Regata' in x['peca'] else (3 if 'Boot Bluetim' in x['peca'] else 2)))  # bota por último
# look Carrie Bradshaw (2026-12-09): vestido Alphorria + jaqueta Francesca + brinco e colar Isa Bahia + sandália Botti (4 posts de julho) num look só, data e foto do vestido
cb = posts.get('DbLzfGQEUk6')
if cb:
    cb['date'] = '24/07'
    _ordem = ['Vestido', 'Jaqueta', 'Brinco', 'Colar', 'Sandália']
    cb['pieces'].sort(key=lambda x: next((i for i, k in enumerate(_ordem) if k in x['peca']), 9))
# look Samantha Jones (2026-12-09): blazer Amissima + camisola Loungerie + scarpin Schutz (3 posts de julho) num look só, data e foto do blazer
sj = posts.get('DbL8JXQkeFl')
if sj:
    sj['date'] = '24/07'
    _ordem = ['Blazer', 'Camisola', 'Scarpin']
    sj['pieces'].sort(key=lambda x: next((i for i, k in enumerate(_ordem) if k in x['peca']), 9))
# look Charlotte York (2026-12-09): blusa zíper + shorts preto Têre Studio (2 posts de 24/07) num look só, foto nova do Drive como principal
cy = posts.get('DbMbHSdkZzt')
if cy:
    cy['date'] = '24/07'
    _ordem = ['Blusa', 'Shorts']
    cy['pieces'].sort(key=lambda x: next((i for i, k in enumerate(_ordem) if k in x['peca']), 9))
# look Kérastase (2026-12-09): blazer + calça Kai Mondepars + scarpin Gia Francesca (2 posts de 22/06) num look só, foto do blazer como principal
kr = posts.get('DZ6ZcX0Ed_G')
if kr:
    kr['date'] = '22/06'
    _ordem = ['Blazer', 'Calça', 'Scarpin']
    kr['pieces'].sort(key=lambda x: next((i for i, k in enumerate(_ordem) if k in x['peca']), 9))
# primeira peça do terno = o blazer
t = posts.get('DbtCJBzkVkN')
if t:
    t['pieces'].sort(key=lambda x: 0 if 'Blazer' in x['peca'] else 1)

OCULTOS = {'Dd45CxUEYYm', 'DboWpFSj4_v'}  # mule Santa Lolla tirado de novo em 2026-12-17; looks tirados do site a pedido (sandália Corello 2026-12-08; mule Santa Lolla voltou com link em 2026-12-09); continuam no pecas_inicial.md
for _o in OCULTOS:
    posts.pop(_o, None)

NOMES = {'DagGybRkTVu': 'Ana - Bioderma Atoderm', 'DgbU5mFEffg': 'TikTok Awards (Look 2)', 'DbL8JXQkeFl': 'Ana - Ayra By Greystar (SJ)', 'DbLzfGQEUk6': 'Ana - Ayra By Greystar (CB)', 'DbMbHSdkZzt': 'Ana - Ayra By Greystar (CY)', 'Dgig04bH3Q9': 'TikTok Awards (Look 3)', 'Dgdu6f6Eafc': 'Ana - Campari', 'loja-terreiro-bruxona': 'Ana X Terreiro Urbano', 'loja-disney-mickey': 'Ana X Disney Parks', 'loja-bershka-ny': 'Ana X Bershka', 'loja-youcom-positano': 'Ana X Youcom', 'loja-mondepars-bone-marrom': 'Ana X Mondepars (boné)', 'loja-gilo-iemanja': 'Ana X Gilo', 'loja-misci-esteves': 'Ana - Ayra By Greystar (MH)', 'loja-j01-papermoon': 'Ana/Mais Você', 'loja-acgromann-blazer-branco': 'Ana/Saia Justa', 'loja-tig-patou': 'Ana/Fantástico', 'DcbcYlpkfCD': 'Ana/Altas Horas', 'DbtCJBzkVkN': 'Look, Ana, Summit Mulheres Nas Profissões', 'DcEc_Uzkbyi': 'Look - Ana, SP2B', 'Dci2G_ykbBl': 'Look - Ana, Startup Summit', 'DcKCNAOkR0G': 'Ana X FitLegs', 'DcO20iakf0b': 'Ana X Agayu Brand', 'DcJvEKeETEM': 'Ana X Asaye', 'DcmidTekXPn': 'Ana X Sertão', 'DcmoFxLEQTo': 'Ana X RS Hype', 'Dbn97FhkaxX': 'Ana - Bioderma Photoderm', 'DcmdWMgkV9m': 'Ana X Damaria', 'Dd3qBZcEWgY': 'Ana/Blogueirinha', 'DdFX-eqkS5B': 'Ana - Bioderma', 'DdAF9y2gHfI': 'Look - Rock in Rio (1º dia)', 'Dc9sNBLEdDO': 'Boné: Venice Trucker', 'Dd2DZxPDyop': 'Ana X Viva Shop', 'Dd2MuC1kbSr': 'Ana X Amapô Jeans', 'Dd1IpQhkcnd': 'Ana X Lela Brandão Co.', 'DdfoL6jkZzL': 'Ana X Bershka', 'DdgpJv9EZ5q': 'Ana X Birkenstock', 'DdXUNJSkRwS': 'Ana X Virginia Cavalheiro', 'Dc2AccGEZis': 'Ana em Los Angeles 1', 'Dc1uLi6Ea8i': 'Ana em Los Angeles 2', 'DdKl8EdgGrp': 'Ana em Los Angeles 3', 'DdXPgmqkb4X': 'Ana X Damaria', 'DdPzZX1kaiZ': 'Ana X Aviator Nation', 'DfIdELWj6TS': 'Ana X Terreiro Urbano', 'DfDdmR2Ec4C': 'Ana X Lela Brandão Co.', 'DeiHJhTEZfW': 'Ana X Miss Victtoria', 'DeiNi7-kath': 'Ana - Vestido Talguí', 'DeiZostkYF6': 'Ana X KOZZE', 'DeQgd3Tkada': 'Camisetão: Alma brasileira', 'DeIGMdED5gR': 'Camisetão: Feito no Brasil', 'Df7gl1rkZZ9': 'Ana - Tim', 'Df2F1hjkZge': 'Ana X Cori', 'DffICJIkZd4': 'Ana X Das Haus', 'loja-domingao-huck': 'Ana/Domingão com Huck'}  # nome no cartão E no título ao abrir (pedido da Ane, 2026-12-17)
EVENTS.update(NOMES)
EVENTS.update({'DbL8JXQkeFl': 'Look Samantha Jones', 'DbLzfGQEUk6': 'Look Carrie Bradshaw', 'DbMbHSdkZzt': 'Look Charlotte York'})  # título ao abrir diferente do nome do card (pedido da Ane, 2026-12-21)
FOTO_NOVA = {'loja-louloux-loveflyes': '2', 'loja-disney-mickey': '2', 'DdFX-eqkS5B': '2', 'Dgdu6f6Eafc': '2', 'DcpKVbfgLUZ': '2', 'Dagk_E6kaj9': '2', 'DbtCJBzkVkN': '2', 'DagGybRkTVu': '2', 'Dbn97FhkaxX': '2', 'Dgig04bH3Q9': '2', 'DgYniBtEUrN': '2', 'Dci2G_ykbBl': '2', 'Dd3qBZcEWgY': '2', 'Df7gl1rkZZ9': '3', 'DYs1rS_xQqt': '3', 'DZ6ZcX0Ed_G': '2'}  # foto principal trocada (só looks SEM destaque/): o celular baixa a nova
CAPA_ANA = {'loja-loavies-bone-ny', 'loja-uai-bone-bege', 'loja-tig-patou', 'loja-acgromann-blazer-branco', 'loja-j01-papermoon', 'loja-terreiro-bruxona', 'loja-bershka-ny', 'loja-youcom-positano', 'loja-mondepars-bone-marrom', 'loja-gilo-iemanja', 'loja-negalora-bbb', 'loja-domingao-huck', 'DffICJIkZd4', 'DgYniBtEUrN', 'DfpXo2uEWbw', 'DgIIgLzkW21', 'Dfx8O1OEbeu', 'Df2F1hjkZge', 'Df7gl1rkZZ9', 'De7VV_VEca5', 'DeINWYSkUmD', 'DeiZostkYF6', 'DeiNi7-kath', 'DeiHJhTEZfW', 'DfDdmR2Ec4C', 'DfIdELWj6TS', 'Dc1uLi6Ea8i', 'Dc2AccGEZis', 'DdKl8EdgGrp', 'DdXUNJSkRwS', 'DdgpJv9EZ5q', 'DdfoL6jkZzL', 'Dd1IpQhkcnd', 'Dd2DZxPDyop', 'Dd2MuC1kbSr', 'DdAF9y2gHfI', 'DdFX-eqkS5B', 'Dd3qBZcEWgY', 'Dbn97FhkaxX', 'DbtCJBzkVkN', 'Db6opCqEW7p', 'DcEc_Uzkbyi', 'DcO20iakf0b', 'DcbcYlpkfCD', 'Dci2G_ykbBl', 'DckQ8TtEbtF', 'DcmoFxLEQTo', 'DcohYyiACRh', 'DcpKVbfgLUZ', 'Dcuf1WAETbg', 'DagGybRkTVu', 'DaRUceaEcwC', 'Dagk_E6kaj9', 'DaqZvaAETh1', 'Datky9kEYoW', 'DbMbHSdkZzt', 'DbLzfGQEUk6', 'DbL8JXQkeFl', 'DaItqaKER_g', 'loja-amapo-reta', 'DZAl5S_kW_1', 'DZu_PRtkULg', 'DZn8-8QEar_', 'DYtM6dzxUqe', 'DY6CydXERDP', 'DY5IARqkXjO', 'DZBGYI0kfIb', 'DZ-hRQPEXJl', 'DZ6ZcX0Ed_G', 'loja-louloux-loveflyes', 'loja-fitlegs-princess', 'loja-sertao-amuleto', 'loja-agayu-iemanja', 'loja-damaria-rosa', 'loja-rshype-quimono-preto', 'DaguesNkbV4', 'DZ3sNL8kc7e', 'DYs1rS_xQqt', 'DeQgd3Tkada', 'DeIGMdED5gR', 'DcJ1uNCD3A8', 'DcJvEKeETEM', 'DdXPgmqkb4X', 'DdOnlnyDbPG', 'DgbU5mFEffg', 'Dgczj4iEZpz', 'Dgig04bH3Q9', 'DgfeaHQkcbO', 'DcmidTekXPn', 'DcKCNAOkR0G'}  # foto da Ana grande na capa do cartão, foto da loja pequena no canto (pedido 2026-12-08)
CALCAS = {'DdKl8EdgGrp', 'DZAl5S_kW_1'}  # recortes de calça: cabide de presilha
looks = []
for p in posts.values():
    d = p['date'] or DATES[p['id']]
    dd, mm = d.split('/')
    stores = []
    for x in p['pieces']:
        if x['loja'] not in stores:
            stores.append(x['loja'])
    first, n = p['pieces'][0], len(p['pieces'])
    short = first['peca'] if n == 1 else ' + '.join(stores[:2]) + (' + mais' if len(stores) > 2 else '')
    if p['id'] == 'DbtCJBzkVkN':
        short = 'Look - Summit Mulheres nas Profissões 2026'  # novo nome (pedido 2026-12-09)
    if p['id'] == 'DdAF9y2gHfI':
        short = 'Look Rock in Rio'  # 2026-12-09: os 5 posts do Rock in Rio viraram um look só
    if p['id'] == 'DdFX-eqkS5B':
        short = 'Look trench camelo'  # 2026-12-09: trench + camisa + shorts (3 posts de 09/09; óculos separado a pedido) num look só
    if p['id'] == 'Dc1uLi6Ea8i':
        short = 'Look - Los Angeles'  # 2026-12-09: camisa Cohí + shorts NK + Rino Carmim (3 posts de 03/09) num look só, foto da camisa como principal
    if p['id'] == 'DbLzfGQEUk6':
        short = 'Ana - Carrie Bradshaw'
    if p['id'] == 'DbL8JXQkeFl':
        short = 'Ana - Samantha Jones'
    if p['id'] == 'DbMbHSdkZzt':
        short = 'Ana - Charlotte York'
    if p['id'] == 'DaguesNkbV4':
        short = 'Galeria Asaye'  # 2026-12-10: as peças Asaye do BBB 26 (camiseta Desarmar Cores + boné Desarmar Cores) num look só
    if p['id'] == 'Dg_BWJlEdbN':
        short = 'Calça Fiji RS Hype'  # 2026-12-15: look novo de dezembro (foto do Drive da Ane), post Dg_BWJlEdbN
    if p['id'] == 'DgYniBtEUrN':
        short = 'Boné Warner Bros.'  # 2026-12-16: look novo de novembro (foto do Drive da Ane), esgotado
    if p['id'] == 'Dg6XNKWRVzr':
        short = 'Boné Polo Ralph Lauren'  # 2026-12-14: look novo de dezembro (foto do Drive da Ane), post Dg6XNKWRVzr
    if p['id'] == 'loja-negalora-bbb':
        short = 'Nega Lora Acessórios'  # 2026-12-10: brinco Lagosta + choker Bandana + Mix Iansã + bandana Lisa, peças do BBB 26
    if p['id'] == 'loja-louloux-loveflyes':
        short = 'LouLoux Shoes'  # 2026-12-10: Love Fly + Power Boot + Coque Banana + Howdy no cartão da LouLoux do BBB 26
    if p['id'] == 'loja-dunia-kimono':
        short = 'Atelier Dunia Oliveira'  # 2026-12-10: nome igual aos outros cartões do BBB 26
    if p['id'] == 'loja-agayu-iemanja':
        short = 'Agayu Brand'  # 2026-12-10: as peças Agayu do BBB 26 (camiseta Iemanjá + moletom Xangô) num look só
    if p['id'] == 'loja-rshype-quimono-preto':
        short = 'RS Hype'  # 2026-12-10: as peças RS Hype do BBB 26 (quimono preto + quimono branco + camisa Ella) num look só
    if p['id'] == 'loja-sertao-amuleto':
        short = 'Sertão Encantado'  # 2026-12-10: as peças Sertão Encantado do BBB 26 (amuleto + lenço) num look só
    if p['id'] == 'loja-damaria-rosa':
        short = 'Damaria'  # 2026-12-10: os pijamas Damaria do BBB 26 (rosa + vermelho) num look só
    if p['id'] == 'loja-fitlegs-princess':
        short = 'Fitlegs'  # 2026-12-10: as peças Fitlegs do BBB 26 (macacão Princess + macacão Twist) num look só
    if p['id'] == 'DZ-hRQPEXJl':
        short = 'Adidas + Reebok'  # 2026-12-09: calça Adidas + tênis Reebok (2 posts de 24/06) num look só
    if p['id'] == 'DZ6ZcX0Ed_G':
        short = 'Ana - Kérastase'
    if p['id'] == 'DckQ8TtEbtF':
        short = 'Boné: Mondepars'  # 2026-12-17: pedido da Ane
    if p['id'] == 'DcohYyiACRh':
        short = 'Ana - Loungerie'  # 2026-12-17: pedido da Ane
    if p['id'] == 'Dcuf1WAETbg':
        short = 'Ana/Practical Magic 2'  # 2026-12-17: vestido Argalji + brincos Thais Squillaro (post DdHW2WlkSC7) num look só
    if p['id'] == 'loja-amapo-reta':
        short = 'Amapô Jeans'  # 2026-12-16: card novo da Amapô na aba BBB 26 (foto mandada pela Ane no chat)
    if p['id'] == 'Db6opCqEW7p':
        short = 'Ana - Look BRUXONA'  # 2026-12-16: look do broche WTNB passou para o post Db6opCqEW7p (11/08), com as outras peças do post
    if p['id'] == 'DcEc_Uzkbyi':
        short = 'Ana no SP2B'  # 2026-12-16: look do SP2B (15/08), foto mandada pela Ane no chat
    if p['id'] == 'DZBGYI0kfIb':
        short = 'Ana na Rio2C'
    if p['id'] == 'DYs1rS_xQqt':
        short = 'Ana/Encontro'  # 2026-12-09: camisa + calça Jardin + Coque Banana LouLoux (2 posts de 23/05, Patricia Poeta) num look só
    if len(short) > 34:
        short = short[:32].rstrip() + '…'
    if p['id'] == 'DbtCJBzkVkN':
        short = 'Look - Summit Mulheres nas Profissões 2026'  # nome completo no cartão, sem cortar
    if p['id'] == 'DdOnlnyDbPG':
        short = 'Look - Rock In Rio (2º Dia)'  # 2026-12-09: blazer azul + Power Boot Bluetim (post DdNGae8kaDl) num look só, novo nome (pedido da Ane)
    if p['id'] in NOMES:
        short = NOMES[p['id']]  # nomes novos da aba Agosto (pedido da Ane, 2026-12-17)
    title = EVENTS.get(p['id']) or (first['peca'] if n == 1 else 'Look ' + ' + '.join(stores[:3]))
    sub = ' · '.join(stores[:3]) + f' — {n} ' + ('peças' if n > 1 else 'peça')
    looks.append({'id': p['id'], 'd': int(mm) * 100 + int(dd), 'mm': mm, 'title': title, 'short': short, 'sub': sub,
                  'dateLong': 'BBB 26' if (p['id'].startswith('loja-') and d == '01/04') else (f'{MESES[mm].capitalize()} de 2026' if p['id'] in SO_MES else f'{int(dd)} de {MESES[mm]} de 2026'), 'pieces': p['pieces'],
                  'src': 'loja' if p['id'].startswith('loja-') else 'post'})
looks.sort(key=lambda l: -l['d'])

GROUPS = [('12', 'Dezembro', 'dezembro'), ('11', 'Novembro', 'novembro'), ('10', 'Outubro', 'outubro'),
          ('09', 'Setembro', 'setembro'), ('08', 'Agosto', 'agosto'), ('07', 'Julho', 'julho'),
          ('06', 'Maio e junho', 'maio e junho'), ('BBB', 'BBB 26', 'do BBB 26')]
def is_bbb(l):  # BBB 26 fica num grupo só dele, fora dos meses
    return l['mm'] in ('01', '02', '03', '04') or EVENTS.get(l['id'], '').endswith('BBB 26')  # título "... no BBB 26" também leva para a aba
racks = []
cup = [l['id'] for l in looks if any(x.get('cupom') for x in l['pieces'])]
# cupons: só no menu do topo (CUPONS), não nas araras do catálogo — pedido 2026-12-08
ARARA_FORCADA = {'loja-terreiro-bruxona': '06', 'loja-domingao-huck': '06'}  # look de abril que vai para a aba Maio e junho, não para BBB 26 (pedido da Ane, 2026-12-20). Atenção: look fora de todas as abas some das categorias e das lojas
for l in looks:
    if l['id'] in ARARA_FORCADA:
        l['mm'] = ARARA_FORCADA[l['id']]
for mm, name, long in GROUPS:
    ids = [l['id'] for l in looks if (is_bbb(l) if mm == 'BBB' else (not is_bbb(l) and (l['mm'] == mm or (mm == '06' and l['mm'] == '05'))))]
    if mm == 'BBB':  # ordem da aba BBB 26 (pedido da Ane, 2026-12-10); os que não estão na lista vêm depois, na ordem de sempre
        _ordem_bbb = ['DaguesNkbV4', 'loja-damaria-rosa', 'loja-fitlegs-princess', 'loja-rshype-quimono-preto', 'loja-negalora-bbb', 'loja-amapo-reta', 'loja-agayu-iemanja', 'loja-sertao-amuleto']
        ids.sort(key=lambda i: _ordem_bbb.index(i) if i in _ordem_bbb else len(_ordem_bbb))
    if mm == '07':  # ordem da aba Julho (pedido da Ane, 2026-12-16): Calça Augusta no lugar do Blazer Zénite
        _ordem_jul = ['DbL8JXQkeFl', 'DbLzfGQEUk6', 'DbMbHSdkZzt', 'DaRUceaEcwC', 'Datky9kEYoW', 'DaqZvaAETh1', 'DagGybRkTVu', 'Dagk_E6kaj9', 'DaYJBX2Ebgg']
        ids.sort(key=lambda i: _ordem_jul.index(i) if i in _ordem_jul else len(_ordem_jul))
    if mm == '06':  # ordem da aba Maio e junho (pedido da Ane, 2026-12-16); os que não estão na lista vêm depois, na ordem de sempre
        _ordem_mj = ['DZBGYI0kfIb', 'DZ6ZcX0Ed_G', 'DY5IARqkXjO', 'DYs1rS_xQqt', 'DZu_PRtkULg', 'DZn8-8QEar_', 'DY6CydXERDP', 'DZAl5S_kW_1', 'DaItqaKER_g', 'DZ-hRQPEXJl', 'DaJhlz6kSJp', 'DYtM6dzxUqe']
        ids.sort(key=lambda i: _ordem_mj.index(i) if i in _ordem_mj else len(_ordem_mj))
    if mm == '08':  # ordem da aba Agosto (pedido da Ane, 2026-12-17); os que não estão na lista vêm depois, na ordem de sempre
        _ordem_ago = ['Dcuf1WAETbg', 'DcbcYlpkfCD', 'DcEc_Uzkbyi', 'DbtCJBzkVkN', 'Dci2G_ykbBl', 'Db6opCqEW7p', 'DcohYyiACRh', 'DcKCNAOkR0G', 'DckQ8TtEbtF', 'DcJ1uNCD3A8', 'DcO20iakf0b', 'DcJvEKeETEM', 'DcmidTekXPn', 'DcmoFxLEQTo', 'Dbn97FhkaxX', 'DcmdWMgkV9m']
        ids.sort(key=lambda i: _ordem_ago.index(i) if i in _ordem_ago else len(_ordem_ago))
    if mm == '09':  # ordem da aba Setembro (pedido da Ane, 2026-12-17); os que não estão na lista vêm depois, na ordem de sempre
        _ordem_set = ['Dd3qBZcEWgY', 'DdFX-eqkS5B', 'DdAF9y2gHfI', 'DdOnlnyDbPG', 'Dd2DZxPDyop', 'Dd2MuC1kbSr', 'Dc2AccGEZis', 'Dc1uLi6Ea8i', 'DdKl8EdgGrp', 'DdXUNJSkRwS', 'DdfoL6jkZzL', 'DdgpJv9EZ5q', 'DdXPgmqkb4X', 'Dd1IpQhkcnd', 'Dd1b550Echi', 'Dc9sNBLEdDO', 'DdPzZX1kaiZ']
        ids.sort(key=lambda i: _ordem_set.index(i) if i in _ordem_set else len(_ordem_set))
    if mm == '10':  # ordem da aba Outubro (pedido da Ane, 2026-12-17); os que não estão na lista vêm depois, na ordem de sempre
        _ordem_out = ['DfIdELWj6TS', 'DeiNi7-kath', 'DeiHJhTEZfW', 'DfDdmR2Ec4C', 'DeQgd3Tkada', 'DeIGMdED5gR', 'De7VV_VEca5', 'DeINWYSkUmD', 'DeiZostkYF6']
        ids.sort(key=lambda i: _ordem_out.index(i) if i in _ordem_out else len(_ordem_out))
    if mm == '11':  # ordem da aba Novembro (pedido da Ane, 2026-12-17); os que não estão na lista vêm depois, na ordem de sempre
        _ordem_nov = ['Df7gl1rkZZ9', 'DffICJIkZd4', 'Df2F1hjkZge', 'Dfx8O1OEbeu', 'DfpXo2uEWbw', 'DgIIgLzkW21', 'DgYniBtEUrN']
        ids.sort(key=lambda i: _ordem_nov.index(i) if i in _ordem_nov else len(_ordem_nov))
    if len(ids) > 18:
        h = (len(ids) + 1) // 2
        racks += [{'name': name + ' I', 'long': long + ' (parte 1)', 'ids': ids[:h]},
                  {'name': name + ' II', 'long': long + ' (parte 2)', 'ids': ids[h:]}]
    elif ids:
        racks.append({'name': name, 'long': long, 'ids': ids})
MODELO_NOVA = {'loja-louloux-loveflyes': '2'}  # fotos da loja trocadas (2026-12-22)
POST_IG = {'loja-gilo-iemanja': 'DhMGOTSERBg', 'loja-uai-bone-bege': 'DhoFYxzEdxi'}  # look 'loja-' que também tem post no Instagram: o botão vira 'Ver post no Instagram' (2026-12-21)
for l in looks:
    del l['d'], l['mm']
    if l['id'] in POST_IG:
        l['ig'] = POST_IG[l['id']]
    # fotos da loja (modelo vestindo a peça ou foto do produto): modelo_loja/<id>.jpg, <id>_2.jpg ...
    mods = [f for f in sorted(os.listdir(os.path.join(HERE, 'modelo_loja')))
            if f.endswith('.jpg') and (f == l['id'] + '.jpg' or f.startswith(l['id'] + '_'))]
    if mods:
        if l['id'] in MODELO_NOVA:  # foto da loja trocada: força o celular a baixar a nova
            mods = ['%s?v=%s' % (f, MODELO_NOVA[l['id']]) for f in mods]
        l['modelo'] = mods
        if l['id'] in CAPA_ANA:
            l['capaAna'] = 1
    extra = [f for f in sorted(os.listdir(os.path.join(HERE, 'fotos'))) if f.startswith(l['id'] + '_') and f.endswith('.jpg')]
    if extra:
        l['extra'] = extra  # mais fotos da Ana no mesmo look: fotos/<id>_2.jpg ...
    if l['id'] in FOTO_NOVA:
        l['fotoUrl'] = '/fotos/%s.jpg?v=%s' % (l['id'], FOTO_NOVA[l['id']])  # foto trocada: força o celular a baixar a nova
    if os.path.exists(os.path.join(HERE, 'destaque', l['id'] + '.jpg')):
        l['limpa'] = 1  # foto do post sem o botão de play do reel
    if os.path.exists(os.path.join(HERE, 'roupas', l['id'] + '.png')):
        l['roupa'] = 2 if l['id'] in CALCAS else 1  # foto de produto recortada: pendura a roupa no cabide (2 = calça, presa pela cintura)
missing = [l['id'] for l in looks if not os.path.exists(os.path.join(HERE, 'fotos', l['id'] + '.jpg'))]
with open(os.path.join(HERE, 'data.js'), 'w', encoding='utf-8') as f:
    f.write('/* Closet Renault — gerado por _build_data.py a partir de pecas_inicial.md */\n')
    f.write('window.CLOSET_LOOKS=' + json.dumps(looks, ensure_ascii=False) + ';\n')
    f.write('window.CLOSET_RACKS=' + json.dumps(racks, ensure_ascii=False) + ';\n')
    f.write('window.CLOSET_CUPONS=' + json.dumps(cup, ensure_ascii=False) + ';\n')
# versão nova do data.js no index.html (cache do navegador)
_idx = os.path.join(HERE, 'index.html')
_h = open(_idx, encoding='utf-8').read()
_v = time.strftime('%Y%m%d%H%M')
_h2 = re.sub(r'(data|pagina_inicial)\.js\?v=[\w]+', lambda m: m.group(1) + '.js?v=' + _v, _h)  # pagina_inicial.js também (cards da Ane)
if _h2 != _h:
    open(_idx, 'w', encoding='utf-8', newline='').write(_h2)
# confere se o pagina_inicial.js está escrito certo (vírgulas, aspas, colchetes)
try:
    import subprocess
    _r = subprocess.run(['node', '--check', os.path.join(HERE, 'pagina_inicial.js')], capture_output=True, text=True)
    print('pagina_inicial.js: OK' if _r.returncode == 0 else 'ATENÇÃO pagina_inicial.js com erro (o site vai usar os cards de antes):\n' + _r.stderr[-800:])
except FileNotFoundError:
    print('pagina_inicial.js: não conferido (Node não instalado)')
# Mondepars ("A Ana em..."): as duas fotos têm que mostrar a Ana do mesmo tamanho (pedido da Bruna, 20/12).
# Cada foto precisa de zoom em pagina_inicial.js; sem ele a foto do terno branco volta a ficar mais larga.
_pi = open(os.path.join(HERE, 'pagina_inicial.js'), encoding='utf-8').read()
_m = re.search(r'marca\s*:\s*\{.*?fotos\s*:\s*\[(.*?)\]\s*,?\s*\}', _pi, re.S)
_fotos = re.findall(r'\{[^{}]*foto\s*:[^{}]*\}', _m.group(1)) if _m else []
_sem = [f for f in _fotos if not re.search(r'zoom\s*:', f)]
_css = ''.join(open(os.path.join(HERE, 'assets', n), encoding='utf-8').read() for n in os.listdir(os.path.join(HERE, 'assets')) if n.endswith('.css'))
if _sem or re.search(r'\.ffe-fotos a\[data-id', _css):
    print('\nPARE, NÃO PUBLIQUE: as fotos da Mondepars ("A Ana em...") ficaram de tamanhos diferentes.')
    if _sem: print('  Foto sem zoom em pagina_inicial.js (marca.fotos):', *_sem, sep='\n    ')
    else: print('  O CSS do site voltou a ter zoom próprio para a foto (.ffe-fotos a[data-id=...]); avise a Bruna.')
    print('  Coloque zoom nas duas (hoje as duas com zoom:\'cover\')')
    print('  e confira no site que a Ana aparece do mesmo tamanho nas duas fotos.\n')
    raise SystemExit(1)
print('Fotos da Mondepars: OK (as duas com zoom)')
print(len(looks), 'looks,', sum(len(l['pieces']) for l in looks), 'peças,',
      sum(1 for l in looks for x in l['pieces'] if x['link']), 'com link; araras:',
      [(r['name'], len(r['ids'])) for r in racks], 'sem foto:', missing)
