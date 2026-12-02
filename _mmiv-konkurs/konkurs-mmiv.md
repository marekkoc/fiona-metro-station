# Konkurs MMIV-PRESIMAL Image Contest 2026 — zgłoszenie mapy Fiony

Created: 2026-12-02
Updated: 2026-12-02
Created with: Claude Opus 5.5 (claude-opus-5-5), effort: medium

## Zasady (skrót)

Źródło: https://mmiv.no/mmiv-conference-2026/ (konferencja 10–11.12.2026, Grand Hotel Terminus, Bergen)

- Termin: 1.12.2026, 23:59 CET (**minął**; o spóźnione zgłoszenie zapytać Eli Eikefjord, eli.nina.eikefjord@hvl.no).
- Jedno zgłoszenie na zarejestrowanego uczestnika.
- Plik: 1 obraz, wysoka rozdzielczość, ≤ 20 MB, .jpg / .png / .tiff.
- E-mail do noeska@mmiv.no, temat: `Image Contest 2026 – [Nazwisko] – [Krótki tytuł]`.
- Treść: tytuł (max 10 słów), autorzy + afiliacje + e-maile, podpis (max 60 słów: co pokazuje, związek z badaniami medycznymi / kliniką).
- Ocena (1–5): wartość naukowa, efekt wizualny, oryginalność, storytelling (podpis zrozumiały dla szerokiej publiczności).
- Obraz w pełni zanonimizowany (mapa nie zawiera danych pacjentów).
- Wysyłam sam; Claude niczego nie wysyła.

## Tytuł (wybór: 1, 2 albo 3; roboczo nr 1)

1. **Mind the Gap: Only Anonymized Data Leave Fiona** (roboczy)
   - „Mind the gap” z londyńskiego metra (styl mapy) + przerwy (gaps) w pasie anonimizacji: tylko tamtędy wjeżdżają dane nieanonimowe; wyjść można tylko przez anonimizację.
2. **What Happens in Fiona Stays Anonymous**
   - parafraza „What happens in Vegas stays in Vegas”: prywatność z przymrużeniem oka.
3. **The Secret Life of Patient Data**
   - tajemnica = poufność; „życie” danych w ruchu.

## Podpis (max 60 słów)

Wybrany wariant C (storytelling), 60 słów:

> How does a clinical scan become research data? This metro map of FIONA, the imaging research gateway at hospitals in Bergen (Haukeland) and Oslo (OUS, Ahus), follows each study: in through three gaps, parked in quarantine, assigned to a project, then anonymized in the striped band around the system. Every vehicle that leaves is striped: no patient identity travels further.

Tłumaczenie (PL):

> Jak skan kliniczny staje się danymi badawczymi? Ta mapa metra systemu FIONA, bramki dla danych obrazowych do badań naukowych w szpitalach w Bergen (Haukeland) i Oslo (OUS, Ahus), śledzi drogę każdego badania: wjazd przez jedną z trzech przerw, postój w kwarantannie, przypisanie do projektu, a potem anonimizacja w zakreskowanym pasie otaczającym system. Każdy pojazd, który wyjeżdża, jest zakreskowany: tożsamość pacjenta nie jedzie dalej.

- Szpitale w Oslo z repozytorium Clara (`fiona-repos/Clara/VISION_AND_REQUIREMENTS.md:892-893`): OUS = Oslo University Hospital (Rikshospitalet, Ullevål, Radiumhospitalet, Aker), Ahus = Akershus University Hospital (Nordbyhagen, Lørenskog; Kongsvinger).
- Fiona działa w obu (OUS, Ahus) — potwierdzone 2026-12-02.

## Obraz

Wybrane (2026-12-02): `fiona-metro-mmiv-konkurs-60s.png`, `fiona-metro-mmiv-konkurs-70s.png` (ten katalog), 5520 × 3240 px, ok. 0,7 MB (limit 20 MB).

Jak powstały (do powtórzenia):
- Kopia aplikacji (commit `5d7bb13` + poprawka `lotEntryAt`), Brave bez okna:
  `brave-browser --headless=new --disable-gpu --hide-scrollbars --window-size=1840,1080 --force-device-scale-factor=3 --virtual-time-budget=60000 --screenshot=plik.png file://.../index.html` (60000 / 70000 = sekundy animacji).
- Zmiany tylko w kopii:
  - `index.html`: sama mapa na całe okno (ukryte: tytuł, legenda, menu, opis, Log board); ukryte ikony logów, promienie przycisków i pierścienie postępu (`.flash, .btn-rays, .ring`);
  - `index.html`: `requestAnimationFrame` przez `setTimeout` (w trybie bez okna zegar klatek stoi), stały seed `Math.random` (20261202), animacja startuje sama z Vehicles = ∞;
  - `vehicles.js`: odstęp wysyłania 0,3–0,8 s, hamulec przy 2 czekających, Quarantine 4–8 s (przerwy 8–14 s, 30 %), Anonymization 3 s, WSI 2,5 s (pełny parking i kolejka przed rPACS).

## Animacja 5 s

`fiona-metro-mmiv-animacja-5s.mp4` (ten katalog): MP4 H.264, 1840 × 1080, 25 kl./s, 5 s, 0,7 MB.

Jak powstała: ta sama kopia co obrazy, ale z ikonami logów, promieniami i pierścieniami; tempo ok. 1/3 (`speed = 0.33`), rozgrzewka 180 s.
Brave bez okna sterowany przez protokół DevTools (skrypt Node `record.mjs`): czas strony przesuwany o 40 ms na klatkę (`Emulation.setVirtualTimePolicy`), zrzut każdej klatki (`Page.captureScreenshot`), 125 klatek → `ffmpeg -framerate 25 -i frame-%03d.png -c:v libx264 -pix_fmt yuv420p -crf 18 film.mp4`.

## List do Noeski i Eli (wysyła Marek)

Afiliacja z plakatu `mmiv_2025/2025_MMIV_conference_poster/2025_MMIV_Fiona_Poster_A0_v10.pdf`.
Do: noeska@mmiv.no, eli.nina.eikefjord@hvl.no. Załączniki: `fiona-metro-mmiv-konkurs-70s.png` (albo `-60s.png`), `fiona-metro-mmiv-animacja-5s.mp4`.

**Temat:** Image Contest 2026 – Kociński – Mind the Gap

> Hi Noeska and Eli,
>
> I know I'm a day late (sorry!), but I hope I can still squeeze in an entry for the Image Contest. I've attached the image and, just for fun, a short 5-second animation of it.
>
> **Title:** Mind the Gap: Only Anonymized Data Leave Fiona
>
> **Authors:** Marek Kociński, Hauke Bartsch
> MMIV, Department of Radiology, Haukeland University Hospital, Bergen
> marek.michal.kocinski@helse-bergen.no, hauke.bartsch@helse-bergen.no
>
> **Caption:** How does a clinical scan become research data? This metro map of FIONA, the imaging research gateway at hospitals in Bergen (Haukeland) and Oslo (OUS, Ahus), follows each study: in through three gaps, parked in quarantine, assigned to a project, then anonymized in the striped band around the system. Every vehicle that leaves is striped: no patient identity travels further.
>
> If it's too late, no worries, I'll enjoy the conference anyway :)
>
> Thanks a lot!
> Marek
