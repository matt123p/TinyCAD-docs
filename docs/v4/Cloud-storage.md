---
layout: default
---

# Connect cloud storage

The browser editor can save drawings and projects to **Google Drive**, **Microsoft OneDrive** or **Dropbox**. You can also open and save individual local files without connecting a cloud account. Desktop and Workspace editions use their filesystem storage; they do not offer these cloud connections.

## Connect a provider

To open a cloud file, choose **File → Open** and select a provider. If that provider is disconnected, TinyCAD prompts you to sign in and opens the file picker after you connect. You can also connect from the toolbar at any time.

1. Open [TinyCAD in your browser](https://online.tinycad.net/fs).
2. Open **Cloud connections** in the upper-right corner. When connected, the same button shows the provider and your account name. Click the name to see the actions directly; there is no additional submenu.
3. Choose **Connect to Google Drive**, **Connect to Microsoft OneDrive** or **Connect to Dropbox**.

   ![Cloud connections menu with options to connect to Google Drive, Microsoft OneDrive, or Dropbox](/v4/Images/cloud-storage/cloud-connections.png){: width="346" }

4. Read the access explanation and the linked [TinyCAD privacy policy](https://www.tinycad.net/Privacy#cloud-storage), then choose **Sign in**.

   ![TinyCAD’s Connect to Dropbox dialog explains app-folder access and shows the Sign in button](/v4/Images/cloud-storage/dropbox-sign-in.png){: width="632" }

5. Complete the provider’s sign-in and consent in the other window. Allow sign-in popups if your browser blocks them. Return to TinyCAD when the connection completes.

Only one cloud provider is connected to TinyCAD at a time. Connecting another provider signs out the other TinyCAD cloud connections. This does not sign you out of the provider’s own website or delete your files.

## Which files can TinyCAD access?

| Provider | Accessible files |
| --- | --- |
| **Microsoft OneDrive** | TinyCAD’s dedicated app folder, normally under `Apps/<application name>`, and its subfolders. TinyCAD cannot access files outside that folder. |
| **Dropbox** | The dedicated TinyCAD app folder and its subfolders. The integration uses Dropbox’s **App folder** access type, rather than **Full Dropbox**. Files outside the special folder are inaccessible. |
| **Google Drive** | Files and folders created or uploaded by TinyCAD, plus files you explicitly open with TinyCAD. TinyCAD cannot browse your other Drive files. Google Drive also keeps TinyCAD’s app-specific settings. |

For OneDrive and Dropbox, move or copy an existing drawing into the special app folder using your provider’s own file manager. For Google Drive, creating a project folder does not automatically authorize every existing file inside it. You can copy local drawings into a project by dropping them into TinyCAD’s **Files** panel. When you sign in to Google Drive, TinyCAD asks for permission to appear in Drive’s **Open with** menu. Once you grant it, you can open supported files directly from Drive.

The sign-in dialog explains the permission before you authorize it. If Dropbox requests **Full Dropbox** access instead of its app folder, cancel and contact the TinyCAD operator; those access types are configured separately by Dropbox.

## Projects and ordinary files

Choose **File → Open project…** and select a provider in the project picker. If you need to sign in, use the provider’s **Connect to** button in the picker. After you connect, you can open an existing project or create a new one.

The project picker lists top-level folders within the connected provider’s accessible storage. Google Drive projects are directly inside **My Drive**; OneDrive and Dropbox projects are inside TinyCAD’s app folder. Projects can contain subfolders. See [Projects](../Projects/) for creating, opening and deleting project folders.

![Open Project dialog with Microsoft OneDrive selected and the example Stereo amplifier folder ready to open](/v4/Images/cloud-storage/onedrive-project-picker.png){: width="592" }

**File → Open** remains available when a project is open. A drawing inside the project opens with the project’s files. A file outside the project opens in a separate TinyCAD window or browser tab, leaving the current project and its unsaved work in place. **Open Recent** follows the same rule. This behavior also applies in Desktop and Workspace editions, using their filesystems.

A small spinner in the title bar shows that a cloud operation is running. It does not cover or lock the editor. Wait for a save to finish before closing its window.

## Disconnect

Click the account name and choose **Disconnect <provider>**. TinyCAD clears its connection cookie. Your cloud files remain with the provider. The provider’s consent may remain until you revoke it separately in that provider’s account settings.

## Privacy and connection cookies

Your provider handles sign-in directly. TinyCAD never receives or stores your provider password. It does receive authorization tokens and basic account details, such as your display name and account identifier, to perform your requested operations.

Those details are held in an encrypted, Secure, HttpOnly browser cookie for up to 30 days from connection. A separate sign-in-flow cookie lasts up to 10 minutes. The backend decrypts the cookie temporarily for provider requests; it does not save these cloud credentials or profiles in TinyCAD’s account database.

Cloud file contents and metadata pass through TinyCAD’s backend temporarily to carry out the operations you request. TinyCAD does not keep server-side cloud-file copies, manually review their contents, or use them for unrelated analytics, advertising or model training. Your provider retains the files under its own policies. Your browser may retain recent paths, provider preferences and project-interface state until you clear its storage.

See the [TinyCAD privacy policy](https://www.tinycad.net/Privacy#cloud-storage) for retention, logging and the separate data flows for public uploads and optional AI tools.
