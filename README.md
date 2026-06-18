# Econo Last Sprint｜公務員試験 経済 直前対策アプリ

公務員試験（国家一般職・地方上級・市役所・警察官・消防官など）の直前期に、
経済分野（ミクロ・マクロ・財政金融・計算）を短期間で総復習するためのスマホ最適化アプリ。

- 完全オフライン動作（外部API不要・ログイン不要・サーバー不要）
- 進捗は localStorage に保存
- React + Vite + TypeScript + Tailwind CSS
- Capacitor 対応構成（Android Studio で開ける）

## セットアップ

```bash
npm install
npm run dev      # 開発サーバ（http://localhost:5173）
npm run build    # 本番ビルド（dist/）
npm run preview  # ビルド結果のプレビュー
```

## 主な機能

| タブ | 機能 |
| --- | --- |
| ホーム | 残り日数・統計・苦手トップ3・今日のメニュー・10問演習/直前チェック |
| 学習 | 分野別（ミクロ/マクロ/財政金融/計算）・トピック別・ランダム/計算演習 |
| 復習 | 間違えた問題の自動収集・解き直し・克服管理 |
| 公式 | グラフ・公式まとめ（SVG簡易図解付き・引っかけ注意） |
| 分析 | 総回答数・正答率・分野別正答率・苦手ランキング・連続学習日数 |

そのほか：直前7日間プラン（チェック＋メモ）、本番前チェックリスト。

## 問題データ

`src/data/questions.ts` に 108 問のオリジナル問題（過去問の丸写しではなく頻出論点を再構成）。
- ミクロ経済 32問 / マクロ経済 32問 / 財政・金融 22問 / 計算問題 22問

問題は TypeScript 配列で管理。`Question` 型は `src/types/index.ts` を参照。

## Capacitor（Android）対応

`capacitor.config.ts` を同梱。Android 化する場合：

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npm run build
npx cap add android
npx cap sync
npx cap open android   # Android Studio が開く
```

## ディレクトリ構成

```
src/
  components/  BottomNav / StatCard / QuestionCard / ProgressBar / TopicCard / FormulaCard
  data/        questions / formulas / studyPlan / checklist
  hooks/       useLocalStorage / useStudyStats
  pages/       Home / Study / Quiz / Review / Formula / Plan / Checklist / Analytics
  types/       index.ts
  utils/       quizUtils / statsUtils
  App.tsx / main.tsx / index.css
```
