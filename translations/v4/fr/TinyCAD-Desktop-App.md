---
layout: default
---
# Installer TinyCAD Desktop
{: #install-tinycad-desktop}

Cette page explique comment installer TinyCAD.

## Installer sous Windows
{: #install-on-windows}

Sous Windows, la méthode recommandée pour installer TinyCAD v4 consiste à passer par le
[Microsoft Store](https://apps.microsoft.com/detail/9NZQ1M56NM3V).

Si vous utilisez Windows, optez pour la version du Microsoft Store, sauf si vous avez une
raison particulière de procéder à une installation depuis une autre source.

Les [versions sur GitHub](https://github.com/matt123p/TinyCADv4/releases) comprennent également
un programme d’installation pour Windows.

## Installer sous macOS
{: #install-on-macos}

Sous macOS, téléchargez TinyCAD v4 depuis les
[versions sur GitHub](https://github.com/matt123p/TinyCADv4/releases).
L’image disque macOS (`.dmg`) est conçue pour Apple Silicon (ARM64).

## Installer sous Linux
{: #install-on-linux}

TinyCAD est disponible dans le [Snap Store](https://snapcraft.io/tinycad) pour les
principales distributions Linux compatibles avec snap, notamment Ubuntu, Kubuntu, KDE Neon, Pop!_OS, elementary OS,
Debian, Fedora, openSUSE, Manjaro, Arch Linux, CentOS et Red Hat Enterprise
Linux.

Sous Ubuntu et de nombreuses distributions dérivées d’Ubuntu, la prise en charge de snap est déjà présente.
Dans ce cas, vous pouvez installer TinyCAD directement avec :

```bash
sudo snap install tinycad
```
Si cela ne fonctionne pas, la page TinyCAD du [Snap Store](https://snapcraft.io/tinycad) contient des
liens vers les instructions de configuration propres à chaque distribution Linux prise en charge.

Les [versions sur GitHub](https://github.com/matt123p/TinyCADv4/releases) comprennent également
des paquets Linux `.deb` pour x64 et ARM64. Le paquet Snap est conçu pour
x64. Les paquets Linux ARMv7 (ARM 32 bits) ne sont plus proposés, car l’environnement d’exécution
Electron actuel ne prend pas en charge cette architecture.

## Utiliser TinyCAD sur ChromeOS et les Chromebooks
{: #use-on-chromeos-and-chromebooks}

Sous ChromeOS, utilisez [TinyCAD Web](../TinyCAD-Web-overview-and-quick-start/)
au lieu d’installer l’application de bureau.

## Commencer à dessiner
{: #start-drawing}

Lancez TinyCAD et choisissez **Nouveau dessin (New drawing)**. [Dessinez votre premier circuit](../Your-first-drawing/) ou [ouvrez un exemple fourni](../Bundled-Examples/).

Voir aussi [TinyCAD Web](../TinyCAD-Web-overview-and-quick-start/) et les [différences entre les fonctionnalités](../Feature-Differences/).
