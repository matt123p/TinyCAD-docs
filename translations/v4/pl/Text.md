---
layout: default
---
# Dodawanie notatek i formatowanego tekstu
{: #add-notes-and-formatted-text}

Tekst służy do dokumentacji i poprawy czytelności rysunku.

Narzędzie Tekst w TinyCAD tworzy na rysunku pole tekstowe. Pola tekstowe to
podstawowy sposób dodawania czytelnych notatek, instrukcji, objaśnień i nagłówków
bezpośrednio na schemacie. Obsługują [Markdown](https://{{ page.manual_language | default: 'en' | replace: 'zh-CN', 'zh' }}.wikipedia.org/wiki/Markdown), dzięki czemu możesz formatować tekst za pomocą nagłówków, pogrubienia,
kursywy, list, list zadań i bloków kodu bez opuszczania obszaru rysunku.

Obiekty te nie mają charakteru elektrycznego i są pomijane podczas tworzenia list
połączeń oraz sprawdzania reguł projektowych.

## Tekst a etykiety
{: #text-vs-labels}

- Używaj narzędzia Tekst do dodawania notatek, objaśnień, tytułów i instrukcji produkcyjnych.
- Używaj [etykiet](../Labels/) w przypadku nazw sieci aktywnych elektrycznie.

Jeśli zamiast etykiety użyjesz tekstu, sieć nie zostanie połączona.

## Czym jest Markdown?
{: #what-is-markdown}
{: #what-is-markdown}

Markdown pozwala formatować zwykły tekst za pomocą prostych znaczników wpisywanych
z klawiatury. TinyCAD odczytuje te znaczniki i wyświetla nagłówki, pogrubienie oraz listy.

| Wpisujesz | Oznacza to |
|---|---|
| `# Power supply` | Nagłówek |
| `**Check polarity**` | Pogrubiony tekst |
| `*Optional*` | Tekst pisany kursywą |
| `- R1: 10 kΩ` | Element listy punktowanej |
| `` `R1` `` | Kod w tekście |

Gdy rozpoczynasz wiersz od `#` lub `-`, wstaw po nich spację. Między akapitami pozostaw pusty wiersz.

Aby wstawić kilka wierszy kodu, umieść `~~~` w osobnym wierszu przed kodem i po nim.
Poniższy przykład kompletnej notatki pokazuje, jak to zrobić.

## Pola tekstowe Markdown
{: #markdown-text-boxes}
{: #markdown-text-boxes}

Pola tekstowe Markdown są dostępne w [TinyCAD v4.0.11](../Changelog/#v4011).

1. Wybierz Tekst (Text) (lub naciśnij T) i przeciągnij, aby narysować pole na rysunku.
2. Kliknij wewnątrz pola i wpisz tekst w Markdown. Formatowanie pojawia się w trakcie pisania.
3. Kliknij w innym miejscu, aby zobaczyć sformatowaną notatkę bez znaczników Markdown. Jeśli treść jest przycięta,
   zmień rozmiar pola.

![Notatka Markdown wyrenderowana jako SVG, zawierająca nagłówek, listę komponentów, listę zadań i blok kodu.](../Images/markdown-preview.png)

### Edytowalne źródło Markdown
{: #editable-markdown-source}
{: #editable-markdown-source}

Nagłówki, pogrubienie, kursywa i przekreślenie są wyświetlane w odpowiednim formatowaniu,
a ich znaczniki pozostają widoczne i można je edytować. Kursor, zaznaczenie i zawijanie
wierszy uwzględniają styl tekstu. Kod ujęty w ogrodzenia lub z wcięciem pozostaje dosłowny;
kolorowanie składni nie jest stosowane.

Wybrana rodzina czcionek, jej rozmiar oraz ustawienia pogrubienia i kursywy określają styl
podstawowy. Nagłówki są skalowane względem tego rozmiaru; kod również używa wybranej rodziny
czcionek. Cofanie, kopiowanie i wklejanie oraz zapisywanie zachowują źródło Markdown.

![Edycja tej samej notatki z widocznymi znacznikami nagłówka, pogrubienia, listy, listy zadań i ogrodzenia kodu.](../Images/markdown-source-editor.png)

### Obsługiwane formatowanie
{: #supported-formatting}
{: #supported-formatting}

Obsługiwane formatowanie obejmuje nagłówki, pogrubienie, kursywę, przekreślenie, cytaty,
listy numerowane i punktowane, listy zadań, linie poziome, kod w tekście oraz bloki kodu
ujęte w ogrodzenia lub z wcięciem. Zwykłe podziały wierszy są zachowywane. Tabele,
łącza, obrazy i HTML są wyświetlane jako zwykły tekst, bez specjalnego formatowania
ani pobierania obrazów zdalnych.

Na przykład wpisz ten tekst źródłowy, aby utworzyć pokazaną notatkę:

````markdown
# RC filter
**Time constant:** τ = R × C

- R1: 10 kΩ
- C1: 100 nF

- [x] Draw the circuit
- [ ] Measure the response

~~~python
tau = 10_000 * 100e-9
~~~
````

- Zobacz także: [Kształty](../Shapes/)
