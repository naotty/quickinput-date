# QuickInput Date

コンテキストメニューから現在の日付・日時を瞬時に入力できる Chrome 拡張機能です。

## 特徴

- 🚀 右クリックメニューから瞬時に日付を挿入
- 📅 4 種類の日付フォーマットに対応
- 🎯 カーソル位置に正確に挿入
- 🔧 様々な入力要素をサポート
- 🌐 日本のタイムゾーン（Asia/Tokyo）に対応

## インストール方法

### 開発者モード（推奨）

1. Google Chrome を開く
2. アドレスバーに `chrome://extensions/` を入力
3. 右上の「デベロッパー モード」をオンにする
4. 「パッケージ化されていない拡張機能を読み込む」ボタンをクリック
5. このプロジェクトのフォルダを選択

## 使用方法

1. 任意のウェブページで、入力可能なフォーム要素を右クリック
2. コンテキストメニューから以下のいずれかを選択：

| メニュー項目                       | フォーマット     | 例               |
| ---------------------------------- | ---------------- | ---------------- |
| 今日の日付を入力(YYYYMMDD)         | YYYYMMDD         | 20241215         |
| 今日の日付を入力(YYYY/MM/DD)       | YYYY/MM/DD       | 2024/12/15       |
| 今日の日時を入力(YYYYMMDDHHmm)     | YYYYMMDDHHmm     | 202412151430     |
| 今日の日時を入力(YYYY/MM/DD HH:mm) | YYYY/MM/DD HH:mm | 2024/12/15 14:30 |

## 対応している入力要素

- `<input type="text">`
- `<input type="email">`
- `<input type="url">`
- `<input type="tel">`
- `<input type="number">`
- `<input type="search">`
- `<textarea>`
- `contenteditable="true"`の要素

## 注意事項

- disabled（無効化）や readonly（読み取り専用）の入力要素では動作しません
- カーソル位置に日付/日時が挿入されます
- 一部のページ（chrome://など）では動作しません

## 開発

### 必要な環境

- Node.js 20.0+
- npm

### セットアップ

```bash
npm install
```

### テスト実行

```bash
# 全テスト実行
npm test

# ウォッチモード
npm run test:watch

# カバレッジ付きテスト実行
npm test -- --coverage
```

### コード品質チェック

```bash
# リント・フォーマットチェック
npm run lint

# 自動修正
npm run lint:fix

# フォーマット適用
npm run format
```

## 技術仕様

- **Manifest Version**: 3
- **テスト**: Jest
- **リンター/フォーマッター**: Biome
- **日付処理**: Intl.DateTimeFormat API
- **開発手法**: テスト駆動開発（TDD）

## プロジェクト構成

```
quickinput-date/
├── tests/              # 統合テストファイル
│   └── integration.test.js
├── background.js       # 背景スクリプト（コンテキストメニュー管理）
├── content.js          # コンテンツスクリプト（DOM操作・日付挿入）
├── manifest.json       # Chrome拡張機能の設定
├── biome.json          # コード品質設定
├── jest.config.js      # テスト設定
└── package.json        # プロジェクト設定
```

## ライセンス

MIT License - 詳細は [LICENSE](LICENSE) ファイルを参照してください。
