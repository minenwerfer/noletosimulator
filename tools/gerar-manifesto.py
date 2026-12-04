#!/usr/bin/env python3
"""Gera js/manifest.js: lista de assets para o pré-carregamento e o service worker.
Rode antes de cada deploy:  python3 tools/gerar-manifesto.py"""
import hashlib, json, os
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(RAIZ)

def listar(pasta, exts):
    out = []
    for base, _, arqs in os.walk(pasta):
        for a in sorted(arqs):
            if a.lower().endswith(exts):
                out.append(os.path.join(base, a).replace(os.sep, "/"))
    return sorted(out)

img = listar("assets/img", (".jpg", ".jpeg", ".png", ".webp"))
personagens = listar("assets/personagens", (".jpg", ".jpeg", ".png", ".webp"))
emoji = listar("assets/emoji", (".svg",))
sfx = listar("assets/sfx", (".mp3",))
noleto = {}
for humor in ("feliz", "neutro", "bravo"):
    for ext in ("jpg", "jpeg", "png", "webp"):
        if os.path.exists(f"assets/noleto/{humor}.{ext}"):
            noleto[humor] = f"assets/noleto/{humor}.{ext}"; break
    else:
        noleto[humor] = f"assets/noleto/placeholder-{humor}.svg"

codigo = ["index.html", "css/style.css", "js/data.js", "js/audio.js", "js/game.js",
          "vendor/howler.min.js", "vendor/confetti.browser.min.js", "vendor/twemoji.min.js"]
h = hashlib.sha1()
# a versão depende só dos assets: mudar o código não invalida o cache das imagens
for f in img + personagens + emoji + sfx + sorted(noleto.values()):
    h.update(f.encode()); h.update(open(f, "rb").read())

m = {"versao": h.hexdigest()[:12], "codigo": codigo, "noleto": noleto,
     "imagens": img, "personagens": personagens, "emoji": emoji, "sfx": sfx}
with open("js/manifest.js", "w") as f:
    f.write("/* GERADO por tools/gerar-manifesto.py — não edite à mão */\n")
    f.write("const MANIFESTO = " + json.dumps(m, ensure_ascii=False, indent=1) + ";\n")
total = len(img) + len(personagens) + len(emoji) + len(sfx) + 3
print(f"manifesto {m['versao']}: {total} assets")
