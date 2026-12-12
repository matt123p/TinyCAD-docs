---
layout: default
---
# 図面を印刷またはエクスポートする
{: #print-or-export-a-drawing}
{: #print-or-export-pdf-and-svg}

選択したシートを印刷したり、PDFとして保存したり、現在のシートをSVG形式のイラストとしてエクスポートしたりできます。

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### ブラウザー
{: #browser}

#### 図面を印刷する
{: #print-a-drawing}

1. ツールバーの **ファイル → 印刷（Print）** を開きます。
2. **印刷プレビュー（Print Preview）** でページを確認してから、印刷します。

#### PDFとして保存する
{: #save-a-pdf}

1. **ファイル → エクスポート → PDFにエクスポート（Export to PDF）** を選択します。
2. 新しいタブで、PDFビューアーの **保存（Save）** ボタンを使用します。

### デスクトップアプリ
{: #desktop-app}

**ファイル → 印刷（Print）** を選択して **印刷プレビュー（Print Preview）** を開きます。左側に図面、右側にプリンター設定が表示されます。

<img src="/v4/Images/desktop-print-preview.png" alt="TinyCAD Print Preview showing a drawing, printer settings and sheet selection" />

#### 直接印刷する
{: #print-directly}

1. 図面に複数のシートが含まれている場合、 **前へ（Prev）** と **次へ（Next）** を使ってプレビューします。最初はすべてのシートが選択されています。印刷しないシートがある場合は、 **印刷するシート（Sheets to Print）** の下にあるチェックボックスをオフにします。
2. **プリンター（Printer）** を選択するか、 **システムの既定のプリンター（System default printer）** を選択したままにします。 **用紙サイズ（Paper Size）** 、 **向き（Orientation）** 、 **部数（Copies）** 、 **カラーモード（Colour mode）** 、 **両面印刷（Double-sided printing）** を設定します。最初に選択したシートの向きを使用するには、 **図面に合わせる（Match drawing）** を選択します。
3. **印刷（Print）** を選択すると、選択したシートがプリンターに直接送信されます。次回も設定を使うには、印刷する前に **プリンター設定を保存（Save printer settings）** を選択します。

印刷プレビューの **用紙サイズ（Paper Size）** は、印刷ジョブに適用されます。図面のシート寸法を変更するには、[ページサイズ](../Page-Size/)を **設定（Settings）** メニューから開きます。寸法はミリメートルまたはインチで入力できます。

#### 詳細印刷
{: #advanced-print}

**詳細印刷…（Advanced Print…）** を選択すると、選択したシートを図面のサイズでPDFに作成します。WindowsおよびmacOSでは、TinyCADが既定のPDFビューアーでPDFを開きます。そのビューアーの印刷機能を使って、プリンターやその他のオプションを選択します。Linuxでは、TinyCADがPDFを開き、システムの印刷ダイアログを表示します。このダイアログをキャンセルしても、PDFは開いたままです。

TinyCADでプリンターが見つからない場合も、 **詳細印刷…（Advanced Print…）** を使用できます。PDFファイルを後で使うために保存するには、 **ファイル → エクスポート → PDFにエクスポート（Export to PDF）** を使用します。

</div>

## SVGをエクスポートする
{: #export-an-svg}
{: #svg-export}

**ファイル → エクスポート → SVGにエクスポート（Export to SVG）** を選択します。TinyCADは現在のシートのみをエクスポートします。DXFとして使用するには、エクスポートしたファイルをSVGからDXFへの変換ツールで変換します。

## エクスポート前にページを確認する
{: #check-the-page-before-export}

- [シートのサイズと向きを設定する](../Page-Size/)。
- [タイトルブロックを追加する](../Design-Details-box/)。
- [複数シートの図面を確認する](../Multiple-Sheet-Drawings/)。
