#!/usr/bin/env python3
"""Zieht das fertige FreeCraft-Spiel (games/freecraft) aus den dl/-Teilen des Windows-Installers.
Aufruf: extract_game.py <dl-Ordner> <Zielordner>   -> <Zielordner>/games/freecraft/...
Der Installer ist eine Go-Exe mit eingebettetem payload.zip; das ZIP wird per Signatur herausgeschnitten."""
import sys, json, io, zipfile, pathlib, re
dl, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
man = json.loads((dl / "manifest.json").read_text())
exe = b"".join((dl / p).read_bytes() for p in man["parts"])
start = exe.find(b"PK\x03\x04")
# erster lokaler Header, der zu FreeCraft/ gehört
for m in re.finditer(rb"PK\x03\x04", exe):
    if exe[m.start()+30:m.start()+40] == b"FreeCraft/":
        start = m.start(); break
else:
    sys.exit("payload.zip nicht gefunden")
ends = [m.start() for m in re.finditer(rb"PK\x05\x06", exe[start:])]
for e in reversed(ends):
    blob = exe[start:start+e+22]
    try:
        zf = zipfile.ZipFile(io.BytesIO(blob))
        names = zf.namelist()
        if any(n.startswith("FreeCraft/games/freecraft/") for n in names):
            break
    except Exception:
        continue
else:
    sys.exit("ZIP-Ende nicht gefunden")
pre = "FreeCraft/games/freecraft/"
n = 0
for info in zf.infolist():
    if info.filename.startswith(pre) and not info.is_dir():
        dst = out / "games" / "freecraft" / info.filename[len(pre):]
        dst.parent.mkdir(parents=True, exist_ok=True)
        dst.write_bytes(zf.read(info)); n += 1
print("Dateien:", n)
