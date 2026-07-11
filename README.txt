Łoś Smash & Ribs | Smash Burgery i Żeberka
==========================================

Gotowa statyczna strona HTML/CSS/JS przygotowana do publikacji na GitHub Pages.

Struktura
---------
index.html
menu.html
opinie.html
kontakt.html
404.html
styles.css
script.js
robots.txt
sitemap.xml
manifest.webmanifest
assets/
  images/
    provided/
  icons/
  logo/

Uruchomienie lokalne
--------------------
1. Otwórz plik index.html w przeglądarce.
2. Alternatywnie uruchom w katalogu strony:
   python -m http.server 8080
3. Otwórz http://localhost:8080/

Publikacja na GitHub Pages
--------------------------
1. Utwórz repozytorium na GitHub.
2. Umieść zawartość tego katalogu w głównym katalogu repozytorium.
3. W GitHub wybierz Settings -> Pages.
4. Ustaw publikację z gałęzi main i katalogu root.
5. Po podpięciu docelowej domeny .pl wpisz jej pełny adres w:
   - canonical,
   - og:url,
   - sitemap.xml,
   - robots.txt.

Potwierdzone dane
-----------------
Telefon:
530 506 888

Godziny:
- poniedziałek: zamknięte,
- wtorek-czwartek: 12:00-21:00,
- piątek: 12:30-21:00,
- sobota: 12:00-21:00,
- niedziela: 12:30-19:00.

Google:
- ocena: 4,7 / 5,
- liczba opinii w chwili aktualizacji: 63,
- bezpośredni profil Google został podpięty na stronach Opinie i Kontakt.

Zamówienia:
- online,
- odbiór osobisty,
- dostawa,
- zamówienie na miejscu.

Menu
----
Nazwy, składy, warianty i ceny zostały przepisane z dostarczonego zdjęcia menu.
Dane są zapisane w czytelnej tablicy obiektów menuItems w script.js.

Menu na stronie jest celowo tekstowe:
- bez zdjęć przy pozycjach,
- nazwa,
- skład lub opis,
- cena albo warianty cenowe,
- osobne dodatki i opcje zestawów.

Przy kolejnej zmianie cen wystarczy edytować odpowiedni obiekt w script.js.

Zdjęcia i prawa
----------------
Katalog assets/images/provided zawiera:
- zdjęcie smash burgera z frytkami przekazane przez użytkownika,
- zdjęcie wnętrza przekazane przez użytkownika,
- materiały pobrane z oficjalnego profilu Instagram restauracji za zgodą użytkownika,
- zrzut menu i materiały robocze Google niewyświetlane jako główne zdjęcia strony.

Grafiki zastępcze dań zostały usunięte. Sekcje bez prawdziwych fotografii korzystają z typografii, cen i subtelnych tekstur CSS.

Opinie
------
Na stronie wykorzystano prawdziwe treści z dostarczonych zrzutów Google.
Nie dodano fikcyjnych autorów ani recenzji.
Ocena i liczba opinii zmieniają się w czasie, dlatego warto je okresowo aktualizować.

Formularz
---------
Formularz kontaktowy został usunięty, ponieważ restauracja nie ma wskazanego adresu e-mail.
Kontakt odbywa się przez telefon, zamówienia online, profil Google i social media.

Dane pozostające do uzupełnienia
--------------------------------
- ostateczna domena .pl,
- dokładne zdjęcia żeberek, lawaszy i pozostałych specjałów,
- informacje o alergenach, jeśli lokal je udostępni,
- ewentualne oznaczenia bestsellerów lub nowości wskazane przez właścicieli.

Linki
-----
Zamówienia:
https://lossmashribs.order.app.hd.digital/menus

Instagram:
https://www.instagram.com/los_smash.ribs/

Facebook:
https://www.facebook.com/p/%C5%81o%C5%9B-Smash-Ribs-61589989844638/

Adres:
Osiedle Karola Szymanowskiego 3C, 32-020 Wieliczka

Uwagi techniczne
----------------
- Wyłącznie HTML5, CSS3 i czysty JavaScript.
- Brak bibliotek i frameworków.
- Menu generowane z tablicy obiektów w script.js.
- Menu mobilne zamyka się po kliknięciu linku lub klawiszem Escape.
- Animacje respektują prefers-reduced-motion.
- Ścieżki są względne i zgodne z GitHub Pages.
- Cięższe efekty są wyłączone na urządzeniach mobilnych.

TikTok:
https://www.tiktok.com/@los.smash_ribs
