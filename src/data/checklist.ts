import type { ChecklistItem } from '../types'

/** 試験前日に確認する最終チェックリスト。 */
export const checklist: ChecklistItem[] = [
  {
    id: 'chk-01',
    label: '需要曲線と供給曲線の動き（シフトと曲線上の移動）を説明できる',
    category: 'ミクロ経済',
  },
  { id: 'chk-02', label: '需要の価格弾力性の公式と、弾力的/非弾力的の判定ができる', category: 'ミクロ経済' },
  { id: 'chk-03', label: '消費者余剰・生産者余剰・死荷重の違いを図でイメージできる', category: 'ミクロ経済' },
  { id: 'chk-04', label: '完全競争のP＝MC、独占のMR＝MCの違いがわかる', category: 'ミクロ経済' },
  { id: 'chk-05', label: '外部不経済は過大生産、公共財はフリーライダー、と整理できる', category: 'ミクロ経済' },
  { id: 'chk-06', label: 'GDPの三面等価とGDP＝C＋I＋G＋(X−M)を説明できる', category: 'マクロ経済' },
  { id: 'chk-07', label: '乗数＝1/(1−限界消費性向)の意味と計算ができる', category: 'マクロ経済' },
  {
    id: 'chk-08',
    label: 'IS-LMの財政政策（IS右シフト）・金融政策（LM右シフト）の動きがわかる',
    category: 'マクロ経済',
  },
  { id: 'chk-09', label: 'インフレと失業（フィリップス曲線・短期と長期）の関係を理解している', category: 'マクロ経済' },
  { id: 'chk-10', label: '円高・円安の判定と、輸出入への影響を間違えない', category: 'マクロ経済' },
  { id: 'chk-11', label: '直接税と間接税の違い・間接税の逆進性がわかる', category: '財政・金融' },
  { id: 'chk-12', label: '累進課税の再分配機能とビルトイン・スタビライザーがわかる', category: '財政・金融' },
  { id: 'chk-13', label: '国債（建設国債/赤字国債）と財政赤字・PBの関係がわかる', category: '財政・金融' },
  { id: 'chk-14', label: '日銀の役割と公開市場操作（買いオペ＝緩和）がわかる', category: '財政・金融' },
  { id: 'chk-15', label: '信用創造の計算（預金総額＝本源的預金÷準備率）ができる', category: '財政・金融' },
  { id: 'chk-16', label: '計算問題で変化率・面積（÷2）・代入の手順を間違えない', category: '計算問題' },
]
