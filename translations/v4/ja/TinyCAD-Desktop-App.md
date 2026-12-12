---
layout: default
---
# TinyCAD Desktopをインストールする
{: #install-tinycad-desktop}

このページでは、TinyCADのインストール方法を説明します。

## Windowsへのインストール
{: #install-on-windows}

Windowsでは、TinyCAD v4のインストールには
[Microsoft Store](https://apps.microsoft.com/detail/9NZQ1M56NM3V)を利用する方法を推奨します。

Windowsをお使いの場合、別のソースからインストールする特別な理由がない限り、Microsoft Store版を使用してください。

[GitHub releases](https://github.com/matt123p/TinyCADv4/releases)にも、
Windows用インストーラーが含まれています。

## macOSへのインストール
{: #install-on-macos}

macOSの場合は、
[GitHub releases](https://github.com/matt123p/TinyCADv4/releases)からTinyCAD v4をダウンロードしてください。
macOSのディスクイメージ（`.dmg`）は、Apple Silicon（ARM64）向けにビルドされています。

## Linuxへのインストール
{: #install-on-linux}

TinyCADは、Ubuntu、Kubuntu、KDE Neon、Pop!_OS、elementary OS、
Debian、Fedora、openSUSE、Manjaro、Arch Linux、CentOS、Red Hat Enterprise
Linuxなど、Snapに対応した主要なLinuxディストリビューション向けに
[Snap Store](https://snapcraft.io/tinycad)から入手できます。

Ubuntuおよび多くのUbuntuベースのディストリビューションでは、Snapのサポートがすでに用意されています。
その場合、次のコマンドでTinyCADを直接インストールできます。

```bash
sudo snap install tinycad
```
If this doesn't work then the TinyCAD page on the [Snap Store](https://snapcraft.io/tinycad)には、
対応する各Linuxディストリビューション向けのセットアップ手順へのリンクがあります。

[GitHub releases](https://github.com/matt123p/TinyCADv4/releases)にも、x64およびARM64向けのLinux `.deb`パッケージが含まれています。Snapパッケージは
x64向けにビルドされています。現在のElectronランタイムがそのアーキテクチャをサポートしていないため、Linux ARMv7（32ビットARM）用パッケージの提供は終了しました。

## ChromeOSおよびChromebookでの使用
{: #use-on-chromeos-and-chromebooks}

ChromeOSでは、デスクトップアプリケーションをインストールする代わりに、
[TinyCAD Web](../TinyCAD-Web-overview-and-quick-start/)を使用してください。

## 作図を始める
{: #start-drawing}

TinyCADを起動し、**新規作図**を選択します。[最初の回路を描く](../Your-first-drawing/)か、[付属のサンプルを開く](../Bundled-Examples/)ことができます。

[TinyCAD Web](../TinyCAD-Web-overview-and-quick-start/)および[機能の違い](../Feature-Differences/)も参照してください。
