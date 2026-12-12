---
layout: default
---
# Contribuir al manual de TinyCAD
{: #contributing-to-the-tinycad-manual}

Este manual se publica con GitHub Pages. Si encuentras un error, un paso que falta, una
captura de pantalla poco clara o información desactualizada, puedes proponer una corrección mediante una solicitud de incorporación de cambios (Pull Request, PR).

Esta guía abarca dos flujos de trabajo:

- **Ediciones rápidas en el navegador** (ideal para corregir textos breves)
- **Edición y vista previa locales** (ideal para cambios más importantes)

## Antes de empezar
{: #before-you-start}

Necesitarás:

- Una cuenta de GitHub
- Para la edición local: Git, Node.js, Ruby y Bundler

Detalles del repositorio:

- **Repositorio de origen:** `https://github.com/matt123p/TinyCAD-docs`
- **Sitio publicado:** salida de GitHub Pages de este repositorio
- **Carpeta de origen de la documentación:** `docs/`
- **Páginas de la v4:** `docs/v4/`

## Opción A: Edición rápida en GitHub (sin configuración local)
{: #option-a-quick-edit-in-github-no-local-setup}

Usa este método para corregir errores tipográficos, aclaraciones breves o actualizar enlaces.

### 1) Abre el código fuente de la página en GitHub
{: #open-the-page-source-on-github}

1. Ve al repositorio de documentación de TinyCAD:
   `https://github.com/matt123p/TinyCAD-docs`
2. Busca la página que quieras editar en `docs/v4/`.
3. Abre el archivo Markdown (por ejemplo, `Rulers.md`).

### 2) Empieza a editar
{: #start-editing}

1. Haz clic en el icono del lápiz (**Editar este archivo** [Edit this file]).
2. Si se te solicita, GitHub te ayudará a crear automáticamente una bifurcación.
3. Haz los cambios en Markdown.

### 3) Confirma el cambio
{: #commit-your-change}

1. Desplázate hasta **Confirmar cambios** (Commit changes).
2. Usa un mensaje de confirmación claro; por ejemplo:
  `docs(v4): clarify ruler units in Rulers`
3. Elige **Crear una nueva rama para esta confirmación** (Create a new branch for this commit).
4. Haz clic en **Proponer cambios** (Propose changes).

### 4) Abre una solicitud de incorporación de cambios
{: #open-a-pull-request}

1. Haz clic en **Comparar y crear solicitud de incorporación de cambios** (Compare & pull request).
2. Establece el repositorio base en `matt123p/TinyCAD-docs` y la rama base en `main`.
3. Completa el título y la descripción de la PR (usa la plantilla que aparece más abajo).
4. Envía la PR.

## Opción B: Edición y vista previa locales (recomendado para cambios importantes)
{: #option-b-local-edit--preview-recommended-for-bigger-changes}

Usa este método cuando necesites editar varios archivos, comprobar enlaces o previsualizar el formato.

### 1) Bifurca y clona
{: #fork-and-clone}

1. Bifurca `matt123p/TinyCAD-docs` en GitHub.
2. Clona tu bifurcación:

```bash
git clone https://github.com/<your-username>/TinyCAD-docs.git
cd TinyCAD-docs
```

3. Añade el remoto de origen:

```bash
git remote add upstream https://github.com/matt123p/TinyCAD-docs.git
```

### 2) Instala las dependencias
{: #install-dependencies}

Este repositorio incluye scripts de npm que ejecutan Bundler + Jekyll por ti:

```bash
npm install
npm run bundle:install
```

### 3) Crea una rama para tu cambio
{: #create-a-branch-for-your-change}

```bash
git checkout -b docs/v4-fix-rulers
```

Ideas para nombrar la rama:

- `docs/fix-typo-...`
- `docs/v4-update-...`
- `docs/add-...`

### 4) Haz tus cambios
{: #make-your-edits}

La mayoría de las páginas visibles para los usuarios se encuentran en:

- `docs/v4/*.md` (páginas del manual de la v4)
- `docs/v3/*.md` (páginas del manual de la v3)
- `docs/_data/navigation.yml` (navegación lateral)

Si añades una página nueva, actualiza también la navegación para que los usuarios puedan encontrarla.

### 5) Previsualiza el sitio localmente
{: #preview-site-locally}

```bash
npm run serve
```

A continuación, abre la URL local que aparece en el terminal (normalmente `http://127.0.0.1:4000`).

Comprueba lo siguiente:

- La estructura de los encabezados es clara
- Los enlaces internos funcionan
- La navegación incluye la página nueva o renombrada
- Las imágenes se cargan correctamente

### 6) Confirma y sube los cambios
{: #commit-and-push}

```bash
git add .
git commit -m "docs(v4): improve Rulers instructions"
git push -u origin docs/v4-fix-rulers
```

### 7) Crea la PR
{: #create-the-pr}

1. Abre tu bifurcación en GitHub.
2. Haz clic en **Comparar y crear solicitud de incorporación de cambios** (Compare & pull request) para tu rama.
3. Selecciona como destino `matt123p/TinyCAD-docs:main`.
4. Completa el título y la descripción de la PR y envíala.

## Lista de comprobación de calidad de redacción
{: #writing-quality-checklist}

Antes de abrir una PR, comprueba rápidamente lo siguiente:

- El alcance está bien delimitado (un tema o problema por PR)
- Las instrucciones son precisas y reflejan el comportamiento actual de TinyCAD
- El lenguaje es claro y conciso
- Los enlaces funcionan
- La página está enlazada desde la navegación cuando es necesario
- Se mantienen el estilo y la terminología existentes

## Conjuntos reutilizables de pestañas para navegador y escritorio
{: #reusable-browserdesktop-tabsets}

Cuando una página necesite instrucciones distintas para TinyCAD en el navegador y en la
aplicación de escritorio, usa el componente compartido de conjunto de pestañas en lugar de crear
marcado específico para esa página.

```md
<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser

Browser-specific content.

### Desktop App

Desktop-specific content.

</div>
```

Notas:

- Usa `product-mode` para las instrucciones de Browser y Desktop App. Coloca Browser primero
y Desktop App al final. Para instrucciones separadas sobre el almacenamiento en el navegador, usa Browser
Local Files, Browser cloud storage y Desktop App, en ese orden.
- El diseño añade un aviso de versión y recuerda la opción elegida por el lector en todas las
páginas. Una sola pestaña Browser también cubre a los lectores que hayan elegido el almacenamiento en la nube.
- `data-default-tab` se aplica cuando el lector no tiene una opción guardada.
- Mantén todos los encabezados de las pestañas en el mismo nivel (`###` en el ejemplo anterior).

## Plantilla sugerida para la PR
{: #suggested-pr-template}

Copia y pega esto en la descripción de tu PR:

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

## Mantén tu bifurcación actualizada
{: #keeping-your-fork-up-to-date}

Si tu PR permanece abierta durante un tiempo, sincroniza tu rama con la última versión de `main`:

```bash
git fetch upstream
git checkout main
git merge upstream/main
git push origin main

git checkout docs/v4-fix-rulers
git merge main
git push
```

## Problemas habituales y soluciones
{: #common-issues-and-fixes}

- **La PR muestra cambios en archivos no relacionados**
  - Crea una rama nueva desde `main` actualizado y aplica mediante cherry-pick solo tus confirmaciones.
- **Falta un elemento de navegación**
  - Actualiza `docs/_data/navigation.yml` y comprueba que la URL coincida con la ruta del enlace permanente de la página.
- **La página se muestra de forma extraña**
  - Comprueba los niveles de los encabezados, la sangría de las listas y los marcadores de los bloques de código delimitados.
- **El enlace funciona localmente, pero no en Pages**
  - Prefiere los enlaces relativos usados en otras partes de este repositorio y mantén coherentes los nombres de las páginas.

## Después del envío
{: #after-submission}

Es posible que los responsables del mantenimiento soliciten cambios. Añade las confirmaciones de seguimiento a la misma rama/PR;
la PR se actualizará automáticamente. Una vez aprobados y combinados los cambios, aparecerán
en el manual publicado cuando GitHub Pages lo reconstruya.

Gracias por mejorar la documentación de TinyCAD.
