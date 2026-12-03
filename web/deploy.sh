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
# In mehrere Packs teilen (Cloudflare Pages erlaubt max. 25 MiB pro Datei)
python3 - "$PWD/fcpk" <<'PYS'
import os,sys,subprocess
root=sys.argv[1]; LIMIT=22*1024*1024
files=[]
for d,_,fs in os.walk(root):
    for f in fs:
        q=os.path.join(d,f); files.append((os.path.relpath(q,root),os.path.getsize(q)))
files.sort(key=lambda x:-x[1])
groups=[]  # first-fit nach Rohgroesse
for n,sz in files:
    for g in groups:
        if g[0]+sz<=LIMIT: g[0]+=sz; g[1].append(n); break
    else: groups.append([sz,[n]])
# world.mt + Verzeichnisse kommen in Gruppe 0 mit rein (liegen bereits in files)
for i,g in enumerate(groups):
    open(f"fc{i}.list","w").write("\n".join(g[1])+"\n")
print("groups",len(groups))
PYS
N=$(ls fc*.list | wc -l)
PACKS=""
for i in $(seq 0 $((N-1))); do
  tar cf fc$i.tar -C fcpk -T fc$i.list
  if [ "$i" = "0" ]; then NAME=freecraft; else NAME=freecraft$i; PACKS="$PACKS,$NAME"; fi
  zstd -19 -f fc$i.tar -o "$REL/packs/$NAME.pack"
  S=$(stat -c %s "$REL/packs/$NAME.pack"); echo "$NAME $S"
  if [ "$S" -gt 25000000 ]; then echo "Pack zu gross: $NAME"; exit 1; fi
done
echo "${PACKS#,}" > "$WWW/extrapacks.txt"
ls -la "$REL/packs"
# 2) Web-Dateien + Startseite anpassen
cp "$SRC"/web/coi-sw.js "$SRC"/web/fcplay.js "$SRC"/web/manifest.webmanifest "$SRC"/web/fc-192.png "$SRC"/web/fc-512.png "$WWW/"
python3 - "$WWW/index.html" <<'PY'
import sys,re
p=sys.argv[1]; s=open(p).read()
s=re.sub(r'<title>.*?</title>',lambda m:'<title>FreeCraft</title>\n    <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">\n    <meta name="theme-color" content="#000000"><style>html,body{background:#000!important;margin:0}</style><meta name="mobile-web-app-capable" content="yes">\n    <link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="fc-192.png">\n    <script src="coi-sw.js"></script>\n    <script src="fcplay.js"></script>',s,count=1,flags=re.S)
assert 'fcplay.js' in s
a="mtl.setLang(getDefaultLanguage(), params.has('lang'));"
assert a in s
s=s.replace(a,a+"\n          if (window.fcConf) window.fcConf(mtl);",1)
assert re.search(r'\n\s*startLuanti\(\);\s*\n\s*</script>',s)
s=re.sub(r'(\n\s*)startLuanti\(\);(\s*\n\s*</script>)',r'\1if (window.fcGate) { window.fcGate(startLuanti); } else { startLuanti(); }\2',s,1)
open(p,'w').write(s)
PY
# Vollbild-Groesse: sichtbaren Bereich statt screen.width nehmen (Handy-Notch / Querformat)
python3 - "$REL/launcher.js" <<'PY'
import sys
p=sys.argv[1]; s=open(p).read()
a="screenX = screen.width - dockWidth;"
b="screenY = screen.height;"
assert a in s and b in s
s=s.replace(a,"screenX = (window.visualViewport ? Math.round(window.visualViewport.width) : document.documentElement.clientWidth) - dockWidth;",1)
s=s.replace(b,"screenY = window.visualViewport ? Math.round(window.visualViewport.height) : document.documentElement.clientHeight;",1)
open(p,'w').write(s)
PY
# Pages braucht .nojekyll; Header-Datei für Hosts mit _headers (Netlify/Cloudflare)
touch "$WWW/.nojekyll"
printf '/*\n  Cross-Origin-Embedder-Policy: credentialless\n  Cross-Origin-Opener-Policy: same-origin\n' > "$WWW/_headers"
rm -f "$WWW/.htaccess"
du -sh "$WWW"; find "$WWW" -size +90M -print
