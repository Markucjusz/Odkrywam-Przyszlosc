# Testy V2.0 — lista kontrolna

## Etap 1 — zmiany wdrożone na gałęzi rozwojowej
- [x] Wyszukiwanie obejmuje tytuł, tytuł oryginalny, opis, pełny opis, źródło i kategorię.
- [x] Filtr zakresu dat: 24h, 3 dni, 7 dni.
- [x] Ranking heurystyczny 1–5 (oznaczony jako orientacyjny).
- [x] Oznaczanie wyników jako przeczytanych.
- [x] Eksport zapisanych artykułów JSON.
- [x] Responsywność dodatkowych narzędzi.
- [x] Preferencja ograniczonych animacji.

## Test ręczny przed publikacją
- [ ] Sprawdź kategorię, język, źródło, datę i wyszukiwanie łącznie.
- [ ] Sprawdź widok rankingowy, sortowanie i paginację.
- [ ] Oznacz wyniki jako przeczytane; potwierdź licznik i filtr nieprzeczytanych.
- [ ] Eksport zapisu na telefonie i komputerze.
- [ ] Test jasnego/ciemnego motywu oraz modal/deep-link.
- [ ] Test szerokości ekranu 360px i desktop.
- [ ] Test po awarii pobrania news.json.

## Etapy wdrożone na gałęzi rozwojowej (wstępne)
- [x] Przewodnik interpretacyjny w podglądzie: orientacyjny status etapu, znaczenie i zastrzeżenia.
- [x] Preferencje kategorii i personalizowany strumień (lokalnie w przeglądarce).
- [x] Radar tygodnia: pięć artykułów z ostatnich 7 dni wg heurystyki, bez generowania fikcyjnych syntez.

## Kolejne zadania
- [x] Metadane orientacyjne: typ badania i status publikacji w pipeline RSS.
- [x] PWA: manifest, ikona SVG, rejestracja service worker, podstawowy cache/offline shell.
- [x] Animacja tła zatrzymuje się w ukrytej karcie i respektuje reduced motion.
- [x] Ochrona aktualizacji RSS przed nadpisaniem archiwum pustym zestawem.
- [ ] Optymalizacja i finalne testy przeglądarkowe.
- [ ] Testy przeglądarkowe całego interfejsu i integracji.


## PWA — test ręczny
- [ ] Sprawdź manifest i ikonę na urządzeniu.
- [ ] Sprawdź propozycję instalacji / dodanie do ekranu głównego.
- [ ] Po pierwszym załadowaniu włącz tryb offline i sprawdź stronę oraz cache newsów/APOD.
- [ ] Po ponownym wejściu online potwierdź aktualizację danych.


## PWA 1.1 — testy przed publikacją
- [ ] Manifest ładuje się bez błędów i wskazuje poprawne ikony.
- [ ] Instalacja działa w obsługiwanej przeglądarce desktopowej.
- [ ] Dodanie do ekranu głównego działa na Androidzie.
- [ ] Po pierwszym pełnym załadowaniu strona startuje bez sieci.
- [ ] `news.json` i `apod.json` wyświetlają ostatnią zapisaną kopię offline.
- [ ] Po ponownym połączeniu dane aktualizują się z sieci.
- [ ] Komunikat offline pojawia się i znika po odzyskaniu połączenia.
- [ ] Zapisane artykuły, przeczytane, motyw i zainteresowania pozostają zachowane.
- [ ] Offline: zapisany artykuł otwiera się w podglądzie aplikacji.
- [ ] Offline: kliknięcie linku do źródła nie opuszcza aplikacji i pokazuje komunikat o wymaganym internecie.
- [ ] Online: link do oryginalnej strony źródłowej otwiera się normalnie.
- [ ] Aktualizacja Service Workera nie usuwa danych użytkownika.
- [ ] Brak błędów w konsoli i Network na desktopie oraz Androidzie.

Ograniczenia: zewnętrzne obrazy, Google Fonts, GoatCounter i pobieranie nowych danych wymagają połączenia. Tryb offline korzysta z ostatnich zapisanych kopii.
