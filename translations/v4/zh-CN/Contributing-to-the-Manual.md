---
layout: default
---
# 为 TinyCAD 手册贡献内容
{: #contributing-to-the-tinycad-manual}

本手册通过 GitHub Pages 发布。如果您发现错误、缺少步骤、截图不清晰或信息过时，可以通过 Pull Request (PR) 提交修正建议。

本指南介绍两种工作流程：

- **在浏览器中快速编辑**（最适合小型文本修正）
- **本地编辑和预览**（最适合较大的更改）

## 开始之前
{: #before-you-start}

您需要：

- 一个 GitHub 帐户
- 如需本地编辑：Git、Node.js、Ruby 和 Bundler

仓库详情：

- **源代码仓库：** `https://github.com/matt123p/TinyCAD-docs`
- **已发布的网站：** 本仓库通过 GitHub Pages 发布的内容
- **文档源文件夹：** `docs/`
- **v4 页面：** `docs/v4/`

## 选项 A：在 GitHub 中快速编辑（无需本地设置）
{: #option-a-quick-edit-in-github-no-local-setup}

此方法适用于修正拼写、简短说明或更新链接。

### 1) 在 GitHub 上打开页面源文件
{: #open-the-page-source-on-github}

1. 前往 TinyCAD 文档仓库：
   `https://github.com/matt123p/TinyCAD-docs`
2. 在 `docs/v4/` 中找到要编辑的页面。
3. 打开 Markdown 文件（例如 `Rulers.md`）。

### 2) 开始编辑
{: #start-editing}

1. 点击铅笔图标（**编辑此文件**）。
2. 如果出现提示，GitHub 会帮助您自动创建一个 fork。
3. 使用 Markdown 进行更改。

### 3) 提交更改
{: #commit-your-change}

1. 滚动到 **提交更改**。
2. 使用清晰的提交消息，例如：
  `docs(v4): clarify ruler units in Rulers`
3. 选择 **为此提交创建新分支**。
4. 点击 **提出更改**。

### 4) 发起 Pull Request
{: #open-a-pull-request}

1. 点击 **比较并发起 pull request**。
2. 将基础仓库设为 `matt123p/TinyCAD-docs`，将基础分支设为 `main`。
3. 填写 PR 标题和说明（模板见下文）。
4. 提交 PR。

## 选项 B：本地编辑并预览（较大改动推荐）
{: #option-b-local-edit--preview-recommended-for-bigger-changes}

如果您需要编辑多个文件、检查链接或预览格式，请使用此方法。

### 1) Fork 并克隆
{: #fork-and-clone}

1. 在 GitHub 上 Fork `matt123p/TinyCAD-docs`。
2. 克隆您的 fork：

```bash
git clone https://github.com/<your-username>/TinyCAD-docs.git
cd TinyCAD-docs
```

3. 添加上游远程仓库：

```bash
git remote add upstream https://github.com/matt123p/TinyCAD-docs.git
```

### 2) 安装依赖项
{: #install-dependencies}

本仓库提供了 npm 脚本，可为您运行 Bundler + Jekyll：

```bash
npm install
npm run bundle:install
```

### 3) 为您的更改创建分支
{: #create-a-branch-for-your-change}

```bash
git checkout -b docs/v4-fix-rulers
```

分支命名示例：

- `docs/fix-typo-...`
- `docs/v4-update-...`
- `docs/add-...`

### 4) 进行编辑
{: #make-your-edits}

大多数面向用户的页面位于：

- `docs/v4/*.md`（v4 手册页面）
- `docs/v3/*.md`（v3 手册页面）
- `docs/_data/navigation.yml`（左侧导航）

如果添加新页面，也请更新导航，方便用户找到该页面。

### 5) 在本地预览网站
{: #preview-site-locally}

```bash
npm run serve
```

然后打开终端中显示的本地 URL（通常为 `http://127.0.0.1:4000`）。

请检查：

- 标题层级清晰易读
- 内部链接有效
- 导航中包含新增或重命名的页面
- 图片能正确加载

### 6) 提交并推送
{: #commit-and-push}

```bash
git add .
git commit -m "docs(v4): improve Rulers instructions"
git push -u origin docs/v4-fix-rulers
```

### 7) 创建 PR
{: #create-the-pr}

1. 在 GitHub 上打开您的 fork。
2. 点击您所在分支对应的 **比较并发起 pull request**。
3. 将目标设为 `matt123p/TinyCAD-docs:main`。
4. 完成 PR 标题和说明，然后提交。

## 写作质量检查清单
{: #writing-quality-checklist}

发起 PR 前，请快速确认：

- 修改范围明确（每个 PR 只处理一个主题或问题）
- 说明符合 TinyCAD 当前的行为
- 语言清晰简洁
- 链接目标有效
- 必要时已在导航中添加页面链接
- 保留现有的风格和术语

## 可复用的浏览器/桌面应用选项卡组
{: #reusable-browserdesktop-tabsets}

当页面需要分别介绍在浏览器和桌面应用中使用 TinyCAD 的不同方法时，请使用共享的选项卡组组件，而不是自行设计页面专用标记。

```md
<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### Browser

Browser-specific content.

### Desktop App

Desktop-specific content.

</div>
```

注意：

- 使用 `product-mode` 编写浏览器和桌面应用的说明。浏览器选项卡放在最前，桌面应用选项卡放在最后。对于单独介绍浏览器存储方式的情况，请按以下顺序排列：浏览器本地文件、浏览器云存储、桌面应用。
- 此布局会添加版本提示，并在不同页面之间记住读者的选择。单独的浏览器选项卡也适用于选择了云存储的读者。
- 如果读者没有保存的选择，则适用 `data-default-tab`。
- 每个选项卡标题应使用相同的层级（如上例中的 `###`）。

## 建议的 PR 模板
{: #suggested-pr-template}

将以下内容复制并粘贴到 PR 说明中：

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

## 使您的 fork 保持最新
{: #keeping-your-fork-up-to-date}

如果 PR 长时间未关闭，请将您的分支与最新的 `main` 同步：

```bash
git fetch upstream
git checkout main
git merge upstream/main
git push origin main

git checkout docs/v4-fix-rulers
git merge main
git push
```

## 常见问题和修复方法
{: #common-issues-and-fixes}

- **PR 显示了无关的文件更改**
  - 从更新后的 `main` 创建一个新分支，并且只 cherry-pick 您的提交。
- **缺少导航项**
  - 更新 `docs/_data/navigation.yml`，并确保 URL 与页面的永久链接路径一致。
- **页面显示异常**
  - 检查标题层级、列表缩进和围栏代码块标记。
- **链接在本地有效，但在 Pages 上无效**
  - 优先使用本仓库其他位置采用的相对链接，并确保页面名称一致。

## 提交之后
{: #after-submission}

维护者可能会要求您进行更新。请将后续提交添加到同一分支/PR；PR 会自动更新。审核通过并合并后，GitHub Pages 重新构建完成，您的更改就会显示在已发布的手册中。

感谢您为改进 TinyCAD 文档所做的贡献。
