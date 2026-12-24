# 変更履歴

specdojo-lp 独自の変更要点を、確認できる直近の変更から記録します。公開済みの変更は公開日で管理します。

## Unreleased

### 変更

- 対話式 `init` の説明を SpecDojo 0.20.0 の言語・provider・ニックネームの 3 問に合わせました。

- 始め方と機能の案内を SpecDojo 0.19.0 に合わせました。対話式 `init` は provider とニックネームの 2 問だけで、プロジェクトは起動後の会話の `config init` で作る手順にし、コマンドだけの手順は `init --yes --project --name --provider --exec` で起票と `exec run` の前に設定を作る順にしました。
- 会話の手順で、AI に実行させる前にオーケストレーターが `init --exec --provider claude --project prj-0001` で agent の名簿と `exec-defaults.yaml` を足す場面を加えました。
- Quick Start ガイドの紹介を「todo を 1 件起票し、agent に 1 件流す」に、note の説明を「open のまま追記し、結論を書いて閉じられる」に改めました。
- 型（kata）の参照・作成、grade による評定、`approach` による実行を「いま使える」と案内し、型の拡充をこれからのこととして分けました。

## 2026-12-18

### 変更

- GitHub のリンクを分割後の `specdojo/specdojo-cli` に、製品の文書のリンクを `docs.specdojo.org` に向け直しました。
- CSpE の表記を「継続的仕様工学（Continuous Specification Engineering; CSpE）」の形にし、「これから」の見出しの訳を「継続的仕様工学」にそろえました。
- 始め方を SpecDojo 0.18.0 に合わせました。Node.js の要件を 22.17 以上、Antigravity の起動を `orch:agy`（`orch:agy-neon`）、プロジェクトのリポジトリの作成を `git init -b develop` にし、provider の表に copilot を加えました。登録簿の一覧を作るコマンドは `build --only register`、実行記録の置き場は `execution/runs/register/` に直しました。

## 2026-11-29

### 変更

- 日本語のページを、理解の負債を中心の課題とするメッセージに組み直しました。ヒーローの見出しを「人類最大の借金、理解の負債」（句点なし）にし、「記して、形にして、磨き続ける。」はブランドの署名として残しました。「人類最大の借金」が比喩であることの注記をヒーローに置きました。
- 「理解の負債とは」「速くつくるだけでは、未来に残らない」「SpecDojo の答え」「人が理解し、AI が実行する」「未来の誰かが、理解できるように」の節を加え、register・道具の比較・始め方の節に導入の文を足しました。
- SpecDojo を Continuous Specification Engineering（CSpE）の道場と位置づけ、ヒーローと「これから」に名称と定義を載せました。ページの title と description も合わせて改め、道具の比較の SDD の行は上流にあたり併用する関係にそろえました。
- ヒーローの見出しと問いかけを横幅いっぱいに置き、その下を本文・ボタン・注記とマスコットの 2 列にしました。スマホの幅では縦に積みます。
- register の種類に、セッションや LLM を切り替えるときの引き継ぎの `handoff` を加えて 9 種類にしました。
- 始め方の導入のコマンドを、`mkdir -p` でディレクトリを作り、移動してから `git init` する 5 行にまとめました。
- 「これから」で、schedule と routine + job を「いま使える」にしました。型と評定で成果物を保つ仕組みは準備中のままです。
- 「よくある質問」の節を加え、plan モード・GitHub Issues・Spec Kit などとの違い、後からの導入、AI エージェントなしでの利用の 5 問に答えました。各問から詳しい説明へ移れます。
- plan モードとの比較の表と、道具の使い分けの表・出典を、ページの最後の「補足: ほかの道具との違い」にまとめました。節の並びもよくある質問と補足に合わせて改めました。
- ヒーローの見出しが折り返すときは、「、」の後で切れるようにしました。
- ヒーローと「これから」の CSpE の説明で、Spec道（仕様道）をこの分野の愛称と書き、SpecDojo がその道場であることと並べました。

## 2026-11-25

### 追加

- MIT の `LICENSE` を追加し、README に showcase としての案内とライセンスの節を加えました。マスコット画像 `src/assets/mascot/dojo-otter.webp` は MIT の対象外で、転用・改変を許可しないことを明記しました。
- `package.json` に `license` として `MIT` を記載しました。

## 2026-11-02

### 追加

- register と AI ツールの plan モードの使い分けを、識別・種類・状態遷移・実行記録・決定・記録の残り方の観点で紹介しました。
- 「これから」に型（Kata）・技（Waza）・流（Ryu）の役割と PDCA との関係を追加し、三つを組み合わせた成果物づくりの仕組みを「準備中」と表示しました。

### 変更

- register の紹介を epic を含む 8 種類に更新し、`depends_on` による実行順序と先行項目の完了待ちを説明しました。
- 始め方に Dev Container の推奨 preset、Git hook・markdownlint 設定、任意の文書検査・文書サイトの導入を追記しました。CLI 例には `--topic` と `--depends-on` を反映し、起動 script の案内を `orch:sol`・`orch:luna`・`orch:flash` に更新しました。
- 会話例で、オーケストレーターが実行内容と影響を日本語で確認する形に改めました。「これから」の表記は `routine + job` に統一しました。

### 開発環境・運用

- Markdown と frontmatter の検査に docs-lint を導入しました。
- ブランチ運用を `develop` への統合とプレビュー確認、人による `main` への取り込みと本番公開に整理し、トピックのブランチ名を `feature/<project-id>/<topic>` にそろえました。
- LP 独自の変更履歴と、統合時・本番公開時の更新ルールを整えました。
