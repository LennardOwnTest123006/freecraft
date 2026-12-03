#!/bin/bash -eu
# Wendet die FreeCraft-Anpassungen auf einen Luanti-Quellbaum an
# (Engine-Patch, FreeCraft-Hauptmenü, Einstellungen, UI-Texturen).
# Aufruf: tools/apply_engine.sh <luanti-quellordner> <freecraft-repo>
L="$1"; R="$2"
cd "$L"
if git apply --check "$R/engine/freecraft-engine.patch" 2>/dev/null; then
  git apply "$R/engine/freecraft-engine.patch"
else
  patch -p1 --forward < "$R/engine/freecraft-engine.patch" || echo "WARNUNG: Engine-Patch nur teilweise"
fi
cp "$R"/game/mainmenu/*.lua builtin/mainmenu/
cp "$R"/game/builtin_overlay/settingtypes.txt builtin/settingtypes.txt
cp "$R"/game/builtin_overlay/common/settings/dlg_settings.lua builtin/common/settings/dlg_settings.lua
cp "$R"/game/textures/fc_*.png "$R"/game/textures/logo.png textures/base/pack/
echo "FreeCraft-Engine angewendet in $L"
