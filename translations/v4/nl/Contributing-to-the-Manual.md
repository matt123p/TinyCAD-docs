---
layout: default
---
# Bijdragen aan de TinyCAD-handleiding
{: #contributing-to-the-tinycad-manual}

Deze handleiding wordt gepubliceerd met GitHub Pages. Als je een fout, ontbrekende stap, onduidelijke
schermafbeelding of verouderde informatie tegenkomt, kun je een correctie voorstellen met een Pull Request (PR).

Deze gids beschrijft twee werkwijzen:

- **Snel bewerken in je browser** (het meest geschikt voor kleine tekstcorrecties)
- **Lokaal bewerken en bekijken** (het meest geschikt voor grotere wijzigingen)

## Voordat je begint
{: #before-you-start}

Je hebt het volgende nodig:

- Een GitHub-account
- Voor lokaal bewerken: Git, Node.js, Ruby en Bundler

Repositorygegevens:

- **Bronrepository:** `https://github.com/matt123p/TinyCAD-docs`
- **Gepubliceerde site:** GitHub Pages-uitvoer van deze repository
- **Bronmap van de documentatie:** `docs/`
- **v4-pagina's:** `docs/v4/`

## Optie A: Snel bewerken in GitHub (zonder lokale configuratie)
{: #option-a-quick-edit-in-github-no-local-setup}

Gebruik deze methode voor typefouten, korte verduidelijkingen of bijgewerkte links.

### 1) Open de paginabron in GitHub
{: #open-the-page-source-on-github}

1. Ga naar de TinyCAD-documentatierepository:
   `https://github.com/matt123p/TinyCAD-docs`
2. Navigeer naar de pagina die je wilt bewerken in `docs/v4/`.
3. Open het Markdown-bestand (bijvoorbeeld `Rulers.md`).

### 2) Begin met bewerken
{: #start-editing}

1. Klik op het potloodpictogram (**Dit bestand bewerken** (Edit this file)).
2. Als daarom wordt gevraagd, helpt GitHub je automatisch een fork te maken.
3. Breng je wijzigingen aan in Markdown.

### 3) Leg je wijziging vast
{: #commit-your-change}

1. Scrol naar **Wijzigingen vastleggen** (Commit changes).
2. Gebruik een duidelijke commitmelding, bijvoorbeeld:
  `docs(v4): clarify ruler units in Rulers`
3. Kies **Een nieuwe branch voor deze commit maken** (Create a new branch for this commit).
4. Klik op **Wijzigingen voorstellen** (Propose changes).

### 4) Open een Pull Request
{: #open-a-pull-request}

1. Klik op **Vergelijken en pull request indienen** (Compare & pull request).
2. Stel de basisrepository in op `matt123p/TinyCAD-docs` en de basisbranch op `main`.
3. Vul de titel en beschrijving van de PR in (sjabloon hieronder).
4. Dien de PR in.

## Optie B: Lokaal bewerken en bekijken (aanbevolen voor grotere wijzigingen)
{: #option-b-local-edit--preview-recommended-for-bigger-changes}

Gebruik deze methode wanneer je meerdere bestanden wilt bewerken, links wilt controleren of de opmaak vooraf wilt bekijken.

### 1) Forken en klonen
{: #fork-and-clone}

1. Fork `matt123p/TinyCAD-docs` op GitHub.
2. Kloon je fork:

```bash
git clone https://github.com/<your-username>/TinyCAD-docs.git
cd TinyCAD-docs
```

3. Voeg de upstream-remote toe:

```bash
git remote add upstream https://github.com/matt123p/TinyCAD-docs.git
```

### 2) Afhankelijkheden installeren
{: #install-dependencies}

Deze repository bevat npm-scripts die Bundler en Jekyll voor je uitvoeren:

```bash
npm install
npm run bundle:install
```

### 3) Maak een branch voor je wijziging
{: #create-a-branch-for-your-change}

```bash
git checkout -b docs/v4-fix-rulers
```

Ideeën voor branchnamen:

- `docs/fix-typo-...`
- `docs/v4-update-...`
- `docs/add-...`

### 4) Breng je wijzigingen aan
{: #make-your-edits}

De meeste pagina's voor gebruikers staan onder:

- `docs/v4/*.md` (v4-handleidingpagina's)
- `docs/v3/*.md` (v3-handleidingpagina's)
- `docs/_data/navigation.yml` (linkernavigatie)

Werk ook de navigatie bij als je een nieuwe pagina toevoegt, zodat gebruikers deze kunnen vinden.

### 5) Bekijk de site lokaal
{: #preview-site-locally}

```bash
npm run serve
```

Open vervolgens de lokale URL die in de terminal wordt weergegeven (meestal `http://127.0.0.1:4000`).

Controleer het volgende:

- De koppenstructuur is goed leesbaar
- Interne links werken
- De navigatie bevat de nieuwe of hernoemde pagina
- Afbeeldingen worden correct geladen

### 6) Leg je wijzigingen vast en push ze
{: #commit-and-push}

```bash
git add .
git commit -m "docs(v4): improve Rulers instructions"
git push -u origin docs/v4-fix-rulers
```

### 7) Maak de PR aan
{: #create-the-pr}

1. Open je fork op GitHub.
2. Klik voor je branch op **Vergelijken en pull request indienen** (Compare & pull request).
3. Stel `matt123p/TinyCAD-docs:main` in als doel.
4. Vul de titel en beschrijving van de PR in en dien deze in.

## Checklist voor schrijfkwaliteit
{: #writing-quality-checklist}

Controleer het volgende voordat je een PR opent:

- De reikwijdte is gericht (één onderwerp of probleem per PR)
- De instructies kloppen voor het huidige gedrag van TinyCAD
- De taal is duidelijk en beknopt
- De links werken
- De pagina is indien nodig bereikbaar via de navigatie
- De bestaande stijl en terminologie zijn behouden

## Herbruikbare tabsets voor browser en desktop
{: #reusable-browserdesktop-tabsets}

Gebruik de gedeelde tabsetcomponent wanneer een pagina verschillende instructies nodig heeft voor TinyCAD in de browser en de desktopapp, in plaats van eigen paginaspecifieke opmaak te maken.

```md
<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser

Browser-specific content.

### Desktop App

Desktop-specific content.

</div>
```

Opmerkingen:

- Gebruik `product-mode` voor instructies voor Browser en Desktop App. Zet Browser vooraan
en Desktop App als laatste. Gebruik Browser Local Files, Browser cloud storage en Desktop App, in die volgorde, voor afzonderlijke instructies voor browseropslag.
- De opmaak voegt een versieaanduiding toe en onthoudt de keuze van de lezer op verschillende pagina's.
  Eén Browser-tab is ook geschikt voor lezers die cloudopslag hebben gekozen.
- `data-default-tab` is van toepassing wanneer de lezer geen opgeslagen keuze heeft.
- Houd de koppen van elke tab op hetzelfde niveau (`###` in het voorbeeld hierboven).

## Voorgesteld PR-sjabloon
{: #suggested-pr-template}

Kopieer en plak dit in de beschrijving van je PR:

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

## Je fork up-to-date houden
{: #keeping-your-fork-up-to-date}

Als je PR een tijdje openstaat, synchroniseer je branch dan met de nieuwste `main`:

```bash
git fetch upstream
git checkout main
git merge upstream/main
git push origin main

git checkout docs/v4-fix-rulers
git merge main
git push
```

## Veelvoorkomende problemen en oplossingen
{: #common-issues-and-fixes}

- **PR toont niet-gerelateerde bestandswijzigingen**
  - Maak een nieuwe branch vanaf de bijgewerkte `main` en cherry-pick alleen je commit(s).
- **Navigatie-item ontbreekt**
  - Werk `docs/_data/navigation.yml` bij en controleer of de URL overeenkomt met het pad van de permalink van de pagina.
- **Pagina wordt vreemd weergegeven**
  - Controleer de kopniveaus, de inspringing van lijsten en de markeringen voor afgebakende codeblokken.
- **Link werkt lokaal, maar niet op Pages**
  - Gebruik bij voorkeur relatieve links die elders in deze repository worden gebruikt en houd de paginanamen consistent.

## Na het indienen
{: #after-submission}

Onderhouders kunnen om aanpassingen vragen. Voeg vervolgcommits toe aan dezelfde branch/PR;
de PR wordt automatisch bijgewerkt. Na goedkeuring en samenvoeging verschijnen je wijzigingen
in de gepubliceerde handleiding nadat GitHub Pages opnieuw is opgebouwd.

Bedankt voor je bijdrage aan de verbetering van de TinyCAD-documentatie.
