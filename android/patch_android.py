#!/usr/bin/env python3
"""Macht aus dem Luanti-Android-Projekt die FreeCraft-App: Spiel in die Assets, Name, Paketname, nur ARM-ABIs."""
import re, sys, pathlib
root = pathlib.Path(sys.argv[1]) / "android"
app = root / "app" / "build.gradle"
s = app.read_text()
s = s.replace("applicationId 'net.minetest.minetest'", "applicationId 'com.jumpingames.freecraft'")
s = re.sub(r"include 'armeabi-v7a', 'arm64-v8a', 'x86', 'x86_64'", "include 'arm64-v8a', 'armeabi-v7a'", s)
marker = 'file("${assetsFolder}/.nomedia").text = ""'
assert marker in s, "assets-Marker nicht gefunden"
s = s.replace(marker, 'copy {\n\t\t\tfrom "${projRoot}/games/freecraft" into "${assetsFolder}/games/freecraft"\n\t\t}\n\n\t\t' + marker, 1)
app.write_text(s)
nat = root / "native" / "build.gradle"
t = nat.read_text()
nat.write_text(re.sub(r"include 'armeabi-v7a', 'arm64-v8a', 'x86', 'x86_64'", "include 'arm64-v8a', 'armeabi-v7a'", t))
st = root / "app" / "src" / "main" / "res" / "values" / "strings.xml"
x = st.read_text()
x = x.replace('<string name="label">Luanti</string>', '<string name="label">FreeCraft</string>').replace("Loading Luanti", "Loading FreeCraft").replace("Notifications from Luanti", "Notifications from FreeCraft")
st.write_text(x)
print("Android-Projekt angepasst")
