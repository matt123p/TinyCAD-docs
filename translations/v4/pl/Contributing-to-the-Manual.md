---
layout: default
---
# Współtworzenie podręcznika TinyCAD
{: #contributing-to-the-tinycad-manual}

Ten podręcznik jest publikowany za pomocą GitHub Pages. Jeśli znajdziesz błąd, brakujący krok, niejasny
zrzut ekranu lub nieaktualne informacje, możesz zaproponować poprawkę, wysyłając Pull Request (PR).

Ten przewodnik opisuje dwa sposoby pracy:

- **Szybkie poprawki w przeglądarce** (najlepsze w przypadku drobnych poprawek tekstu)
- **Edycja lokalna i podgląd** (najlepsze w przypadku większych zmian)

## Zanim zaczniesz
{: #before-you-start}

Potrzebne będą:

- Konto GitHub
- Do edycji lokalnej: Git, Node.js, Ruby i Bundler

Szczegóły repozytorium:

- **Repozytorium źródłowe:** `https://github.com/matt123p/TinyCAD-docs`
- **Opublikowana witryna:** wynik działania GitHub Pages dla tego repozytorium
- **Folder źródłowy dokumentacji:** `docs/`
- **Strony v4:** `docs/v4/`

## Opcja A: Szybka edycja w GitHub (bez konfiguracji lokalnej)
{: #option-a-quick-edit-in-github-no-local-setup}

Użyj tej metody do poprawiania literówek, krótkich wyjaśnień lub aktualizowania odnośników.

### 1) Otwórz źródło strony w GitHub
{: #open-the-page-source-on-github}

1. Przejdź do repozytorium dokumentacji TinyCAD:
   `https://github.com/matt123p/TinyCAD-docs`
2. Przejdź do strony, którą chcesz edytować, w `docs/v4/`.
3. Otwórz plik Markdown (na przykład `Rulers.md`).

### 2) Rozpocznij edycję
{: #start-editing}

1. Kliknij ikonę ołówka (**Edytuj ten plik (Edit this file)**).
2. Jeśli pojawi się odpowiedni monit, GitHub pomoże automatycznie utworzyć fork.
3. Wprowadź zmiany w Markdown.

### 3) Zatwierdź zmianę
{: #commit-your-change}

1. Przewiń do sekcji **Zatwierdź zmiany (Commit changes)**.
2. Użyj jasnego komunikatu zatwierdzenia, na przykład:
  `docs(v4): clarify ruler units in Rulers`
3. Wybierz **Utwórz nową gałąź dla tego zatwierdzenia (Create a new branch for this commit)**.
4. Kliknij **Zaproponuj zmiany (Propose changes)**.

### 4) Otwórz Pull Request
{: #open-a-pull-request}

1. Kliknij **Porównaj i utwórz pull request (Compare & pull request)**.
2. Ustaw repozytorium bazowe na `matt123p/TinyCAD-docs`, a gałąź bazową na `main`.
3. Wypełnij tytuł i opis PR (szablon poniżej).
4. Prześlij PR.

## Opcja B: Edycja lokalna i podgląd (zalecane przy większych zmianach)
{: #option-b-local-edit--preview-recommended-for-bigger-changes}

Użyj tej metody, gdy trzeba edytować wiele plików, sprawdzić odnośniki lub wyświetlić podgląd formatowania.

### 1) Utwórz fork i sklonuj repozytorium
{: #fork-and-clone}

1. Utwórz fork repozytorium `matt123p/TinyCAD-docs` w GitHub.
2. Sklonuj swój fork:

```bash
git clone https://github.com/<your-username>/TinyCAD-docs.git
cd TinyCAD-docs
```

3. Dodaj zdalne repozytorium nadrzędne:

```bash
git remote add upstream https://github.com/matt123p/TinyCAD-docs.git
```

### 2) Zainstaluj zależności
{: #install-dependencies}

To repozytorium udostępnia skrypty npm, które uruchamiają Bundler i Jekyll:

```bash
npm install
npm run bundle:install
```

### 3) Utwórz gałąź dla swojej zmiany
{: #create-a-branch-for-your-change}

```bash
git checkout -b docs/v4-fix-rulers
```

Przykładowe nazwy gałęzi:

- `docs/fix-typo-...`
- `docs/v4-update-...`
- `docs/add-...`

### 4) Wprowadź zmiany
{: #make-your-edits}

Większość stron przeznaczonych dla użytkowników znajduje się w:

- `docs/v4/*.md` (strony podręcznika v4)
- `docs/v3/*.md` (strony podręcznika v3)
- `docs/_data/navigation.yml` (nawigacja po lewej stronie)

Jeśli dodajesz nową stronę, zaktualizuj również nawigację, aby użytkownicy mogli ją znaleźć.

### 5) Wyświetl lokalny podgląd witryny
{: #preview-site-locally}

```bash
npm run serve
```

Następnie otwórz lokalny adres URL wyświetlony w terminalu (zazwyczaj `http://127.0.0.1:4000`).

Sprawdź, czy:

- Struktura nagłówków jest czytelna
- Odnośniki wewnętrzne działają
- Nawigacja zawiera nową/zmienioną stronę
- Obrazy ładują się prawidłowo

### 6) Zatwierdź i wypchnij zmiany
{: #commit-and-push}

```bash
git add .
git commit -m "docs(v4): improve Rulers instructions"
git push -u origin docs/v4-fix-rulers
```

### 7) Utwórz PR
{: #create-the-pr}

1. Otwórz swój fork w GitHub.
2. Kliknij **Porównaj i utwórz pull request (Compare & pull request)** dla swojej gałęzi.
3. Wybierz `matt123p/TinyCAD-docs:main` jako gałąź docelową.
4. Uzupełnij tytuł i opis PR, a następnie go prześlij.

## Lista kontrolna jakości tekstu
{: #writing-quality-checklist}

Przed otwarciem PR szybko sprawdź, czy:

- Zakres jest ograniczony (jeden temat/problem na PR)
- Instrukcje są zgodne z bieżącym działaniem TinyCAD
- Język jest jasny i zwięzły
- Adresy docelowe odnośników działają
- W razie potrzeby strona jest połączona z nawigacją
- Zachowano istniejący styl i terminologię

## Wielokrotnego użytku zestawy kart przeglądarka/aplikacja na komputer
{: #reusable-browserdesktop-tabsets}

Jeśli strona wymaga odrębnych instrukcji dotyczących TinyCAD w przeglądarce i
aplikacji na komputer, użyj wspólnego komponentu zestawu kart zamiast tworzyć
znaczniki specyficzne dla danej strony.

```md
<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser

Browser-specific content.

### Desktop App

Desktop-specific content.

</div>
```

Uwagi:

- Użyj `product-mode` dla instrukcji dotyczących przeglądarki i aplikacji na komputer. Umieść kartę przeglądarki jako pierwszą,
  a aplikacji na komputer jako ostatnią. W przypadku osobnych instrukcji przechowywania danych w przeglądarce użyj kolejno: przeglądarki — plików lokalnych, przeglądarki — przechowywania w chmurze i aplikacji na komputer.
- Układ dodaje informację o wersji i zapamiętuje wybór czytelnika na kolejnych
  stronach. Pojedyncza karta przeglądarki obejmuje również czytelników, którzy wybrali przechowywanie danych w chmurze.
- `data-default-tab` ma zastosowanie, gdy czytelnik nie dokonał zapisanego wyboru.
- Zachowaj ten sam poziom nagłówków dla wszystkich kart (`###` w powyższym przykładzie).

## Proponowany szablon PR
{: #suggested-pr-template}

Skopiuj i wklej poniższy tekst do opisu PR:

```md
## Summary
-

## What changed
-

## Why
-

## Validation
- [ ] Previewed locally with `npm run serve`
- [ ] Checked navigation and links
- [ ] Confirmed formatting on rendered page

## Screenshots (if relevant)
-
```

## Aktualizowanie forka
{: #keeping-your-fork-up-to-date}

Jeśli PR pozostaje otwarty przez dłuższy czas, zsynchronizuj swoją gałąź z najnowszą wersją `main`:

```bash
git fetch upstream
git checkout main
git merge upstream/main
git push origin main

git checkout docs/v4-fix-rulers
git merge main
git push
```

## Typowe problemy i rozwiązania
{: #common-issues-and-fixes}

- **PR zawiera niepowiązane zmiany w plikach**
  - Utwórz nową gałąź na podstawie zaktualizowanego `main` i wybiórczo zastosuj wyłącznie swoje zatwierdzenia za pomocą cherry-pick.
- **Brak elementu nawigacji**
  - Zaktualizuj `docs/_data/navigation.yml` i sprawdź, czy adres URL jest zgodny ze ścieżką permalink strony.
- **Strona wyświetla się nieprawidłowo**
  - Sprawdź poziomy nagłówków, wcięcia list i znaczniki bloków kodu.
- **Odnośnik działa lokalnie, ale nie w Pages**
  - Preferuj odnośniki względne używane w innych miejscach repozytorium i zachowaj spójne nazwy stron.

## Po przesłaniu
{: #after-submission}

Opiekunowie repozytorium mogą poprosić o wprowadzenie zmian. Dodawaj kolejne zatwierdzenia do tej samej gałęzi/PR;
PR zostanie zaktualizowany automatycznie. Po zatwierdzeniu i scaleniu zmiany pojawią się
w opublikowanym podręczniku po ponownym zbudowaniu witryny GitHub Pages.

Dziękujemy za ulepszanie dokumentacji TinyCAD.
