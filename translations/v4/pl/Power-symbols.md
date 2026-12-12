---
layout: default
---
# Dodawanie zasilania i masy
{: #add-power-and-ground}

Symbole zasilania wskazują połączenie z nazwanymi sieciami zasilającymi, takimi jak `GND`, `+5V`,
`VCC` lub `+3V3`.

Wszystkie symbole zasilania o tej samej nazwie są uznawane za połączone elektrycznie.

{% include video-player.html
	src="/v4/Images/video/Video 5.mp4"
	width=1596
	height=700
	caption="Film pokazujący, jak umieszczać symbole zasilania."
%}

<p>
	<a href="/v4/examples/Simple%20Drawing.dsn" class="btn btn-primary" download>
		<i class="bi bi-download me-1" aria-hidden="true"></i>&nbsp;Pobierz
	</a>
</p>

## Jak działają symbole zasilania
{: #how-power-symbols-work}

- Łączność sieci zależy od **nazwy zasilania**.
- **Kształt** ma wyłącznie znaczenie wizualne i nie zmienia łączności.
- Orientacja i kształt służą poprawie czytelności oraz zachowaniu stylu rysunku.

Używaj spójnych nazw w całym projekcie, aby uniknąć podziału sieci zasilających.

## Zasady rozmieszczania
{: #placement-rules}

1. Wybierz narzędzie Zasilanie.
2. Wybierz orientację, kształt i nazwę.
3. Umieść symbol i podłącz przewód do końcówki wyprowadzenia symbolu.

Podłączaj przewody do końcówki wyprowadzenia symbolu zasilania (a nie tylko w pobliżu grafiki), aby
połączenie zostało rozpoznane.

## Ukryte wyprowadzenia zasilania w symbolach
{: #hidden-power-pins-on-symbols}

Niektóre symbole z bibliotek mają ukryte wyprowadzenia zasilania (na przykład wiele rodzin układów logicznych).
Te wyprowadzenia są automatycznie łączone z pasującymi nazwami sieci zasilających.

Używaj nazw wymaganych przez bibliotekę symboli (na przykład `VCC`/`GND`, jeśli
jest to wymagane), aby automatyczne połączenia zasilania działały prawidłowo.

## Edycja i style
{: #editing-and-styles}

Możesz zmienić kształt symbolu zasilania, zaznaczając go, a następnie wybierając nowy kształt na
pasku narzędzi.

## Zachowanie w wielu arkuszach
{: #multi-sheet-behavior}

Nazwy sieci zasilających są globalne w kontekście projektu używanym do tworzenia listy sieci.
Spójne nazewnictwo na wszystkich arkuszach zapewnia zamierzoną łączność zasilania.

[Sprawdź ukryte wyprowadzenia zasilania](../Symbol-pins/#power-and-hidden-pins) podczas tworzenia symbolu bibliotecznego. W przypadku symulacji [podłącz węzeł SPICE 0](../Simulation/#ground-connections-and-models). Sama sieć o nazwie GND nie ustanawia tego punktu odniesienia.
