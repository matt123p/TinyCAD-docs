---
layout: default
---
# Praca z asystentem AI
{: #working-with-the-ai-assistant}

Asystent AI TinyCAD zamienia instrukcje tekstowe, arkusze danych i obrazy obwodów w edytowalne symbole i rysunki. Działa w połączeniu ze zwykłym edytorem: możesz poprosić go o utworzenie obwodu, dodanie elementów do aktualnie otwartego rysunku, zbudowanie biblioteki symboli lub wyjaśnienie istniejącego połączenia.

**Tylko wersja desktopowa:** Asystent AI (chatbot) jest dostępny wyłącznie w aplikacji TinyCAD Desktop. Nie jest dostępny w wersji przeglądarkowej.

Aby z niego skorzystać, otwórz **Czat** na pasku narzędzi aplikacji Desktop. [Połącz dostawcę](../AI-Setup/), a następnie [wypróbuj zadanie związane z rysunkiem lub biblioteką](../AI-Tasks/).

## Co potrafi
{: #what-it-can-do}

| Zadanie | Jak pomaga asystent |
| --- | --- |
| **Utworzenie symbolu komponentu** | Generuje edytowalną grafikę, fizyczne numery wyprowadzeń, nazwy wyprowadzeń i typy elektryczne na podstawie określonego komponentu i obudowy. Jeśli istotny jest układ wyprowadzeń, dołącz arkusz danych producenta. |
| **Utworzenie lub rozszerzenie biblioteki symboli** | Dodaje kilka komponentów wielokrotnego użytku do biblioteki `.tclib` otwartej do edycji, w tym nazwy, opisy i mapowania wyprowadzeń. Większe kolekcje można tworzyć w kolejnych partiach. |
| **Narysowanie obwodu** | Wyszukuje odpowiednie symbole, umieszcza elementy, ustawia wartości i oznaczenia, łączy wyprowadzenia przewodami i etykietami oraz dodaje objaśniające notatki. |
| **Rozszerzenie istniejącego rysunku** | Dodaje złącze, kondensator odsprzęgający, czujnik, sterownik lub inny blok funkcjonalny, zachowując pozostałą część rysunku. |
| **Objaśnienie lub sprawdzenie obwodu** | Odczytuje bieżący rysunek i listę sieci, opisuje ścieżki sygnałów, identyfikuje wyprowadzenia w sieci oraz bada połączenia lub błędy reguł projektowych. |
| **Odtworzenie rysunku na podstawie dokumentu** | Odczytuje załączony plik PDF lub obraz obwodu i tworzy edytowalny szkic, dopytując o niejasne elementy lub połączenia. |
| **Uporządkowanie układu** | Zmienia rozmieszczenie elementów na całym arkuszu lub w określonej jego części, korzystając z funkcji układu i sprawdzania połączeń TinyCAD. |
| **Eksport wyniku** | Tworzy plik rysunku lub biblioteki symboli do pobrania, jeśli wyraźnie o to poprosisz. |

Wynikiem są obiekty TinyCAD, które możesz zaznaczać, edytować, łączyć przewodami i zapisywać. Na rysunku nowo utworzone symbole są umieszczane w stanie gotowym do połączenia. W bibliotece nowe komponenty stają się jej pozycjami. Nie musisz kopiować kodu XML z rozmowy ani konfigurować osobnego serwera MCP.

Asystent najpierw przeszukuje [dołączone biblioteki](../Bundled-Libraries/), a w razie potrzeby także publiczną kolekcję TinyCAD.net. Może przeszukiwać dołączone kolekcje, które nie są aktualnie wybrane w selektorze bibliotek. Wyszukiwanie symboli publicznych wymaga połączenia z internetem, także podczas korzystania z lokalnego modelu AI.

W przypadku części wielokrotnego użytku najpierw [utwórz lub otwórz bibliotekę niestandardową do edycji](../Custom-symbol-libraries/), a następnie otwórz Czat w oknie tej biblioteki. W przypadku obwodu aktywne powinno być okno docelowego rysunku. Powiedz asystentowi, o który arkusz, oznaczenia komponentów lub blok funkcjonalny chodzi. Obecnie pobieranie i umieszczanie symboli przez AI obsługuje **symbole jednoblokowe**; w przypadku elementów wieloblokowych, których asystent nie może zaimportować, użyj zwykłego edytora symboli.

{% include video-player.html src="/v4/videos/ai-assistant/ai-assistant-demo.mp4" poster="/v4/Images/ai-assistant/chat-open-desktop.png" caption="Tworzenie symbolu na podstawie arkusza danych w TinyCAD Desktop. Czas oczekiwania na przetwarzanie AI jest prezentowany z 12-krotnym przyspieszeniem i oznaczony na ekranie; interakcja i wyniki są prezentowane z normalną szybkością." %}

## Konfigurowanie połączenia
{: #set-up-a-connection}

[Wybierz dostawcę i połącz się z nim](../AI-Setup/). Przed przesłaniem plików zapoznaj się z informacjami o [prywatności i zapisywaniu](../AI-Setup/#settings-privacy-and-saving).

## Wybierz następne zadanie
{: #choose-your-next-task}

- [Dołącz arkusze danych i obrazy obwodów](../AI-Tasks/#attach-datasheets-and-circuit-images).
- [Wygeneruj blok obwodu](../AI-Tasks/#generate-a-circuit-block) lub [wykorzystaj ponownie podblok w projekcie](../AI-Tasks/#create-a-reusable-sub-block).
- [Narysuj obwód](../AI-Tasks/#create-a-complete-circuit) lub [rozszerz rysunek](../AI-Tasks/#add-parts-without-redrawing-the-circuit).
- [Utwórz komponent na podstawie arkusza danych](../AI-Tasks/#create-a-symbol-from-a-datasheet) lub [zbuduj bibliotekę](../AI-Tasks/#build-a-reusable-library).
- [Znajdź model SPICEкат](../AI-Tasks/#find-or-attach-a-spice-model) lub [sprawdź założenia XSPICE](../AI-Tasks/#check-xspice-assumptions).
- [Wyszukaj informacje o zakupie](../AI-Tasks/#research-parts-for-a-bill-of-materials).
- [Przejrzyj zmiany](../AI-Tasks/#review-an-edit) lub [rozwiąż problem z połączeniem](../AI-Setup/#troubleshooting).
