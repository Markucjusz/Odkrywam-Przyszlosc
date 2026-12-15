# Odkrywam Przyszłość 2.0 — plan rozwoju

Prace prowadzone na gałęzi `v2.0-development`. Główna wersja `main` pozostaje bez zmian podczas rozwoju.

## Wizja
Portal ma przekształcić się z agregatora RSS w czytelny radar nauki i technologii: pomagający oceniać znaczenie odkryć, rozumieć ich kontekst, śledzić dojrzałość technologii oraz budować osobistą bibliotekę.

## Etapy
1. Fundament UX: pełnotekstowe wyszukiwanie, filtry dat, ważności, ulepszone sterowanie i mobilność.
2. Warstwa odkryć: przejrzysty ranking (heurystyczny, oznaczony jako orientacyjny), objaśnienia i poziom dojrzałości — tylko jeśli dane źródłowe pozwalają, bez udawania weryfikacji.
3. Centrum użytkownika: preferencje, kolekcje, eksport biblioteki, odczyt/nieodczyt.
4. Wiarygodność: typ źródła, link do publikacji, metadane, ograniczenia i status preprint/publikacja, o ile dostępne.
5. Digest i PWA: przeglądy, instalowalność, wydajność, dostępność i testy.

## Zasady
- Nie podmieniamy produkcyjnej gałęzi main w trakcie developmentu.
- Brak wymogu płatnych API.
- Heurystyki nie są opinią ekspercką ani oceną jakości naukowej.
- Każdy etap sprawdzany przed integracją.
- Dane użytkownika pozostają lokalnie w przeglądarce.

## Changelog
- Rozpoczęto prace na gałęzi v2.0-development.
- Zabezpieczono istniejącą wersję przez pozostawienie main bez zmian.


## PWA — etap 1.1
- [x] Wzmocnienie cyklu życia Service Workera i wersjonowania cache.
- [x] Sieć-najpierw dla newsów i danych APOD z zapisem do cache przed zakończeniem żądania.
- [x] Fallback strony startowej do ostatniej kopii offline.
- [x] Rozszerzenie manifestu i wariantów ikon.
- [x] Komunikat stanu offline.
- [ ] Testy instalacji i zachowania offline na urządzeniach.
- [ ] Publikacja po akceptacji testów.
