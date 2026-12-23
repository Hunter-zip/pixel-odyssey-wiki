# Pixel Odyssey Kodeks

Prywatny, polski kodeks do gry **Pixel Odyssey [Christmas Update]** na Roblox.

Zyjaca strona: https://pixel-odyssey-kodeks-polski-do-upd-13-kody-klasy-872kf4z2cv.openbot.site

## Co tu jest

- `wiki/` - notatki zrodlowe w Markdownie (bez prywatnej notatki o postaci).
- `build.mjs` - prosty generator stron statycznych bez zaleznosci (Node 22).
- `assets/` - styl i skrypt strony.
- `public/` - wygenerowana strona (to trafia na GitHub Pages).
- GitHub Pages wymaga recznego wlaczenia w ustawieniach repo (Settings -> Pages -> Source: GitHub Actions).

## Zrodla wiedzy

- Oficjalny kanal update na Discordzie gry (posty 24.11-23.12.2026, w tym Christmas Update z 23.12.2026) - zrodlo pierwszej reki.
- Fanowski serwis pixelodysseywiki.wiki (17-21.12.2026) - traktowany jako drugorzedny.
- Strona gry na Roblox.

## Jak dodac notatke

1. Dodaj lub edytuj plik `.md` w `wiki/` (pierwsza linia `# Tytul`).
2. Uruchom `node build.mjs`.
3. Zacommituj i wypchnij na `main`. Opublikuj zawartosc `public/` przez OpenBot hosting (GitHub Pages wymaga recznego wlaczenia w ustawieniach repo).

## Uwaga

Notatka `09 Moja postac i build.md` zostaje tylko lokalnie i nie jest synchronizowana z repo.
