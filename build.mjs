import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const appJs = fs.readFileSync(path.join(root, "assets/app.js"), "utf8").replace(/<\/script/gi, "<\\/script");
const wikiDir = path.join(root, "wiki");
const outDir = path.join(root, "public");
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const EXCLUDE = new Set(["09 Moja postac i build.md"]);
const UPDATED = "23 grudnia 2026";

function slugify(file) {
  const base = file.replace(/\.md$/i, "").replace(/^\d+\s+/, "");
  const map = {
    "ą": "a", "ć": "c", "ę": "e", "ł": "l", "ń": "n", "ó": "o", "ś": "s", "ź": "z", "ż": "z"
  };
  return base.toLowerCase().replace(/[ąćęłńóśźż]/g, (c) => map[c]).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "index";
}

const files = fs.readdirSync(wikiDir).filter((f) => f.endsWith(".md") && !EXCLUDE.has(f)).sort((a, b) => a.localeCompare(b, "pl"));
const notes = files.map((file) => {
  const raw = fs.readFileSync(path.join(wikiDir, file), "utf8").replace(/\r\n/g, "\n");
  const first = raw.split("\n").find((l) => l.startsWith("# "));
  const title = first ? first.slice(2).trim() : file.replace(/\.md$/, "");
  return { file, slug: slugify(file), title, raw, num: (file.match(/^(\d+)/) || [, ""])[1] };
});

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function inline(text) {
  let out = esc(text);
  const codes = [];
  out = out.replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
  out = out.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, target, label) => {
    const n = notes.find((x) => x.title === target || x.file.replace(/\.md$/, "") === target);
    const text = label || target;
    return n ? `<a href="${n.slug}.html">${text}</a>` : `<span class="broken">${text}</span>`;
  });
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/(^|[\s(])\*([^*\n]+)\*/g, "$1<em>$2</em>");
  out = out.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[Number(i)]}</code>`);
  return out;
}

function markdown(md) {
  const lines = md.split("\n");
  let html = "";
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (/^```/.test(line)) {
      const lang = line.slice(3).trim();
      let buf = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i++;
      html += `<div class="codeblock"><div class="codebar"><span>${esc(lang || "text")}</span><button class="copy" data-copy>Kopiuj</button></div><pre><code>${esc(buf.join("\n"))}</code></pre></div>`;
      continue;
    }
    if (/^>\s?/.test(line)) {
      let buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ""));
      html += `<blockquote>${markdown(buf.join("\n"))}</blockquote>`;
      continue;
    }
    let h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      const level = h[1].length;
      html += `<h${level}>${inline(h[2])}</h${level}>`;
      i++; continue;
    }
    if (/^---+\s*$/.test(line)) { html += "<hr>"; i++; continue; }
    if (line.includes("|") && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1])) {
      const cells = (l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const head = cells(line);
      i += 2;
      let rows = [];
      while (i < lines.length && lines[i].includes("|") && lines[i].trim()) rows.push(cells(lines[i++]));
      html += `<div class="tablewrap"><table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      let items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*[-*]\s+/, ""));
      html += `<ul>${items.map((it) => `<li>${inline(it)}</li>`).join("")}</ul>`;
      continue;
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      let items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*\d+\.\s+/, ""));
      html += `<ol>${items.map((it) => `<li>${inline(it)}</li>`).join("")}</ol>`;
      continue;
    }
    let buf = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|```|>|\s*[-*]\s|\s*\d+\.\s|---+\s*$)/.test(lines[i]) && !(lines[i].includes("|") && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1] || ""))) {
      buf.push(lines[i++]);
    }
    if (buf.length) html += `<p>${inline(buf.join(" "))}</p>`; else i++;
  }
  return html;
}

function readMin(md) {
  const words = md.replace(/[#>*`|\-]/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}

const icons = ["✦", "◈", "✧", "❋", "✺", "◉", "✦", "✧", "✦", "✧", "❖", "✦", "✧", "❖", "✦", "✧", "❖"];

function layout({ title, body, active, isHome = false }) {
  const nav = notes.map((n, idx) => `<a class="navlink${n.slug === active ? " active" : ""}" href="${n.slug}.html"><span class="navicon">${icons[idx] || "✦"}</span><span class="navtext">${esc(n.title)}</span></a>`).join("\n");
  return `<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · Pixel Odyssey Kodeks</title>
<meta name="description" content="Prywatny, polski kodeks do gry Pixel Odyssey [Christmas Update] na Roblox: nowe kody, Summoner, Bard, Gamester, Midwinter Fair, rarytety i endgame.">
<meta property="og:type" content="${isHome ? "website" : "article"}">
<meta property="og:title" content="${esc(title)} · Pixel Odyssey Kodeks">
<meta property="og:description" content="Kody, klasy, Midwinter Fair i endgame Pixel Odyssey [Christmas Update] po polsku.">
<meta name="twitter:card" content="summary">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/style.css">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' fill='%23090b1f'/><path d='M16 3l3.5 9.5L29 16l-9.5 3.5L16 29l-3.5-9.5L3 16l9.5-3.5z' fill='%23f5c26b'/></svg>">
</head>
<body${isHome ? ' class="home"' : ""}>
<div class="stars" aria-hidden="true"></div>
<header class="topbar">
  <button class="burger" aria-label="Menu" data-burger><span></span><span></span><span></span></button>
  <a class="brand" href="index.html"><span class="brandmark">✦</span><span>PIXEL ODYSSEY <em>Kodeks</em></span></a>
  <div class="searchwrap">
    <input id="search" type="search" placeholder="Szukaj: kody, klasy, Godspire..." autocomplete="off" aria-label="Szukaj w kodeksie">
    <div id="results" class="results" hidden></div>
  </div>
  <span class="upd">CHRISTMAS UPDATE · ${UPDATED}</span>
</header>
<div class="shell">
<aside class="sidebar" data-sidebar>
  <p class="sidehead">Spis stron</p>
  <nav>${nav}</nav>
  <div class="sidefoot">
    <p>Źródła: fan wiki + oficjalny Discord.</p>
    <p class="muted">Notatka o postaci zostaje tylko lokalnie.</p>
  </div>
</aside>
<main class="main">
${body}
<footer class="foot">
  <span>✦</span> Pixel Odyssey Kodeks · źródła: pixelodysseywiki.wiki (fan wiki) i oficjalny kanał update na Discordzie · stan ${UPDATED} · gra na Roblox: <a href="https://www.roblox.com/games/85497205535559/Pixel-Odyssey" target="_blank" rel="noopener">Place ID 85497205535559</a>
</footer>
</main>
</div>
<script type="application/json" id="search-data">${JSON.stringify(searchIndex).replace(/</g, "\\u003c")}</script>
<script>${appJs}</script>
</body>
</html>`;
}

const indexNote = notes.find((n) => n.title.toLowerCase() === "pixel odyssey [christmas update] - prywatne wiki") || notes[0];
const heroBody = `
<section class="hero">
  <div class="hero-copy">
    <p class="eyebrow">✦ PRYWATNY KODEKS PRZYGODY ✦</p>
    <h1>Pixel<br><span>Odyssey</span></h1>
    <p class="lede">Wszystko, czego potrzebujesz po polsku: kody, klasy, Midwinter Fair, rarytety, endgame i gildie. Zebrane z oficjalnego Discorda i fanowskiej wiki, bez ściemy.</p>
    <div class="herocta">
      <a class="btn gold" href="${indexNote.slug}.html">Otwórz kodeks</a>
      <button class="btn ghost" data-copy-text="TYSMFOR10KLIKES!">Kopiuj kod: TYSMFOR10KLIKES!</button>
    </div>
  </div>
  <div class="crest" aria-hidden="true">
    <div class="ring r1"></div><div class="ring r2"></div><div class="ring r3"></div>
    <div class="star">✦</div>
    <span class="tag t1">kody</span><span class="tag t2">rarytety</span><span class="tag t3">Godspire</span><span class="tag t4">buildy</span>
  </div>
</section>
<section class="quick">
  <h2 class="sechead"><span>Kody z Christmas Update</span></h2>
  <div class="codes">
    <button class="codepill" data-copy-text="TYSMFOR10KLIKES!"><span>TYSMFOR10KLIKES!</span><small>5 rerolli soulbound (rasa albo trait)</small></button>
    <button class="codepill" data-copy-text="TYSMFOR25KLIKES!"><span>TYSMFOR25KLIKES!</span><small>5 rerolli soulbound (rasa albo trait)</small></button>
    <button class="codepill" data-copy-text="THANKSFOR1MVISITS!"><span>THANKSFOR1MVISITS!</span><small>1 Second Wind</small></button>
  </div>
  <p class="hint">Kliknij kod, żeby skopiować. Stan na 23.12.2026: to nowe kody z Christmas Update. Wszystkie starsze kody, w tym <code>PIXEL</code> i <code>TYSMFOR1KLIKES!</code>, wygasły.</p>
</section>
<section class="chapters">
  <h2 class="sechead"><span>Rozdziały kodeksu</span></h2>
  <div class="cards">
    ${notes.filter((n) => n.slug !== indexNote.slug).map((n, idx) => `<a class="card" href="${n.slug}.html"><span class="cardicon">${icons[idx + 1] || "✦"}</span><h3>${esc(n.title)}</h3><p>${esc(firstParagraph(n.raw))}</p><span class="read">Czytaj →</span></a>`).join("\n")}
  </div>
</section>
<section class="statusband">
  <div><strong>Christmas Update</strong><span>oficjalny post z 23.12</span></div>
  <div><strong>Summoner i Bard</strong><span>2 nowe darmowe klasy</span></div>
  <div><strong>Gamester</strong><span>limitowany za 6000 Frostbells</span></div>
  <div><strong>Eclipse Boss Rush</strong><span>10 bossów = +1 poziom Eclipse</span></div>
</section>`;

const bodyFor = (n) => {
  const content = markdown(n.raw.replace(/^# .+\n/, ""));
  const idx = notes.findIndex((x) => x.slug === n.slug);
  const prev = notes[idx - 1], next = notes[idx + 1];
  return `<article class="article">
  <div class="crumbs"><a href="index.html">Kodeks</a><span>/</span><span>${esc(n.title)}</span></div>
  <header class="arthead">
    <span class="kicker">${n.num ? "Rozdział " + n.num : "Dodatek"}</span>
    <h1>${esc(n.title)}</h1>
    <p class="meta">✦ ${readMin(n.raw)} min czytania · stan ${UPDATED}</p>
  </header>
  <div class="prose">${content}</div>
  <nav class="pager">
    ${prev ? `<a class="pbtn prev" href="${prev.slug}.html"><small>← Poprzednia</small><span>${esc(prev.title)}</span></a>` : "<span></span>"}
    ${next ? `<a class="pbtn next" href="${next.slug}.html"><small>Następna →</small><span>${esc(next.title)}</span></a>` : `<a class="pbtn next" href="index.html"><small>Wróć do</small><span>Spisu stron</span></a>`}
  </nav>
</article>`;
};

function firstParagraph(md) {
  const paras = md.split("\n").filter((l) => l.trim() && !/^(#|>|\||```|-|\*)/.test(l.trim()));
  const p = (paras[0] || "").replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, t, l) => l || t).replace(/[*`]/g, "");
  return p.length > 140 ? p.slice(0, 137).trimEnd() + "…" : p;
}

const searchIndex = notes.map((n) => ({
  t: n.title, u: n.slug + ".html", s: n.raw.replace(/[#>*`|]/g, " ").replace(/\s+/g, " ").slice(0, 4000)
}));
fs.writeFileSync(path.join(outDir, "index.html"), layout({ title: "Kodeks", body: heroBody, active: indexNote.slug, isHome: true }));
for (const n of notes) {
  fs.writeFileSync(path.join(outDir, `${n.slug}.html`), layout({ title: n.title, body: bodyFor(n), active: n.slug }));
}
fs.mkdirSync(path.join(outDir, "assets"), { recursive: true });
fs.copyFileSync(path.join(root, "assets/style.css"), path.join(outDir, "assets/style.css"));
console.log(`Zbudowano ${notes.length} stron do ${outDir}`);
