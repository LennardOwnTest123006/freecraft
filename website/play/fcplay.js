/* FreeCraft im Browser – Start-Bildschirm: Sprache, Vollbild (automatisch/ein/aus), Modus (Einzelspieler / Server beitreten). */
(function () {
"use strict";
var L = {
 en:{play:"Play",fs:"Fullscreen",auto:"Automatic",on:"On",off:"Off",sp:"Singleplayer",join:"Join server",menu:"Main menu",hint:"First start downloads about 70 MB. Chrome or Edge recommended. Mobile: landscape.",touch:"Touch controls are built in.",wait:"Starting…"},
 de:{play:"Spielen",fs:"Vollbild",auto:"Automatisch",on:"An",off:"Aus",sp:"Einzelspieler",join:"Server beitreten",menu:"Hauptmenü",hint:"Beim ersten Start werden etwa 70 MB geladen. Chrome oder Edge empfohlen. Handy: Querformat.",touch:"Touch-Steuerung ist eingebaut.",wait:"Startet…"},
 es:{play:"Jugar",fs:"Pantalla completa",auto:"Automático",on:"Sí",off:"No",sp:"Un jugador",join:"Unirse a servidor",menu:"Menú principal",hint:"El primer inicio descarga unos 70 MB. Se recomienda Chrome o Edge. Móvil: horizontal.",touch:"Controles táctiles incluidos.",wait:"Iniciando…"},
 fr:{play:"Jouer",fs:"Plein écran",auto:"Automatique",on:"Oui",off:"Non",sp:"Solo",join:"Rejoindre un serveur",menu:"Menu principal",hint:"Le premier lancement télécharge environ 70 Mo. Chrome ou Edge recommandé. Mobile : paysage.",touch:"Commandes tactiles intégrées.",wait:"Démarrage…"},
 pt:{play:"Jogar",fs:"Tela cheia",auto:"Automático",on:"Ligado",off:"Desligado",sp:"Um jogador",join:"Entrar num servidor",menu:"Menu principal",hint:"O primeiro início baixa cerca de 70 MB. Recomendado Chrome ou Edge. Celular: horizontal.",touch:"Controles de toque incluídos.",wait:"Iniciando…"},
 it:{play:"Gioca",fs:"Schermo intero",auto:"Automatico",on:"Sì",off:"No",sp:"Giocatore singolo",join:"Entra in un server",menu:"Menu principale",hint:"Il primo avvio scarica circa 70 MB. Consigliati Chrome o Edge. Cellulare: orizzontale.",touch:"Controlli touch integrati.",wait:"Avvio…"},
 ru:{play:"Играть",fs:"Полный экран",auto:"Авто",on:"Вкл",off:"Выкл",sp:"Одиночная игра",join:"Подключиться к серверу",menu:"Главное меню",hint:"При первом запуске загружается около 70 МБ. Лучше Chrome или Edge. Телефон: альбомная ориентация.",touch:"Сенсорное управление встроено.",wait:"Запуск…"},
 tr:{play:"Oyna",fs:"Tam ekran",auto:"Otomatik",on:"Açık",off:"Kapalı",sp:"Tek oyunculu",join:"Sunucuya katıl",menu:"Ana menü",hint:"İlk açılışta yaklaşık 70 MB iner. Chrome veya Edge önerilir. Telefon: yatay.",touch:"Dokunmatik kontroller dahil.",wait:"Başlıyor…"},
 nl:{play:"Spelen",fs:"Volledig scherm",auto:"Automatisch",on:"Aan",off:"Uit",sp:"Singleplayer",join:"Server joinen",menu:"Hoofdmenu",hint:"De eerste start downloadt ongeveer 70 MB. Chrome of Edge aanbevolen. Telefoon: liggend.",touch:"Touchbediening is ingebouwd.",wait:"Starten…"},
 pl:{play:"Graj",fs:"Pełny ekran",auto:"Automatycznie",on:"Włączony",off:"Wyłączony",sp:"Jeden gracz",join:"Dołącz do serwera",menu:"Menu główne",hint:"Pierwsze uruchomienie pobiera ok. 70 MB. Zalecane Chrome lub Edge. Telefon: poziomo.",touch:"Sterowanie dotykowe wbudowane.",wait:"Uruchamianie…"},
 ja:{play:"プレイ",fs:"全画面",auto:"自動",on:"オン",off:"オフ",sp:"シングルプレイ",join:"サーバーに参加",menu:"メインメニュー",hint:"初回は約70MBをダウンロードします。ChromeかEdge推奨。スマホは横向き。",touch:"タッチ操作に対応。",wait:"起動中…"},
 ko:{play:"플레이",fs:"전체 화면",auto:"자동",on:"켜기",off:"끄기",sp:"싱글 플레이",join:"서버 참가",menu:"메인 메뉴",hint:"처음 실행 시 약 70MB를 내려받습니다. Chrome 또는 Edge 권장. 휴대폰은 가로 모드.",touch:"터치 조작을 지원합니다.",wait:"시작 중…"},
 zh:{play:"开始游戏",fs:"全屏",auto:"自动",on:"开",off:"关",sp:"单人游戏",join:"加入服务器",menu:"主菜单",hint:"首次启动将下载约 70 MB。推荐 Chrome 或 Edge。手机请横屏。",touch:"内置触控操作。",wait:"正在启动…"}
};
var LUANTI = {en:"en",de:"de",es:"es",fr:"fr",pt:"pt",it:"it",ru:"ru",tr:"tr",pl:"pl",ja:"ja",nl:"nl",ko:"ko",zh:"zh_CN"};
var q = new URLSearchParams(location.search);
var raw = (q.get("lang") || (navigator.languages && navigator.languages[0]) || navigator.language || "en").toLowerCase();
var lc = raw.slice(0, 2); if (!L[lc]) lc = "en";
var T = L[lc];
var touch = matchMedia("(pointer:coarse)").matches || "ontouchstart" in window;
var KEY = "fc_fs_pref";
var pref = q.get("fs") || (function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } })() || "auto";
if (["auto", "on", "off"].indexOf(pref) < 0) pref = "auto";

function goFullscreen() {
  var el = document.documentElement, f = el.requestFullscreen || el.webkitRequestFullscreen;
  var p = f ? f.call(el, {navigationUI: "hide"}) : null;
  var lock = function () { try { screen.orientation && screen.orientation.lock && screen.orientation.lock("landscape").catch(function () {}); } catch (e) {} };
  if (p && p.then) p.then(lock, function () {}); else lock();
}
window.fcFullscreen = goFullscreen;

/* Standardwerte fürs Web (flüssig auch auf schwächeren Geräten) */
window.fcConf = function (mtl) {
  var set = function (k, v) { try { mtl.setConf(k, v); } catch (e) {} };
  set("enable_dynamic_shadows", "false"); set("viewing_range", "60"); set("fps_max", "60");
  set("smooth_lighting", "true"); set("show_technical_names", "false");
  set("chat_log_level", "none"); /* keine Technik-Fehler im Chat für Spieler */
  set("language", LUANTI[lc]);
  if (touch) { set("touch_controls", "true"); set("touch_use_crosshair", "true"); }
};

window.fcGate = function (start) {
  var mode = q.get("mode") || (q.get("address") ? "join" : "sp");
  var running = false;
  var d = document.createElement("div");
  d.id = "fcgate";
  d.style.cssText = "position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:radial-gradient(120% 90% at 50% 35%,#17305e,#0b1730 60%,#060d1d);color:#fff;font:16px/1.45 system-ui,Segoe UI,Roboto,sans-serif;text-align:center;padding:20px;overflow:auto";
  var modeName = mode === "join" ? T.join + (q.get("address") ? ": " + q.get("address") + (q.get("port") ? ":" + q.get("port") : "") : "") : (mode === "menu" ? T.menu : T.sp);
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]; }); };
  d.innerHTML =
    '<div style="max-width:440px;width:100%"><img src="fc-192.png" width="96" height="96" alt="" style="image-rendering:pixelated;margin-bottom:8px">' +
    '<h1 style="margin:0 0 4px;font-size:2rem;letter-spacing:-.02em" translate="no">FreeCraft</h1>' +
    '<p style="margin:0 0 18px;color:#aebdd6">' + esc(modeName) + '</p>' +
    '<label style="display:block;margin:0 0 16px;color:#cfe0f7">' + esc(T.fs) + ': <select id="fcfs" style="margin-left:6px;padding:8px 10px;background:#12244a;color:#fff;border:1px solid #3b5a96;font:inherit">' +
    ['auto', 'on', 'off'].map(function (v) { return '<option value="' + v + '"' + (v === pref ? " selected" : "") + ">" + esc(T[v]) + "</option>"; }).join("") + '</select></label>' +
    '<button id="fcplay" type="button" style="display:block;width:100%;padding:16px 20px;background:#ffc83d;color:#1b1400;border:0;font:700 1.25rem system-ui;cursor:pointer;box-shadow:0 5px 0 #b88a1e">' + esc(T.play) + ' ▶</button>' +
    '<p style="margin:18px 0 0;color:#8ea3c4;font-size:.85rem">' + esc(T.hint) + (touch ? " " + esc(T.touch) : "") + '</p></div>';
  document.body.appendChild(d);
  var btn = d.querySelector("#fcplay"); btn.focus();
  btn.addEventListener("click", function () {
    if (running) return; running = true;
    var sel = d.querySelector("#fcfs").value;
    try { localStorage.setItem(KEY, sel); } catch (e) {}
    if (sel === "on" || (sel === "auto" && touch)) goFullscreen();
    var p = new URLSearchParams(location.search);
    p.set("gameid", "freecraft");
    if (mode !== "menu") p.set("go", "");
    if (mode === "sp" || mode === "") p.set("world", "/luanti/worlds/FreeCraft");
    if (mode === "join") p.delete("world");
    function go() {
      history.replaceState(null, "", location.pathname + "?" + p.toString().replace(/go=(&|$)/, "go$1"));
      btn.textContent = T.wait; btn.disabled = true;
      d.remove();
      start();
    }
    /* Weitere Spiel-Packs (Spiel ist wegen 25-MB-Grenze in Teile geteilt) */
    fetch("extrapacks.txt", {cache: "no-cache"}).then(function (r) { return r.ok ? r.text() : ""; })
      .catch(function () { return ""; })
      .then(function (t) { t = (t || "").trim(); if (/^[a-z0-9,]+$/.test(t)) p.set("packs", t); go(); });
  });
};
if ("serviceWorker" in navigator) { /* PWA: Offline-Hülle nicht nötig; Manifest genügt für Installation */ }
})();
