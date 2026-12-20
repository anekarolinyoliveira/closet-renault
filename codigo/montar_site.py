"""Monta o visual do site e coloca no lugar certo.

Uso (dentro da pasta codigo):  python montar_site.py
1. instala as bibliotecas na primeira vez (npm install)
2. monta o site (npm run build -> pasta dist)
3. troca index.html e assets/ na raiz do site pela versão nova
4. roda fonte/gerar_dados.py (dados + ?v= + conferências)
Depois: git add -A, git commit, git push (veja o CLAUDE.md).
"""
import glob, os, shutil, subprocess, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(AQUI)
NPM = 'npm.cmd' if os.name == 'nt' else 'npm'

def rodar(cmd, pasta):
    print('>', ' '.join(cmd))
    r = subprocess.run(cmd, cwd=pasta)
    if r.returncode != 0:
        sys.exit('ERRO em: ' + ' '.join(cmd) + ' (nada foi trocado no site)')

if not os.path.isdir(os.path.join(AQUI, 'node_modules')):
    rodar([NPM, 'install'], AQUI)
rodar([NPM, 'run', 'build'], AQUI)

dist = os.path.join(AQUI, 'dist')
novos = glob.glob(os.path.join(dist, 'assets', 'index-*'))
if not os.path.isfile(os.path.join(dist, 'index.html')) or not novos:
    sys.exit('ERRO: a montagem não gerou index.html/assets (nada foi trocado no site)')

os.makedirs(os.path.join(RAIZ, 'assets'), exist_ok=True)
for velho in glob.glob(os.path.join(RAIZ, 'assets', 'index-*')):
    os.remove(velho)
for f in glob.glob(os.path.join(dist, 'assets', '*')):
    shutil.copy2(f, os.path.join(RAIZ, 'assets'))
shutil.copy2(os.path.join(dist, 'index.html'), os.path.join(RAIZ, 'index.html'))
print('index.html e assets/ trocados:', ', '.join(os.path.basename(n) for n in novos))

rodar([sys.executable, os.path.join('fonte', 'gerar_dados.py')], RAIZ)
print('\nPronto. Confira com  npm run dev  (ou depois do push no closetrenault.com) e publique.')
