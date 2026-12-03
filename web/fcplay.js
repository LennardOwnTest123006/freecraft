/* FreeCraft im Browser – Start-Bildschirm: Sprache, Vollbild (automatisch/ein/aus), Modus (Einzelspieler / Server beitreten). */
(function () {
"use strict";
var L = {
 en:{play:"Play",fs:"Fullscreen",auto:"Automatic",on:"On",off:"Off",sp:"Singleplayer",join:"Join server",menu:"Main menu",hint:"First start downloads about 70 MB. Chrome or Edge recommended.",desk:"FreeCraft runs on desktop computers. Please open this page on a PC or laptop.",wait:"Starting…"},
 de:{play:"Spielen",fs:"Vollbild",auto:"Automatisch",on:"An",off:"Aus",sp:"Einzelspieler",join:"Server beitreten",menu:"Hauptmenü",hint:"Beim ersten Start werden etwa 70 MB geladen. Chrome oder Edge empfohlen.",desk:"FreeCraft läuft auf Desktop-Computern. Bitte öffne diese Seite an einem PC oder Laptop.",wait:"Startet…"},
 es:{play:"Jugar",fs:"Pantalla completa",auto:"Automático",on:"Sí",off:"No",sp:"Un jugador",join:"Unirse a servidor",menu:"Menú principal",hint:"El primer inicio descarga unos 70 MB. Se recomienda Chrome o Edge.",desk:"FreeCraft funciona en ordenadores de escritorio. Abre esta página en un PC o portátil.",wait:"Iniciando…"},
 fr:{play:"Jouer",fs:"Plein écran",auto:"Automatique",on:"Oui",off:"Non",sp:"Solo",join:"Rejoindre un serveur",menu:"Menu principal",hint:"Le premier lancement télécharge environ 70 Mo. Chrome ou Edge recommandé.",desk:"FreeCraft fonctionne sur ordinateur. Ouvrez cette page sur un PC ou un portable.",wait:"Démarrage…"},
 pt:{play:"Jogar",fs:"Tela cheia",auto:"Automático",on:"Ligado",off:"Desligado",sp:"Um jogador",join:"Entrar num servidor",menu:"Menu principal",hint:"O primeiro início baixa cerca de 70 MB. Recomendamos Chrome ou Edge.",desk:"O FreeCraft funciona em computadores. Abra esta página num PC ou notebook.",wait:"Iniciando…"},
 it:{play:"Gioca",fs:"Schermo intero",auto:"Automatico",on:"Sì",off:"No",sp:"Giocatore singolo",join:"Entra in un server",menu:"Menu principale",hint:"Il primo avvio scarica circa 70 MB. Consigliati Chrome o Edge.",desk:"FreeCraft funziona sui computer. Apri questa pagina da un PC o portatile.",wait:"Avvio…"},
 ru:{play:"Играть",fs:"Полный экран",auto:"Авто",on:"Вкл",off:"Выкл",sp:"Одиночная игра",join:"Подключиться к серверу",menu:"Главное меню",hint:"При первом запуске загружается около 70 МБ. Рекомендуем Chrome или Edge.",desk:"FreeCraft работает на компьютерах. Откройте эту страницу на ПК или ноутбуке.",wait:"Запуск…"},
 tr:{play:"Oyna",fs:"Tam ekran",auto:"Otomatik",on:"Açık",off:"Kapalı",sp:"Tek oyunculu",join:"Sunucuya katıl",menu:"Ana menü",hint:"İlk açılışta yaklaşık 70 MB iner. Chrome veya Edge önerilir.",desk:"FreeCraft bilgisayarlarda çalışır. Bu sayfayı bir PC veya dizüstünde aç.",wait:"Başlıyor…"},
 nl:{play:"Spelen",fs:"Volledig scherm",auto:"Automatisch",on:"Aan",off:"Uit",sp:"Singleplayer",join:"Server joinen",menu:"Hoofdmenu",hint:"De eerste start downloadt ongeveer 70 MB. Chrome of Edge aanbevolen.",desk:"FreeCraft draait op computers. Open deze pagina op een pc of laptop.",wait:"Starten…"},
 pl:{play:"Graj",fs:"Pełny ekran",auto:"Automatycznie",on:"Włączony",off:"Wyłączony",sp:"Jeden gracz",join:"Dołącz do serwera",menu:"Menu główne",hint:"Pierwsze uruchomienie pobiera ok. 70 MB. Zalecane Chrome lub Edge.",desk:"FreeCraft działa na komputerach. Otwórz tę stronę na PC lub laptopie.",wait:"Uruchamianie…"},
 ja:{play:"プレイ",fs:"全画面",auto:"自動",on:"オン",off:"オフ",sp:"シングルプレイ",join:"サーバーに参加",menu:"メインメニュー",hint:"初回は約70MBをダウンロードします。ChromeまたはEdge推奨。",desk:"FreeCraftはパソコンで動作します。PCまたはノートPCでこのページを開いてください。",wait:"起動中…"},
 ko:{play:"플레이",fs:"전체 화면",auto:"자동",on:"켜기",off:"끄기",sp:"싱글 플레이",join:"서버 참가",menu:"메인 메뉴",hint:"처음 실행 시 약 70MB를 내려받습니다. Chrome 또는 Edge 권장.",desk:"FreeCraft는 컴퓨터에서 실행됩니다. PC나 노트북에서 이 페이지를 열어 주세요.",wait:"시작 중…"},
 zh:{play:"开始游戏",fs:"全屏",auto:"自动",on:"开",off:"关",sp:"单人游戏",join:"加入服务器",menu:"主菜单",hint:"首次启动会下载约 70 MB。推荐 Chrome 或 Edge。",desk:"FreeCraft 在电脑上运行。请在 PC 或笔记本电脑上打开此页面。",wait:"正在启动…"}
};
var LUANTI = {en:"en",de:"de",es:"es",fr:"fr",pt:"pt",it:"it",ru:"ru",tr:"tr",pl:"pl",ja:"ja",nl:"nl",ko:"ko",zh:"zh_CN"};
var q = new URLSearchParams(location.search);
var raw = (q.get("lang") || (navigator.languages && navigator.languages[0]) || navigator.language || "en").toLowerCase();
var lc = raw.slice(0, 2); if (!L[lc]) lc = "en";
var T = L[lc];
var blocked = /Android|iPhone|iPad|iPod|Mobi|Silk/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && !matchMedia("(any-pointer:fine)").matches);
var KEY = "fc_fs_pref";
var pref = q.get("fs") || (function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } })() || "auto";
if (["auto", "on", "off"].indexOf(pref) < 0) pref = "auto";

function goFullscreen() {
  var el = document.documentElement, f = el.requestFullscreen || el.webkitRequestFullscreen;
  var p = f ? f.call(el, {navigationUI: "hide"}) : null;
}
window.fcFullscreen = goFullscreen;

/* Standardwerte fürs Web (flüssig auch auf schwächeren Geräten) */
window.fcConf = function (mtl) {
  var set = function (k, v) { try { mtl.setConf(k, v); } catch (e) {} };
  var G = {enable_dynamic_shadows: "true", shadow_strength_gamma: "0.85", shadow_map_max_distance: "180",
    shadow_map_texture_size: "4096", shadow_map_color: "true", shadow_soft_radius: "8", shadow_filters: "2",
    shadow_update_frames: "8", enable_bloom: "true", bloom_intensity: "0.08", enable_volumetric_lighting: "true",
    enable_auto_exposure: "true", tone_mapping: "true", enable_translucent_foliage: "true",
    enable_water_reflections: "true", enable_waving_leaves: "true", enable_waving_plants: "true",
    enable_waving_water: "true", water_wave_height: "0.6", anisotropic_filter: "true", trilinear_filter: "true",
    antialiasing: "fsaa", fsaa: "4", enable_3d_clouds: "true", soft_clouds: "true", viewing_range: "160",
    fps_max: "120", smooth_lighting: "true", show_technical_names: "false", enable_post_processing: "true",
    chat_log_level: "none"};
  var gfx = q.get("gfx");
  if (gfx === "high") { G.shadow_map_texture_size = "2048"; G.shadow_map_max_distance = "140"; G.fsaa = "2"; G.viewing_range = "120"; G.enable_volumetric_lighting = "false"; G.fps_max = "60"; }
  else if (gfx === "low") { G.enable_dynamic_shadows = "false"; G.enable_bloom = "false"; G.enable_volumetric_lighting = "false"; G.enable_water_reflections = "false"; G.enable_auto_exposure = "false"; G.antialiasing = "none"; G.viewing_range = "80"; G.fps_max = "60"; G.enable_3d_clouds = "false"; }
  for (var k in G) set(k, G[k]);
  set("language", LUANTI[lc]);
};

window.fcGate = function (start) {
  if (blocked) {
    var b = document.createElement("div");
    b.style.cssText = "position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:#0b1730;color:#fff;font:17px/1.5 system-ui,sans-serif;text-align:center;padding:24px";
    b.innerHTML = '<div style="max-width:420px"><img src="fc-192.png" width="96" height="96" alt="" style="image-rendering:pixelated"><h1 style="margin:8px 0" translate="no">FreeCraft</h1><p>' + String(T.desk).replace(/[&<>]/g, "") + '</p></div>';
    document.body.appendChild(b); return;
  }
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
    '<p style="margin:18px 0 0;color:#8ea3c4;font-size:.85rem">' + esc(T.hint) + '</p></div>';
  document.body.appendChild(d);
  var btn = d.querySelector("#fcplay"); btn.focus();
  btn.addEventListener("click", function () {
    if (running) return; running = true;
    var sel = d.querySelector("#fcfs").value;
    try { localStorage.setItem(KEY, sel); } catch (e) {}
    if (sel === "on") goFullscreen();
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
