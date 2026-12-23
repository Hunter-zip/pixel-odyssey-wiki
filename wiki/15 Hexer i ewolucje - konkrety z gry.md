# Hexer i ewolucje - konkrety z gry

Zrodlo: ekrany z gry Pixel Odyssey (UPD 13) z 23.12.2026: ekran treningu HEXER, karty sciezek z ich umiejetnosciami, ekran PASSIVES i Konstelacja. Liczby w opisach umiejetnosci pochodza wprost z tooltipow gry i moga zalezec od poziomu oraz statystyk postaci.

## Klasa bazowa i ewolucje

- **HEXER** to klasa bazowa. Na ekranie treningu widnieje opis "Base class. Permanent."
- Kazda klasa bazowa ma 3 sciezki **Super**, a kazda z nich ma jedna sciezke **Ultra**.
- W grze mozna jednoczesnie widziec nazwe aktywnego Super (np. ARCANIST w HUD i przy ekwipunku) oraz HEXER w naglowku treningu, pasywek i na tablicy graczy. To ta sama postac: HEXER zostaje klasa bazowa, a Super zmienia aktywny zestaw umiejetnosci.
- Ekran treningu podaje: "Learned now: 7 skills, plus Brace. Your active Super adds its skills, and any Ultra you have unlocked can join it."

## Umiejetnosci bazowe Hexera

| Umiejetnosc | Koszt | Typ | Efekt (tlumaczenie z gry) |
|---|---|---|---|
| BOLT | FREE | - | Pocisk surowej hexcraft ze wskazujacych palcow: zadaje 7. |
| HEX | 1 ENERGY | - | Przeklina wroga: w tej rundzie zadaje on polowe obrazen i jest Marked, wiec nastepne trafienie w niego zadaje +50%. |
| VEIL | 1 ENERGY | - | Rysuje migoczacy welon wokol siebie: nastepne trafienie, ktore otrzymasz w tej rundzie, jest o polowe mniejsze. |
| SILENCE | 2 ENERGY | - | Slowo, ktore odbiera slowa: zadaje 10 i anuluje ladunek wroga (charge). |
| CHAIN FLARE | 3 ENERGY | ART | Flara pedzi po lancuchu sygli i wybucha w trzech rytmicznych uderzeniach: 4 obr. kazdemu wrogowi przy kazdym uderzeniu. |
| BRACE | FREE | - | Przyjmuje postawe na ture wroga: latwiej trafiac w guard, otrzymujesz 30% mniej obrazen i zyskujesz +1 Energy. Perfect guard kontruje. |

`TODO`: ekran pisze o 7 umiejetnosciach plus Brace, a lista pokazuje 6 pozycji lacznie z Brace. Brakujaca pozycja nie byla widoczna.

## Sciezki Super

| Sciezka | Opis z karty | Umiejetnosci |
|---|---|---|
| **ARCANIST** | Skupione arkany: igla naznaczajaca i przekaźnik, ktory sie zbiega. | RESONANCE NEEDLE, RELAY CONVERGENCE |
| **MALEFACTOR** | Zamienia klatwy w kontrole: wiez oznaczonych i dwor, ktory wiaze dwoch. | SOUL TIE, BINDING COURT |
| **SUMMONER** | Wiaze stworzenia z pustki: familiara Corrupt Pigron i Hive Mind. | BIND PIGRON, CEASELESS VOID |

### ARCANIST (Super)

| Umiejetnosc | Koszt | Typ | Efekt (tlumaczenie z gry) |
|---|---|---|---|
| RESONANCE NEEDLE | 1 ENERGY | - | Igla rezonansowej sily: zadaje 8, a potem naklada Hex-mark, dzieki czemu nastepne trafienie w cel zadaje +50%. |
| RELAY CONVERGENCE | 3 ENERGY | ART | Fioletowa burza przechodzi przez nastepnego wroga za 6, a potem zbiega sie na celu za 16. W pojedynke: tylko cel. |

### MALEFACTOR (Super)

| Umiejetnosc | Koszt | Typ | Efekt (tlumaczenie z gry) |
|---|---|---|---|
| SOUL TIE | 1 ENERGY | - | Zuzywa Hex mark: ten wrog zadaje w tej rundzie polowe obrazen; zyskujesz Block 5. |
| BINDING COURT | 3 ENERGY | ART | Dwor sie zbiera: zadaje 5 maksymalnie trzem wrogom, naklada im Hex-mark, a oni zadaja w tej rundzie polowe obrazen. |

### SUMMONER (Super)

| Umiejetnosc | Koszt | Typ | Efekt (tlumaczenie z gry) |
|---|---|---|---|
| BIND PIGRON | 1 ENERGY | - | Wiaze widmowego Corrupt Pigrona na 3 rundy. Po kazdej z twoich akcji gryzie za 3. |
| CEASELESS VOID | 3 ENERGY | ART | Nieustanna Pustka otwiera sie nad polem: wciaga kazdego wroga, potem go wypuszcza. Dwie fale po 6 obrazen kazdemu wrogowi. |

## Sciezki Ultra

Kazda Ultra jest przypisana do jednej sciezki Super. Opisy umiejetnosci pochodza z podgladu karty (Ultry byly na ekranie zablokowane).

### CHAIN ARCHON (Ultra Arcanista)

Wymagania widoczne na karcie:

- Ukończ Act 25 w dowolnym trybie.
- Odblokuj Arcanist.
- Ukończ 5 aktow z aktywnym Arcanist.

| Umiejetnosc | Koszt | Typ | Efekt (tlumaczenie z gry) |
|---|---|---|---|
| CLOSED CIRCUIT | 2 ENERGY | - | Pocisk leci i wraca: 5 w kazda strone. Hex mark jest zuzywany przy powrocie, zeby podwoic efekt. |
| ZERO-POINT ACCORD | 4 ENERGY | ART | Cala sila spada do zera, a potem wraca naraz: zadaje 20 i zuzywa do 3 innych Hex markow po 5 kazdy. |

### HEX SOVEREIGN (Ultra Malefactora)

Wymagania widoczne na karcie:

- Ukończ Act 25 w dowolnym trybie.
- Ukończ 5 aktow z aktywnym Malefactor.
- Uzyj Binding Court 15 razy.

| Umiejetnosc | Koszt | Typ | Efekt (tlumaczenie z gry) |
|---|---|---|---|
| WRIT OF REPRISAL | 2 ENERGY | - | Zuzywa Hex mark, zeby zwiazac tego wroga: zyskujesz Block 4. Pierwsze pochloniete trafienie odsyla mu 7 obrazen, raz. |
| BLACK TRIBUNAL | 4 ENERGY | ART | Czarna dziura otwiera sie nad polem: 12 obrazen kazdemu wrogowi; oznaczeni wrogowie zuzywaja mark za podwojny efekt. |

### ARCHSUMMONER (Ultra Summonera)

Wymagania widoczne na karcie:

- Ukończ Act 25 w dowolnym trybie.
- Ukończ 5 aktow z aktywnym Summoner.
- Uzyj Ceaseless Void 15 razy.

| Umiejetnosc | Koszt | Typ | Efekt (tlumaczenie z gry) |
|---|---|---|---|
| ENVOY'S AMBUSH | 2 ENERGY | - | Signus mruga z pustki za celem: trzy ciecia po 5. Odpoczynek 1 runde. |
| LUNAR SOVEREIGN | 4 ENERGY | ART | Widmowy Moon Lord powstaje za toba: trzy fazy po 5 obrazen kazdemu wrogowi. Break 2. |

## Pasywki klasowe Hexera

Ekran PASSIVES podaje progi 3 / 15 / 30 / 50 / 80 i 5 pozycji klasowych (zawsze aktywne w kazdej walce).

| # | Pasywka | Typ | Wymagany poziom | Efekt (tlumaczenie z gry) |
|---|---|---|---|---|
| 1 | MALISON | - | odblokowana | Twoje dolegliwosci (ailments) sa o 12% silniejsze. |
| 2 | LINGERING HEX | - | odblokowana | +15% obrazen z uplywem czasu, a Venom zadaje +20%. |
| 3 | WITHERING GAZE | KEYSTONE | odblokowana | +18% obrazen wrogom ponizej polowy HP. |
| 4 | BLACK GRIMOIRE | KEYSTONE | LV 50 | ARTy zadaja +20% obrazen i +10% Magic Attack. |
| 5 | HEX OF RUIN | APEX | LV 80 | Kazde trafienie wroga zadaje tobie o 10% mniej, a twoje dolegliwosci sa o 25% silniejsze. |

`TODO`: dokladne poziomy odblokowania pozycji 1-3 nie byly wypisane przy nich; naglowek podaje progi 3/15/30/50/80.

## Pasywki rasowe Aetheriana (ten sam ekran)

Ekran PASSIVES dla postaci Hexer - Aetherian pokazywal 3 pasywki rasowe, progi 10 / 40 / 70. To dane dla Aetheriana; innych ras nie sprawdzono na tym ekranie.

| # | Pasywka | Typ | Wymagany poziom | Efekt (tlumaczenie z gry) |
|---|---|---|---|---|
| 1 | RESONANCE | - | odblokowana | ARTy zadaja +8% obrazen. |
| 2 | LEY LINES | KEYSTONE | LV 40 | +6% Energy Flow (szansa na +1 Energy w kazdej rundzie). |
| 3 | OVERCHARGE | APEX | LV 70 | ARTy zadaja +15% obrazen i +6% Skill damage. |

## Konstelacja - zasady widoczne na ekranie

- Punkty talentu: 1 co 2 poziomy. Na poziomie 39 licznik pokazywal `0 / 19`.
- Trzy galerie: **WRATH**, **BULWARK**, **RHYTHM**. Kazda ma wlasny keystone przy 10 punktach.
- Przyciski `+`, `-` i `VIEW` sluza do ogladania mapy, a `Q/E` i przeciaganie obracaja widok. Reset kosztuje zloto (`RESET - 555 GOLD`).
- Atrybuty widoczne w Konstelacji: Vitality (+1% Max HP za punkt), Might (+1% Physical Attack za punkt), Intellect (+1% Magic Attack za punkt), Resolve (+0.6 Defense za punkt), Spirit (+0.25% Energy Flow za punkt, co 20 punktow +1 Max Energy).
- Dla Hexera (Arcanista) statystyki walki skaluja sie z Magic; Might nie jest glownym statem tej klasy.
- **BLOODLETTER** (WRATH): `KEYSTONE. Keystone. A crit heals you for 1% of your Max HP (once per action).`
- Widziane nazwy innych wezlow z WRATH: WARpath, EXECUTIONER'S RITE, ARCANE FURY. Z pozostalych galerii: BULWARK (UNDYING, IRON SKIN, TITAN'S HEART, BLOOD AND IRON, STILLWATER), RHYTHM (FLOW STATE, KILLING TEMPO, COUP DE GRACE, PLAGUE TEMPO, METRONOME).
- Efekty starszych wezlow innych niz BLOODLETTER: `TODO` (nie zbierano ich do publicznej notatki).

Zobacz tez: [[03 Klasy i ewolucje]] · [[06 Rasy i rerolle]] · [[12 Rarytety, relikty i przedmioty]]
