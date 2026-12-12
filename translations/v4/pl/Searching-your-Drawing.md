---
layout: default
---
# Znajdowanie i edytowanie obiektów
{: #find-and-edit-objects}

1. Otwórz **Wyszukiwanie** w dolnym panelu lub naciśnij **Ctrl+F**, gdy rysunek jest aktywny.
2. Wpisz tekst, taki jak **R1**. Wybierz wynik i sprawdź, który element został podświetlony.
3. Zaznacz komponent na arkuszu, aby [edytować jego wartość lub oznaczenie](../Component-properties/). Wyszukaj ponownie, aby sprawdzić nowy tekst.

Aby prześledzić sygnał przez kilka komponentów, zamiast tego [wyszukaj w widoku Netlist](../Netlist-Editor/#find-a-net). W przypadku powiązanego rysunku użyj polecenia [Wyszukaj w hierarchii (Search hierarchy)](../Hierarchical-Designs/#browse-the-hierarchy).

Spróbuj znaleźć oznaczenie w poniższym przykładzie do pobrania.

{% include video-player.html
	src="/v4/Images/video/Video 3.mp4"
	width=1330
	height=888
	caption="Film instruktażowy pokazujący, jak wyszukiwać na rysunku."
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Pobierz
	</a>
</p>

## Tymczasowe ukrywanie obiektów
{: #temporarily-hiding-objects}

Aby uzyskać dostęp do obiektów znajdujących się pod zatłoczoną częścią rysunku:

1. Zaznacz obiekty, które chcesz odsunąć na bok.
2. Otwórz menu kontekstowe rysunku (kliknij prawym przyciskiem myszy lub naciśnij i przytrzymaj na ekranie dotykowym)
   i wybierz **Ukryj zaznaczone (Hide selected)**.
3. Po zakończeniu otwórz menu kontekstowe i wybierz **Pokaż wszystkie ukryte obiekty (Show all hidden objects)**,
   aby przywrócić wszystkie ukryte obiekty na bieżącym arkuszu.

Ukrytych obiektów nie można zaznaczać na obszarze roboczym. Ukrywanie to
tymczasowe ustawienie widoku: nie usuwa obiektów ani nie zapisuje flagi ukrycia w pliku
rysunku. Ukryte obiekty nadal uczestniczą w połączeniach elektrycznych i
listach sieci, a także są widoczne na wydrukach i w plikach PDF.
