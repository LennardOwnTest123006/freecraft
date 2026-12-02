#!/bin/bash -eux
# Wird von build_www.sh am Ende aufgerufen (Argument: RELEASE_UUID). Läuft im luanti-wasm-Ordner.
UUID="$1"
WWW="$PWD/www"; REL="$WWW/$UUID"
SRC="$FC_REPO"            # Wurzel des FreeCraft-Repos
# 1) FreeCraft-Spielpaket bauen (tar.zst wie base.pack)
rm -rf "$PWD/fcpk"; mkdir -p fcpk/luanti/games fcpk/luanti/worlds/FreeCraft
python3 "$SRC/tools/extract_game.py" "$SRC/dl" "$PWD/fcgame"
mv fcgame/games/freecraft fcpk/luanti/games/freecraft
cat > fcpk/luanti/worlds/FreeCraft/world.mt <<WEOF
gameid = freecraft
world_name = FreeCraft
backend = sqlite3
player_backend = sqlite3
auth_backend = sqlite3
mod_storage_backend = sqlite3
creative_mode = false
WEOF
tar cf freecraft.tar -C fcpk .
zstd -19 -f freecraft.tar -o "$REL/packs/freecraft.pack"
ls -la "$REL/packs"
# 2) Web-Dateien + Startseite anpassen
cp "$SRC"/web/coi-sw.js "$SRC"/web/fcplay.js "$SRC"/web/manifest.webmanifest "$SRC"/web/fc-192.png "$SRC"/web/fc-512.png "$WWW/"
python3 - "$WWW/index.html" <<'PY'
import sys,re
p=sys.argv[1]; s=open(p).read()
s=s.replace('<title>Luanti for the Web</title>','<title>FreeCraft</title>\n    <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">\n    <meta name="theme-color" content="#0b1730"><meta name="mobile-web-app-capable" content="yes">\n    <link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="fc-192.png">\n    <script src="coi-sw.js"></script>\n    <script src="fcplay.js"></script>',1)
assert 'fcplay.js' in s
a="mtl.setLang(getDefaultLanguage(), params.has('lang'));"
assert a in s
s=s.replace(a,a+"\n          if (window.fcConf) window.fcConf(mtl);",1)
assert re.search(r'\n\s*startLuanti\(\);\s*\n\s*</script>',s)
s=re.sub(r'(\n\s*)startLuanti\(\);(\s*\n\s*</script>)',r'\1if (window.fcGate) { window.fcGate(startLuanti); } else { startLuanti(); }\2',s,1)
open(p,'w').write(s)
PY
# Pages braucht .nojekyll; Header-Datei für Hosts mit _headers (Netlify/Cloudflare)
touch "$WWW/.nojekyll"
printf '/*\n  Cross-Origin-Embedder-Policy: credentialless\n  Cross-Origin-Opener-Policy: same-origin\n' > "$WWW/_headers"
rm -f "$WWW/.htaccess"
du -sh "$WWW"; find "$WWW" -size +90M -print
