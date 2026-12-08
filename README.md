# Budżet wesela bez niespodzianek

Statyczna strona sprzedażowa jednego e-booka. Nie wymaga instalacji zależności ani budowania.

## Podgląd lokalny

Z katalogu repozytorium uruchom:

```sh
python3 -m http.server 3000 --bind 0.0.0.0 --directory site
```

## Włączenie sprzedaży

1. Utwórz produkt cyfrowy w Naffy, Easycart lub innej platformie, która obsługuje płatność i automatyczną dostawę PDF. Pełny PDF wgraj wyłącznie do zamkniętego mechanizmu dostawy platformy.
2. W pliku `site/sprzedaz.js` uzupełnij `koszyk` publicznym adresem HTTPS gotowej płatności, `cenaPLN` ceną w złotych (liczba) oraz `dostawa` potwierdzonym opisem dostawy. Przycisk otwiera koszyk po uzupełnieniu tych trzech pól. Przy obecnych ustawieniach otwiera komunikat demonstracyjny.
3. W tym samym pliku wpisz dane sprzedawcy i kontakt oraz adresy HTTPS własnego regulaminu, polityki prywatności i informacji o prawach konsumenta. Zweryfikuj zgodność treści oferty z koszykiem.
4. Przed włączeniem sprzedaży przetestuj przekierowanie, płatność i dostarczenie PDF w trybie testowym dostawcy, jeśli jest dostępny.

## Publikacja

Połącz repozytorium z Netlify. Plik `netlify.toml` ustawia katalog publikacji na `site`. Przy ręcznym wdrożeniu prześlij tylko katalog `site`. Nie kopiuj pełnego e-booka do projektu ani katalogu hostingu.

Publiczne obrazy pochodzą z okładki i trzech wybranych stron PDF (3, 11 i 17) oraz dwóch wygenerowanych fotografii. Fonty Instrument Serif i DM Sans są przechowywane lokalnie wraz z licencjami.
