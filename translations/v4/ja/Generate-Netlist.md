---
layout: default
---
# ネットリストの生成
{: #generate-netlist}

TinyCADでは、PCBレイアウトやその他の後工程ツールで使用するネットリストファイルを生成できます。

ネットリストは、主に次の2つを記述したテキストファイルです。

- デザインに含まれるコンポーネントインスタンス
- 各ネット上で相互に接続されているピン

TinyCADは図面から回路の接続情報を読み取り、選択した出力形式でその情報を書き込みます。

## 生成したネットリストの用途
{: #what-a-generated-netlist-is-for}

生成したネットリストは、主に完成した回路図を別のツール、特にPCBレイアウトプログラムに移すために使用します。

一般的な用途は次のとおりです。

- 回路をPCBツールにインポートする
- PCBの接続が回路図と一致しているか確認する
- プレーンテキスト形式でコンポーネント参照番号とネット名を確認する

TinyCADがPCBを配置するわけではありません。別のツールで使用できるように、接続データをエクスポートします。

## ネットリストを生成する前に
{: #before-generating-the-netlist}

ネットリストのエクスポートでは、TinyCADが想定する方法で回路図が電気的に接続されている必要があります。まず[デザインルールチェック](../Design-Rules-Check/)を実行することをお勧めします。

## `Package`属性
{: #the-package-attribute}

PCBへのエクスポートでは、出力先の多くのツールで、各コンポーネントにフットプリント名またはパッケージ名が必要です。

TinyCADでは通常、これは`Package`という名前のシンボル属性に保存されます。

ネットリストをエクスポートすると、TinyCADはこの属性を出力に書き込み、PCBプログラムが回路図シンボルを適切なフットプリントに対応付けられるようにします。

同じシンボルでも、デザイン内の配置場所によってパッケージの値が異なる場合があるため、ライブラリの既定値だけでなく、配置済みコンポーネントの属性を確認してください。

## ネットリストの生成方法
{: #how-to-generate-the-netlist}

1. エクスポートするデザインを開きます。
2. Desktopでは**Tools → Generate Netlist**、ブラウザーのツールバーでは**File → Generate → Generate Netlist**を選択します。
3. 出力先のツールで必要な出力形式を選択します。
4. Desktop、Workspace、または接続済みのクラウドストレージで、**Save As**を使ってファイル名と保存先を選択します。ブラウザーのローカルファイルモードでは、**Download**を選択します。


## Generate Netlistダイアログの形式
{: #formats-in-the-generate-netlist-dialog}

現在、ダイアログでは次の形式を選択できます。

- `PADS-PCB`
- `PADS-PCB-WITH-VALUE`
- `Eagle SCR`
- `Protel`
- `gEDA PCB`

## 各形式の説明
{: #what-the-formats-mean}

### PADS-PCB
{: #pads-pcb}

PADS形式のネットリストファイルを作成します。

### PADS-PCB-WITH-VALUE
{: #pads-pcb-with-value}

PADS形式のネットリストファイルを作成し、値が設定されている場合は部品の値も含めます。

### Eagle SCR
{: #eagle-scr}

Eagleスクリプトファイルを作成します。

### Protel
{: #protel}

Protel形式のネットリストファイルを作成します。

### gEDA PCB
{: #geda-pcb}

gEDA PCBのネットリストファイルを作成します。

## SPICEとVHDL
{: #spice-and-vhdl}

SPICEおよびVHDLのエクスポートは、メインの`Generate Netlist`ダイアログとは別に処理されます。

必要な場合は、次を使用してください。

- `Generate Spice NetList`
- `Create VHDL File`

これらのコマンドも最初にネットデータを生成しますが、それぞれ専用のエクスポーターを使用します。

## 使用されるファイル名
{: #what-file-name-is-used}

TinyCADは現在の図面名を使用し、エクスポート形式に合わせてファイル拡張子を変更します。

例：

- `.net`
- `.scr`
- `.cir`
- `.vhdl`


## エクスポート後の確認事項
{: #what-to-check-after-export}

ネットリストはテキストファイルなので、テキストエディターで簡単に確認できます。

少なくとも次の点を確認してください。

- コンポーネント参照番号が記載されており、重複していない
- 想定したネット名がファイルに記載されている
- 必要なパッケージ値またはフットプリント値が記載されている
- 部品や接続に明らかな欠落がない

結果が正しくない場合、原因は通常、エクスポート処理自体ではなく回路図データにあります。

## ネットリストが正しくない場合のよくある原因
{: #common-causes-of-incorrect-netlists}

- ワイヤーの代わりに作図線を使用した
- ワイヤーの端点がピンの近くで止まっており、実際にはピンにスナップしていない
- コンポーネントに参照番号が設定されていない
- 必須の`Package`属性がない、または一貫していない
- 接続するつもりのラベルが完全には一致していない

## 関連ページ
{: #related-pages}

- [ネットリストエディター](../Netlist-Editor/)
- [デザインルールチェック](../Design-Rules-Check/)
- [SPICE出力](../SPICE-output/)

- [Advanced](../Advanced/)に戻る
- [v4の目次](../CONTENTS/)に戻る
