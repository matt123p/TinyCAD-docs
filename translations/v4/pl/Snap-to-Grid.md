---
layout: default
---
# Korzystanie z siatki i przyciągania
{: #use-the-grid-and-snapping}

Przyciąganie do siatki sprawia, że położenie myszy jest przyciągane do najbliższego punktu siatki podczas rysowania lub umieszczania elementów. Dzięki temu symbole i przewody pozostają wyrównane, a połączenia trafiają dokładnie w prawidłowe punkty przyłączeniowe.

## Dlaczego to ważne
{: #why-it-matters}

- Utrzymuje połączenie końców przewodów ze stykami symboli — jeśli nie używasz przyciągania do siatki, istnieje ryzyko, że przewody nie połączą się ze stykami.
- Zapobiega wizualnym przesunięciom, które mogą wyglądać poprawnie, ale dla narzędzi TinyCAD oznaczają brak połączenia elektrycznego.

Podczas standardowej pracy nad schematem przyciąganie do siatki powinno być włączone.

## Wyświetlanie siatki i włączanie przyciągania
{: #showing-the-grid-and-enabling-snapping}

Otwórz menu paska narzędzi **Settings**, a następnie wybierz **Settings**, aby zmienić te niezależne opcje:

- **Show the grid** określa, czy widoczne są punkty siatki. Wyłączenie tej opcji nie wyłącza przyciągania.
- **Snap to grid** określa wyrównywanie podczas umieszczania i przesuwania obiektów. Wyłączenie tej opcji nie ukrywa siatki.

Punkty siatki mogą być ukrywane, gdy widok jest zbyt mocno pomniejszony, by można je było wyraźnie wyświetlić.

![Okno dialogowe Settings z osobnymi polami wyboru Show the grid i Snap to grid.](../Images/grid-settings.png)

Gdy obiekty są zaznaczone, klawisze strzałek przesuwają je o odstęp siatki, jeśli przyciąganie jest włączone. Gdy przyciąganie jest wyłączone, obiekty przesuwają się małymi krokami, bez zaokrąglania położenia do siatki. Przytrzymaj **Ctrl**, aby przesuwać małymi krokami niezależnie od ustawienia przyciągania. Gdy nic nie jest zaznaczone, klawisze strzałek przesuwają widok.

## Odstęp siatki
{: #grid-spacing}

TinyCAD obsługuje 3 tryby odstępu siatki:

- **Normal grid spacing**: najlepszy do większości prac nad schematami.
- **Fine grid spacing**: większa gęstość punktów (dwukrotnie więcej punktów), przydatna przy dodawaniu opisów i rysowaniu symboli.
- **User grid spacing**: niestandardowa wartość odstępu wprowadzona w oknie dialogowym ustawień, w mm lub calach, zależnie od bieżących jednostek.

Zaleca się używanie **Fine grid** we wszystkich rysunkach.

Spróbuj [połączyć dwa styki](../Wires/). Jeśli przewód tylko wygląda na połączony, [sprawdź jego punkty końcowe](../Connection-problems/).
