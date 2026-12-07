---
layout: default
---
# 印刷とエクスポート
{: #printing-and-exporting}

<div class="manual-tabset" data-tabset="product-mode" data-tabset-label="Choose your TinyCAD product" data-default-tab="Browser" markdown="1">

### ブラウザー
{: #browser}

ツールバーの **File** メニューの一番下にある **Print…** を選択すると、印刷プレビューが開きます。新しいタブで図面をPDFとして開くには、**File → Export → Export to PDF** を選択します。PDFビューアーを使って保存または印刷してください。


### デスクトップアプリ
{: #desktop-app}

**File → Print** を選択すると、**Print Preview** が開きます。図面は左側に、プリンター設定は右側に表示されます。

<img src="/v4/Images/desktop-print-preview.png" alt="TinyCAD Print Preview showing a drawing, printer settings and sheet selection" />

#### 直接印刷
{: #print-directly}

1. 図面に複数のシートが含まれている場合は、**Prev** と **Next** を使ってプレビューします。最初はすべてのシートが選択されています。印刷しないシートについては、**Sheets to Print** の下にあるチェックボックスをオフにします。
2. **Printer** を選択するか、**System default printer** を選択したままにします。**Paper Size**、**Orientation**、**Copies**、**Colour mode**、**Double-sided printing** を設定します。最初に選択したシートの向きを使用するには、**Match drawing** を選択します。
3. **Print** を選択すると、選択したシートがプリンターに直接送信されます。次回も設定を使用するには、印刷する前に **Save printer settings** を選択します。

印刷プレビューの **Paper Size** は、印刷ジョブに適用されます。図面のシート寸法を変更するには、[Page Size](../Page-Size/) を **Settings** メニューで開きます。寸法はミリメートルまたはインチで入力できます。

#### 詳細印刷
{: #advanced-print}

**Advanced Print…** を選択すると、選択したシートを図面サイズでPDFに作成できます。WindowsおよびmacOSでは、TinyCADが既定のPDFビューアーでPDFを開きます。そのビューアーの印刷コントロールを使って、プリンターやその他のオプションを選択してください。Linuxでは、TinyCADがPDFを開き、システムの印刷ダイアログを表示します。そのダイアログをキャンセルしても、PDFは開いたままです。

TinyCADがプリンターを検出できない場合でも、**Advanced Print…** を使用できます。PDFファイルを後で使うために保存するには、**File → Export → Export to PDF** を使用します。

</div>

## SVGエクスポート
{: #svg-export}

文書やウェブページで使用するSVGを作成するには、**File → Export → Export to SVG** を選択します。
注意事項：

- SVGエクスポートには現在のシートのみが含まれます（単一ページ形式）
- 無料のSVGからDXFへの変換ツールがオンラインで利用できます
- 印刷またはエクスポートの前にシート寸法を調整する必要がある場合は、[Page Size](../Page-Size/) を参照してください。
- 出力にタイトルブロックの詳細を含める場合は、[Design Details box](../Design-Details-box/) を参照してください。
- デザインで複数のシートを使用している場合は、[Multiple Sheet Drawings](../Multiple-Sheet-Drawings/) を参照してください。

- [Drawing](../User-guide/) に戻る
- [v4 contents](../CONTENTS/) に戻る
