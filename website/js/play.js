/* Online spielen: baut die Spiel-Adresse (Browser-Version auf GitHub Pages), prüft ob sie erreichbar ist, merkt sich zuletzt genutzte Server. */
(function () {
  "use strict";
  var PLAY_URL = "play/";
  var $ = function (id) { return document.getElementById(id); };
  var KEYS = {fs: "fc_fs_pref", name: "fc_player_name", recent: "fc_recent_servers"};
  var ls = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var ready = false;
  var blocked = /Android|iPhone|iPad|iPod|Mobi|Silk/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && !matchMedia("(any-pointer:fine)").matches);
  if (blocked) { document.body.classList.add("nodesk"); var pd = document.getElementById("pDesk"); if (pd) pd.hidden = false; }
  var fs = $("pFs"); if (!fs) return;
  var sv = ls.get(KEYS.fs); fs.value = sv === "on" ? "on" : "off";
  var gf = $("pGfx"); var gv = ls.get("fc_gfx"); if (gv === "high" || gv === "low") gf.value = gv;
  gf.addEventListener("change", function () { ls.set("fc_gfx", gf.value); });
  fs.addEventListener("change", function () { ls.set(KEYS.fs, fs.value); });
  var nameEl = $("jName"); nameEl.value = ls.get(KEYS.name) || "";
  function cleanName() {
    var n = (nameEl.value || "").replace(/[^A-Za-z0-9_.\-]/g, "").slice(0, 20);
    if (!n) n = "Player" + Math.floor(1000 + Math.random() * 9000);
    ls.set(KEYS.name, n); return n;
  }
  function recent() { try { return JSON.parse(ls.get(KEYS.recent) || "[]"); } catch (e) { return []; } }
  function fillRecent() {
    var dl = $("jRecent"); dl.textContent = "";
    recent().forEach(function (r) { var o = document.createElement("option"); o.value = r.a; o.label = r.a + ":" + r.p; dl.appendChild(o); });
    var last = recent()[0]; if (last && !$("jAddr").value) { /* nur Vorschlag über datalist */ }
  }
  fillRecent();
  $("jAddr").addEventListener("change", function () {
    var r = recent().filter(function (x) { return x.a === $("jAddr").value; })[0];
    if (r) $("jPort").value = r.p;
  });
  function url(mode, extra) {
    var q = new URLSearchParams();
    q.set("mode", mode);
    q.set("lang", document.documentElement.lang || "en");
    q.set("fs", fs.value);
    q.set("gfx", gf.value);
    q.set("name", cleanName());
    for (var k in extra) q.set(k, extra[k]);
    return PLAY_URL + "?" + q.toString();
  }
  function open_(u) { var w = window.open(new URL(u, location.href).href, "_blank", "noopener"); if (!w) location.href = u; }
  $("goSp").addEventListener("click", function () { if (ready) open_(url("sp", {})); });
  $("joinForm").addEventListener("submit", function (e) {
    e.preventDefault(); if (!ready) return;
    var a = $("jAddr").value.trim().replace(/^[a-z]+:\/\//i, "").replace(/\/.*$/, "");
    var port = parseInt($("jPort").value, 10) || 30000;
    var m = a.match(/^(.*):(\d{2,5})$/); if (m) { a = m[1]; port = parseInt(m[2], 10); }
    if (!a) return;
    var list = recent().filter(function (x) { return x.a !== a; }); list.unshift({a: a, p: port});
    ls.set(KEYS.recent, JSON.stringify(list.slice(0, 6))); fillRecent();
    open_(url("join", {address: a, port: String(port)}));
  });
  /* Erreichbarkeit der Browser-Version: ein kleines Bild vom Spiel-Host laden */
  var status = $("pStatus");
  function setReady(v) {
    ready = v; status.hidden = v;
    ["goSp"].forEach(function (id) { $(id).setAttribute("aria-disabled", String(!v)); });
    $("joinForm").querySelector("button").setAttribute("aria-disabled", String(!v));
  }
  setReady(false);
  var img = new Image();
  img.onload = function () { setReady(true); };
  img.onerror = function () { status.hidden = false; setTimeout(function () { var i2 = new Image(); i2.onload = function () { setReady(true); }; i2.src = PLAY_URL + "fc-192.png?t=" + Date.now(); }, 15000); };
  img.src = PLAY_URL + "fc-192.png?t=" + Date.now();
  /* Hero-Knopf "Im Browser spielen" scrollt zum Bereich */
})();
