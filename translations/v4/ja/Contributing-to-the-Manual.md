---
layout: default
---
# TinyCAD マニュアルへの貢献
{: #contributing-to-the-tinycad-manual}

このマニュアルは GitHub Pages で公開されています。誤り、手順の抜け、分かりにくい
スクリーンショット、または古い情報を見つけた場合は、Pull Request (PR) で修正を提案できます。

このガイドでは、次の 2 つの作業方法を説明します。

- **ブラウザーで手早く編集**（小さなテキスト修正に最適）
- **ローカルで編集してプレビュー**（大きな変更に最適）

## 始める前に
{: #before-you-start}

必要なもの:

- GitHub アカウント
- ローカルで編集する場合: Git、Node.js、Ruby、Bundler

リポジトリの詳細:

- **ソースリポジトリ:** `https://github.com/matt123p/TinyCAD-docs`
- **公開サイト:** このリポジトリから生成された GitHub Pages の出力
- **ドキュメントのソースフォルダー:** `docs/`
- **v4 ページ:** `docs/v4/`

## 方法 A: GitHub で手早く編集（ローカル設定不要）
{: #option-a-quick-edit-in-github-no-local-setup}

誤字の修正、簡単な説明の追加、リンクの更新にはこの方法を使います。

### 1) GitHub でページのソースを開く
{: #open-the-page-source-on-github}

1. TinyCAD ドキュメントのリポジトリに移動します:
   `https://github.com/matt123p/TinyCAD-docs`
2. `docs/v4/` 内で編集するページを探します。
3. Markdown ファイルを開きます（例: `Rulers.md`）。

### 2) 編集を開始する
{: #start-editing}

1. 鉛筆アイコン（**このファイルを編集 (Edit this file)**）をクリックします。
2. GitHub から求められた場合は、フォークの作成が自動的に案内されます。
3. Markdown で変更を加えます。

### 3) 変更をコミットする
{: #commit-your-change}

1. **変更をコミット (Commit changes)** までスクロールします。
2. 分かりやすいコミットメッセージを入力します。例:
  `docs(v4): clarify ruler units in Rulers`
3. **このコミット用に新しいブランチを作成 (Create a new branch for this commit)** を選択します。
4. **変更を提案 (Propose changes)** をクリックします。

### 4) Pull Request を作成する
{: #open-a-pull-request}

1. **比較して Pull Request を作成 (Compare & pull request)** をクリックします。
2. ベースリポジトリに `matt123p/TinyCAD-docs`、ベースブランチに `main` を設定します。
3. PR のタイトルと説明を入力します（下のテンプレートを参照）。
4. PR を送信します。

## 方法 B: ローカルで編集してプレビュー（大きな変更におすすめ）
{: #option-b-local-edit--preview-recommended-for-bigger-changes}

複数のファイルを編集する場合、リンクを確認する場合、または書式をプレビューする場合は、この方法を使います。

### 1) フォークしてクローンする
{: #fork-and-clone}

1. GitHub で `matt123p/TinyCAD-docs` をフォークします。
2. フォークをクローンします:

```bash
git clone https://github.com/<your-username>/TinyCAD-docs.git
cd TinyCAD-docs
```

3. upstream リモートを追加します:

```bash
git remote add upstream https://github.com/matt123p/TinyCAD-docs.git
```

### 2) 依存関係をインストールする
{: #install-dependencies}

このリポジトリには、Bundler と Jekyll を実行する npm スクリプトが用意されています:

```bash
npm install
npm run bundle:install
```

### 3) 変更用のブランチを作成する
{: #create-a-branch-for-your-change}

```bash
git checkout -b docs/v4-fix-rulers
```

ブランチ名の例:

- `docs/fix-typo-...`
- `docs/v4-update-...`
- `docs/add-...`

### 4) 編集する
{: #make-your-edits}

ユーザー向けページのほとんどは次の場所にあります:

- `docs/v4/*.md`（v4 マニュアルページ）
- `docs/v3/*.md`（v3 マニュアルページ）
- `docs/_data/navigation.yml`（左側のナビゲーション）

新しいページを追加する場合は、ユーザーが見つけられるようにナビゲーションも更新してください。

### 5) サイトをローカルでプレビューする
{: #preview-site-locally}

```bash
npm run serve
```

次に、ターミナルに表示されたローカル URL を開きます（通常は `http://127.0.0.1:4000`）。

次の項目を確認します:

- 見出しの構成が読みやすい
- 内部リンクが機能する
- ナビゲーションに新規または名前変更したページが含まれている
- 画像が正しく読み込まれる

### 6) コミットしてプッシュする
{: #commit-and-push}

```bash
git add .
git commit -m "docs(v4): improve Rulers instructions"
git push -u origin docs/v4-fix-rulers
```

### 7) PR を作成する
{: #create-the-pr}

1. GitHub で自分のフォークを開きます。
2. 自分のブランチの **比較して Pull Request を作成 (Compare & pull request)** をクリックします。
3. `matt123p/TinyCAD-docs:main` を対象にします。
4. PR のタイトルと説明を記入し、送信します。

## 文章の品質チェックリスト
{: #writing-quality-checklist}

PR を作成する前に、次の点を簡単に確認してください:

- 変更の範囲が明確である（1 つの PR につき 1 つのトピックまたは問題）
- 手順が現在の TinyCAD の動作に合っている
- 表現が明確で簡潔である
- リンク先が有効である
- 必要に応じてページがナビゲーションからリンクされている
- 既存のスタイルと用語が維持されている

## ブラウザー/デスクトップ用の再利用可能なタブセット
{: #reusable-browserdesktop-tabsets}

TinyCAD のブラウザー版とデスクトップアプリで異なる手順が必要なページでは、ページ固有のマークアップを独自に作るのではなく、共通のタブセットコンポーネントを使用します。

```md
<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser

Browser-specific content.

### Desktop App

Desktop-specific content.

</div>
```

注意事項:

- ブラウザー版とデスクトップアプリの手順には `product-mode` を使用します。ブラウザーを先に、デスクトップアプリを最後に配置します。ブラウザーのストレージの手順を分ける場合は、ブラウザーのローカルファイル、ブラウザーのクラウドストレージ、デスクトップアプリの順にします。
- このレイアウトはバージョン通知を追加し、ページ間で読者の選択を記憶します。ブラウザータブが 1 つだけの場合も、クラウドストレージを選択した読者に対応できます。
- 読者が選択を保存していない場合は `data-default-tab` が適用されます。
- 各タブの見出しレベルは同じにします（上の例では `###`）。

## PR テンプレートの例
{: #suggested-pr-template}

これをコピーして PR の説明に貼り付けてください:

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

## フォークを最新の状態に保つ
{: #keeping-your-fork-up-to-date}

PR がしばらくオープンのままの場合は、ブランチを最新の `main` と同期します:

```bash
git fetch upstream
git checkout main
git merge upstream/main
git push origin main

git checkout docs/v4-fix-rulers
git merge main
git push
```

## よくある問題と対処方法
{: #common-issues-and-fixes}

- **PR に無関係なファイル変更が表示される**
  - 更新された `main` から新しいブランチを作成し、自分のコミットだけを cherry-pick します。
- **ナビゲーション項目が表示されない**
  - `docs/_data/navigation.yml` を更新し、URL がページのパーマリンクのパスと一致していることを確認します。
- **ページの表示が崩れる**
  - 見出しレベル、リストのインデント、コードブロックのフェンス記号を確認します。
- **ローカルではリンクが機能するが、Pages では機能しない**
  - このリポジトリ内の他の箇所で使われている相対リンクを優先し、ページ名の一貫性を保ちます。

## 送信後
{: #after-submission}

メンテナーから更新を依頼される場合があります。追加のコミットは同じブランチ/PR に加えてください。PR は自動的に更新されます。承認されてマージされると、GitHub Pages の再ビルド後に変更が公開マニュアルへ反映されます。

TinyCAD ドキュメントの改善にご協力いただき、ありがとうございます。
