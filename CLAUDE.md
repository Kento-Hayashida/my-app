# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

シンプルな Node.js アプリケーション。外部ライブラリ不使用、Node.js 組み込みモジュールのみ使用。

## コマンド

```bash
# アプリを実行する
npm start

# テストを実行する（全件）
npm test

# 特定のテストファイルを実行する
node --test index.test.js
```

## 構成

- `index.js` — メインモジュール。関数を定義し `module.exports` でエクスポート。直接実行するとサンプル出力を表示。
- `index.test.js` — Node.js 組み込みテストランナー (`node:test`) を使ったテスト。
- `package.json` — スクリプト定義のみ。外部依存なし。

## テストの書き方

Node.js 組み込みの `node:test` と `node:assert` を使う。テストファイルは `*.test.js` という命名規則に従う。

```js
const { test } = require("node:test");
const assert = require("node:assert");

test("説明", () => {
  assert.strictEqual(実際の値, 期待値);
});
```
