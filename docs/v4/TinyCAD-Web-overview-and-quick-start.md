---
layout: default
---

# TinyCAD Web quick start

TinyCAD for the Web runs in your browser without installation. It opens `.dsn` and compressed `.dzn` drawings and `.tclib` libraries that are compatible with TinyCAD Desktop.

## Before you start

Use a current browser. Chrome or Edge provide direct local-file access where the browser supports it; other browsers can use the local-file upload/download flow. Allow the provider’s sign-in popup when connecting cloud storage. Read the [Terms and Conditions](https://www.tinycad.net/TCs) and [Privacy Policy](https://www.tinycad.net/Privacy).

## Open TinyCAD

Go to <https://online.tinycad.net/fs>. You can work with a local drawing or connect Google Drive, Microsoft OneDrive or Dropbox in the same browser editor. The older `/ga` address is not required to choose Google Drive.

The welcome page offers **New drawing** and **Open file…**. Project controls become available after a cloud provider connects. For support, use [TinyCAD Discord](https://discord.gg/bdXnjhrSYQ).

## Save a local drawing

Choose **New drawing** or **Open file… → Local file**. Save through the browser’s file picker when available; otherwise, download the saved copy. A cloud connection is not required for individual local files. The local-file browser edition does not create a filesystem-backed project.

## Save in cloud storage

1. Open **Cloud connections** in the title bar and choose a provider.
2. Read the connection dialog’s access explanation and choose **Sign in**.
3. Complete sign-in and consent with the provider, then return to TinyCAD.
4. Use **File → Open** to select a local file or a connected provider. Save cloud files back to that provider.
5. Click the connected account name to disconnect, switch providers or enable Google Drive’s **Open with TinyCAD** integration.

TinyCAD keeps one cloud provider connected at a time. OneDrive and Dropbox are limited to TinyCAD’s special app folder and subfolders. Google Drive exposes files TinyCAD creates or uploads, plus files you explicitly open with TinyCAD. For the full permission explanation and OneDrive consent-recovery steps, see [Cloud storage](../Cloud-storage/).

## Start a project

After connecting, choose **File → Open project…**. Select the provider inside the project dialog, then open an existing folder or choose **New project → Create and open**. Project controls are disabled while the browser is disconnected. See [Projects](../Projects/) for folder operations, shared libraries and linked schematics.

While a project is open, **Open** and **Open Recent** keep inside drawings with that project. Outside files open in a separate TinyCAD window or tab, preserving the current project.

## Privacy

Local drawing editing does not upload the drawing through the cloud-storage integration. Cloud operations relay file contents and metadata through TinyCAD’s backend temporarily; TinyCAD does not retain server-side cloud-file copies or manually review their contents. Provider passwords never reach TinyCAD. Authorization tokens and basic profile details are held in an encrypted browser cookie, not in TinyCAD’s account database. Read [Cloud storage privacy](../Cloud-storage/#privacy-and-connection-cookies) and the [full privacy policy](https://www.tinycad.net/Privacy#cloud-storage).

Optional online searches, analytics, public uploads and AI features have separate data flows. Choosing a local file does not disable those features automatically.

## Next step

Continue with [Your first drawing](../Your-first-drawing/) or return to [Getting started](../Getting-started/).
