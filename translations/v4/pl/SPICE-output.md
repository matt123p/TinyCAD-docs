---
layout: default
---
# Eksport SPICE i dostosowywanie modeli
{: #export-spice-and-customise-models}

TinyCAD obsługuje zarówno [zintegrowaną symulację ngspice](../Simulation/), jak i eksport listy połączeń SPICE do zewnętrznego symulatora. Oba rozwiązania zależą od szablonów SPICE komponentu i mapowania wyprowadzeń. Sam wygląd symbolu nie opisuje jego zachowania elektrycznego.

Aby wybrać model już dołączony do TinyCAD, zacznij od [dołączonych modeli SPICE (Bundled SPICE models)](../Bundled-SPICE-Models/).

<aside class="manual-ai-callout" markdown="1">

**Asystent AI · TinyCAD Desktop**

**Sprawdź model przed eksportem**

Poproś asystenta o znalezienie odpowiedniego modelu SPICE i porównanie kolejności jego zacisków z wyprowadzeniami symbolu. Zweryfikuj każde proponowane mapowanie i wskaż wszelkie założenia przed eksportem.

**AI może się mylić. Nie polegaj na AI przy projektowaniu krytycznych układów.**
{: .manual-ai-warning}

[Połącz się z asystentem AI (Connect the AI assistant)](../AI-Setup/)
[Znajdź model SPICE i sprawdź go (Find and check a SPICE model)](../AI-Tasks/#find-or-attach-a-spice-model)

</aside>

## Modele, szablony i kolejność wyprowadzeń
{: #models-templates-and-pin-order}

Rezystor może używać natywnego elementu SPICE. Tranzystor może wymagać `.model`; bardziej złożone urządzenie może używać `.subckt`. Ustawienia SPICE wstawionego symbolu łączą numery jego fizycznych wyprowadzeń z zaciskami oczekiwanymi przez dany model. Sprawdź kartę **SPICE** we właściwościach symbolu; atrybuty instancji mogą zastępować wartości domyślne symbolu.

Szablony używają:

- **`%(pin)`** dla połączonej sieci określonego numeru wyprowadzenia TinyCAD.
- **`$(attribute)`** dla atrybutu komponentu.
- **`refnum`** jako specjalnie obsługiwanego sufiksu oznaczenia, dzięki czemu zachowany zostaje prefiks urządzenia SPICE z szablonu.

Na przykład szablon rezystora może wyglądać tak:

```text
R$(refnum) %(1) %(2) $(Value)
```

Dla oznaczenia R3, sieci 7 i 9 oraz wartości `10k` wygeneruje:

```spice
R3 7 9 10k
```

Atrybut bazowego szablonu modelu to **`$$SPICE`**; tekst prologu to **`$$SPICE_PROLOG`**. Szablon może zmieniać kolejność wyprowadzeń: nie zakładaj, że wyprowadzenie schematowe 1 jest pierwszym zaciskiem SPICE. Element BJT oczekuje kolejno **kolektora, bazy, emitera**. Jeśli symbol ma numery: baza 1, emiter 2 i kolektor 3, szablon musi w tej kolejności podstawiać `%(3) %(1) %(2)`. Podukład korzysta z kolejności zadeklarowanej w wierszu `.subckt`, która może różnić się od kolejności wyprowadzeń obudowy urządzenia.

Analizuj rzeczywisty symbol i model łącznie. Wyprowadzenia zasilania, ukryte wyprowadzenia, warianty tranzystorów i modele wzmacniaczy operacyjnych często powodują niezgodności. Ogólny behawioralny model w stylu 741 nie jest kompletnym makromodelem 741 kwalifikowanym przez producenta.

## Używanie modelu w zintegrowanej symulacji
{: #use-a-model-in-integrated-simulation}

1. Zacznij od [dołączonego modelu (bundled model)](../Bundled-SPICE-Models/) lub dodaj odpowiedni szablon Custom do symbolu. Potwierdź, że mapowanie wyprowadzeń odpowiada kolejności zacisków modelu.
2. TinyCAD automatycznie rozpoznaje powiązane dołączone modele. Jeśli model Custom wymaga zewnętrznego tekstu, użyj **Setup → SPICE models**, aby dołączyć go pod logiczną nazwą pliku, taką jak `part.lib`, `part.cir` lub `part.mod`.
3. Rozwiąż zależności `.include` i `.lib` za pomocą tych załączników. Zapisz rysunek, aby zachować w nim wymagane definicje.
4. Podłącz masę **0**, ustaw analizę w **Setup**, a następnie uruchom symulację i sprawdź diagnostykę.

Zarządzany silnik nie pobiera modelu ze strony internetowej ani nie odczytuje dowolnej ścieżki bezwzględnej na komputerze. Jawnie dostarcz wymagane zależności. Nie wykonuje też dowolnych poleceń powłoki, skryptów `.control`, plików startowych, zewnętrznych modułów natywnych ani zależności urządzeń opartych na plikach. Model producenta używający składni specyficznej dla danego symulatora może wymagać dostosowania; określenie „zgodny z SPICE” nie gwarantuje identycznych dialektów.

Arkusz Simulation TinyCAD zarządza poleceniami analizy i końcowym `.end`. **Symbol RUN ze starszych wersji nie jest wymagany.** Przenieś stare ustawienia analizy do Setup i usuń symbol RUN ze starszej wersji podczas dostosowywania rysunku przeznaczonego do eksportu. Usuń instrukcje analizy i `.end` z pozostałych atrybutów komponentów; te polecenia są odrzucane w zintegrowanej ścieżce szablonów komponentów.

Przed redystrybucją sprawdź licencję modelu producenta. Zapoznaj się z udokumentowaną kolejnością wyprowadzeń, jednostkami, założeniami modelu i obsługiwanym symulatorem. Zachowaj dokumentację producenta wraz z notatkami dotyczącymi modelowania.

## Sprawdzanie i eksport listy połączeń SPICE
{: #inspect-and-export-a-spice-netlist}

Lista połączeń to tekstowy opis urządzeń i węzłów, które je łączą. Masa ma nazwę `0`. Typowa zawartość obejmuje definicje modeli i konfiguracji, wiersze komponentów, dyrektywy analizy oraz końcowy `.end`. Warto sprawdzić:

- Czy każdy komponent odwołuje się do właściwego modelu i wartości?
- Czy połączone wyprowadzenia mają oczekiwane nazwy sieci?
- Czy występują sieci zasilania/powrotu, w tym 0?
- Czy kolejność zacisków półprzewodnika lub podukładu jest prawidłowa?
- Czy wszystkie definicje modeli i dołączony tekst są dostępne dla wybranego silnika?

W przypadku zintegrowanej konfiguracji otwórz **Simulation sheet → Diagnostics → Generate circuit text**, sprawdź rozwinięty opis układu, a następnie wybierz **Export circuit**, aby zapisać `simulation.cir`. Zawiera on zarządzane ustawienia analizy i może odwoływać się do oddzielnych plików modeli za pomocą `.include`. Zewnętrzny symulator wymaga kopii tych plików we wskazanych lokalizacjach.

W przypadku eksportu opartego na starszych szablonach użyj osobnego polecenia **Generate Spice NetList** w menu File przeglądarki lub menu Tools wersji Desktop. Jest ono niezależne od okna [Generate Netlist](../Generate-Netlist/) przeznaczonego dla PCB. To polecenie osadza odwołane definicje dołączonych modeli. Dostarcz wszelkie zależności zewnętrzne używane przez szablony Custom i sprawdź, czy dyrektywy analizy i uruchomienia odpowiadają zewnętrznemu silnikowi. Można też bezpośrednio sprawdzić plik `.cir` z samouczkiem towarzyszącym. **Otwórz rysunek `.dzn` w TinyCAD; lista połączeń `.cir` nie jest plikiem rysunku TinyCAD.**

### Starsze szablony eksportu
{: #legacy-export-templates}

System szablonów przeznaczony do eksportu obsługuje treść modelu dla każdej instancji oraz prolog i epilog dla każdego symbolu. Identyczne prologi/epilogi są deduplikowane. Priorytety mieszczą się w zakresie od 0 do 9: prologi są wykonywane od niskiego do wysokiego priorytetu; epilogi są porządkowane tak, aby priorytet 0 występował na końcu.

Starsze rysunki mogą używać symbolu **RUN** bez wyprowadzeń, którego prolog/epilog dostarcza dyrektywy analizy i zakończenia dla eksportowanego opisu układu. Jest to konwencja eksportu, a nie instrukcja dodania RUN do zintegrowanego arkusza Simulation. Przejrzyj te instrukcje przed uruchomieniem eksportowanego pliku w osobnym symulatorze.

### Szablony warunkowe
{: #conditional-templates}

W szablonach eksportowych/Custom obsługiwane formy warunkowe obejmują:

```text
?( defined(attribute), true text, false text )
?( not_defined(attribute), true text, false text )
?( empty(attribute), true text, false text )
?( not_empty(attribute), true text, false text )
?( connected(pin), true text, false text )
?( not_connected(pin), true text, false text )
```

Warunki można zagnieżdżać. Sprawdź rozwinięty opis układu, zamiast oceniać złożony szablon wyłącznie na podstawie jego tekstu źródłowego.

## Zapis numeryczny i przenośność
{: #numerical-notation-and-portability}

W tekście SPICE **`M` oznacza mili**, tak samo jak `m`; użyj **`Meg`** dla mega. `1k`, `100n` i `10u` to często spotykane wartości. Używaj jawnych parametrów i odwołań do modeli, zamiast polegać na nieokreślonych wartościach domyślnych symulatora.

Dokumentacja wiersza poleceń zewnętrznego ngspice obejmuje szersze środowisko niż zintegrowany silnik TinyCAD. Pełne informacje o składni elementów, modelach, analizach i zgodności zawierają oficjalna [dokumentacja ngspice](https://ngspice.sourceforge.io/docs.html) oraz [podręcznik użytkownika](https://ngspice.sourceforge.io/docs/ngspice-manual.pdf). Kontynuuj, czytając [opis implementacji SPICE w TinyCAD](../SPICE-Tutorial-11/), aby zapoznać się z omówieniem silników, symboli i list połączeń.

W przypadku zintegrowanej symulacji [przygotuj rysunek](../Prepare-simulation/). Aby wysłać symulację innemu użytkownikowi TinyCAD, [zapisz plik .dzn](../Simulation/#save-and-share-results).
