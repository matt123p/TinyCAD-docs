---
layout: default
---
# 安装 TinyCAD 桌面版
{: #install-tinycad-desktop}

本页介绍 TinyCAD 的安装方法。

## 在 Windows 上安装
{: #install-on-windows}

在 Windows 上，安装 TinyCAD v4 的首选方式是从
[Microsoft Store](https://apps.microsoft.com/detail/9NZQ1M56NM3V) 安装。

如果你使用 Windows，除非有特定原因需要从其他来源安装，否则请使用 Microsoft Store 版本。

[GitHub releases](https://github.com/matt123p/TinyCADv4/releases) 也
提供 Windows 安装程序。

## 在 macOS 上安装
{: #install-on-macos}

在 macOS 上，从
[GitHub releases](https://github.com/matt123p/TinyCADv4/releases) 下载 TinyCAD v4。
macOS 磁盘映像 (`.dmg`) 为 Apple Silicon (ARM64) 构建。

## 在 Linux 上安装
{: #install-on-linux}

TinyCAD 可通过 [Snap Store](https://snapcraft.io/tinycad) 获取，适用于包括 Ubuntu、Kubuntu、KDE Neon、Pop!_OS、elementary OS、Debian、Fedora、openSUSE、Manjaro、Arch Linux、CentOS 和 Red Hat Enterprise
Linux 在内的主流 Snap 支持型 Linux 发行版。

在 Ubuntu 和许多基于 Ubuntu 的发行版上，系统已自带 Snap 支持。
在这种情况下，你可以直接通过以下命令安装 TinyCAD：

```bash
sudo snap install tinycad
```
如果此方法不起作用，[Snap Store](https://snapcraft.io/tinycad) 上的 TinyCAD 页面提供了
适用于每个受支持 Linux 发行版的特定设置说明链接。

[GitHub releases](https://github.com/matt123p/TinyCADv4/releases) 也
提供适用于 x64 和 ARM64 的 Linux `.deb` 软件包。Snap 软件包为 x64 架构构建。由于当前的 Electron 运行时不支持该架构，因此不再提供 Linux ARMv7（32 位 ARM）软件包。

## 在 ChromeOS 和 Chromebook 上使用
{: #use-on-chromeos-and-chromebooks}

在 ChromeOS 上，请使用 [TinyCAD Web](../TinyCAD-Web-overview-and-quick-start/)，
而不要安装桌面应用程序。

## 开始绘图
{: #start-drawing}

启动 TinyCAD 并选择 **新建图纸**。你可以[绘制第一个电路](../Your-first-drawing/)，也可以[打开提供的示例](../Bundled-Examples/)。

另请参阅 [TinyCAD Web](../TinyCAD-Web-overview-and-quick-start/) 和[功能差异](../Feature-Differences/)。
