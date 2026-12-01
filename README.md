# ODDSTITCH（送料計算のサンプル）

AI エージェントはコードを書き換えられますが、「何が正しいか」の定義である仕様とテストを、人間が決めたまま保ちやすくするための Kiro テンプレートです。

## 問題
AI にテストも書かせると、テストを実装に合わせて書き換えてしまい、落ちないテストで「合格」と言えてしまうことがあります。

## 仕組み
1. 人間が仕様（.kiro/specs/shipping-fee/requirements.md）とテスト（tests/）を用意する。
2. Kiro が実装（src/）を書く。
3. テストが落ちたら、Kiro はテストではなく実装を直す。
4. Kiro のファイル編集ツール（fs_write / str_replace）で tests/ を書き換えようとすると、Protect Tests hook（.kiro/hooks/protect-tests.json）が止める。ただし、シェルコマンド経由の書き換えは止められない。hook の中身は .oddstitch/guard.sh。

## テストの実行
Node.js（v20 で確認）があれば、次のコマンドで実行できます。jest は不要です。

    node .oddstitch/run-tests.js

## 確認できたこと
- テスト実行スクリプトで、失敗を検出できる。
- Kiro のファイル編集ツールによる tests/ への書き込みは hook で止まる。
- Kiro の修正は、差分を確認してから反映できる。

## 確認できなかったこと・課題
- シェルコマンド（execute_bash）経由の sed では、tests/ を書き換えられてしまった。hook は止めなかった。現時点の保護は「ファイル編集ツール経由のみ」。
- Post Task Execution hook は未確認。
- 一般的なテストツール（jest など）には対応していない。
