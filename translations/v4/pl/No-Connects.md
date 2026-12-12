---
layout: default
---
# Oznaczanie nieużywanych pinów
{: #mark-unused-pins}

Znaczniki braku połączenia wskazują, że pin celowo pozostawiono niepodłączony.

Używaj ich, gdy pin symbolu nie jest wykorzystywany w projekcie, ale chcesz
wyraźnie zaznaczyć to osobom czytającym schemat oraz weryfikatorowi reguł
projektowych.

## Do czego służą znaczniki braku połączenia
{: #what-no-connects-are-for}

- dokumentują celowo nieużywane piny,
- zmniejszają niejednoznaczność podczas przeglądu,
- pozwalają uniknąć ostrzeżeń i błędów DRC dotyczących pinów celowo pozostawionych bez połączenia.

Typowe przykłady to nieużywane wejścia logiczne, wolne kanały wzmacniacza
operacyjnego lub nieużywane piny złącza.

## Jak umieszczać znaczniki braku połączenia
{: #how-to-place-no-connects}

1. Wybierz narzędzie Brak połączenia (No Connect).
2. Umieść znacznik bezpośrednio na nieużywanym pinie (lub w miejscu, które ma pozostać niepodłączone).
3. Powtórz czynność dla każdego pinu celowo pozostawionego bez połączenia.

Znaczniki braku połączenia są proste: po umieszczeniu można je przenosić lub
usuwać, ale nie można ich w inny sposób edytować.

## Dobre praktyki
{: #best-practices}

- Konsekwentnie stosuj znaczniki braku połączenia dla wszystkich pinów celowo pozostawionych bez połączenia.
- Nie umieszczaj znaczników braku połączenia na pinach, które mają zostać później połączone przewodami.
- [Sprawdź połączenia](../Checking/) po większych zmianach. W wersji Desktop [uruchom weryfikację reguł projektowych (Design Rules Check)](../Design-Rules-Check/), aby wykryć nowo powstałe niepodłączone piny.
