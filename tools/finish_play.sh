#!/bin/bash -eu
# Macht aus dem frischen Web-Build (Ordner play/<id>/) eine Cloudflare-taugliche Version:
# Die grossen Spiel-Packs liegen im Repo-Ordner gamepacks/ und werden ueber jsDelivr geladen,
# damit die Website-ZIP klein bleibt (Cloudflare: max. 25 MiB pro Datei, auch fuer die ZIP).
# Aufruf: tools/finish_play.sh <commit-sha-mit-den-packs>
SHA="$1"; cd "$(dirname "$0")/.."
mkdir -p gamepacks
for f in website/play/*/packs/freecraft*.pack; do [ -e "$f" ] && mv "$f" gamepacks/; done
for L in website/play/*/launcher.js; do
python3 - "$L" "$SHA" <<'PY'
import sys
p,sha=sys.argv[1:]; s=open(p).read()
a="const packUrl = PACKS_DIR + '/' + name + '.pack';"
b="const packUrl = name.indexOf('freecraft') === 0 ? 'https://cdn.jsdelivr.net/gh/LennardOwnTest123006/freecraft@"+sha+"/gamepacks/' + name + '.pack' : PACKS_DIR + '/' + name + '.pack';"
if a in s: s=s.replace(a,b,1)
else:
    import re; s=re.sub(r"@[0-9a-f]{7,40}/gamepacks/","@"+sha+"/gamepacks/",s)
open(p,'w').write(s)
PY
done
