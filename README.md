# Odkrywam Przyszłość

Automatyczny portal agregujący odkrycia naukowe i technologiczne w 4 spójnych kategoriach (**Kosmos**, **AI i Tech**, **Biologia**, **Fizyka i Ziemia**) z pamięcią tłumaczeń, archiwum 14-dniowym, banerem NASA APOD oraz generatorem `sitemap.xml`.


## PWA — etap 1.1 (przygotowanie do testów)

Aplikacja może być instalowana jako PWA na obsługiwanych przeglądarkach. Etap 1.1 wzmacnia istniejący fundament:
- rozszerzony manifest i osobne warianty ikon SVG;
- aktualizowany cache zasobów aplikacji;
- strategia sieć-najpierw dla danych newsów i NASA z kopią offline;
- strona aplikacji dostępna z cache po wcześniejszym załadowaniu;
- widoczny komunikat o braku połączenia;
- zachowanie istniejących danych użytkownika w LocalStorage.

Tryb offline pokazuje ostatnią zapisaną kopię danych, jeśli była wcześniej pobrana. Zapisane artykuły można czytać w podglądzie aplikacji; przejście do oryginalnej strony wydawcy wymaga internetu i jest blokowane z czytelnym komunikatem, gdy urządzenie jest offline. Zewnętrzne obrazy artykułów, fonty, GoatCounter oraz aktualizacja RSS również wymagają sieci. PWA nie oznacza pełnej dostępności wszystkich treści bez internetu.

Zmiany etapu 1.1 są przygotowane na gałęzi `pwa-1.1-hardening`; przed publikacją wymagają testów instalacji i offline na urządzeniach.

## Portfolio autora

Więcej aplikacji i projektów: [Project Lab — portfolio projektów](https://markucjusz.github.io/Project-Hub/).
