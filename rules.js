// チェックルール（設定ファイル）。法改正や標準管理規約の更新は、このファイルだけを直す。
// result: "check" = 要確認 / "ok" = 問題なし / "unknown" = 確認できず
(function (root) {
  var SRC = {
    mlitProcedure: { label: "国交省・手続の留意点", url: "https://www.mlit.go.jp/jutakukentiku/house/content/001965195.pdf" },
    mlitPoints: { label: "国交省・区分所有法改正のポイント", url: "https://www.mlit.go.jp/jutakukentiku/house/content/001971535.pdf" },
    kawaguchi: { label: "川口市の周知資料", url: "https://www.city.kawaguchi.lg.jp/material/files/group/117/001971489.pdf" },
    fukuoka: { label: "福岡市セミナー資料", url: "https://www.city.fukuoka.lg.jp/jutaku-toshi/jigyochosei/life/soudan/documents/260627_mankanseminar_2.pdf" }
  };

  var RULES = [
    {
      id: "quorum",
      title: "総会の定足数（規約変更などの特別決議）",
      question: "規約変更などの特別決議で、総会が成立する定足数は、規約にどう書いてありますか。",
      hint: "総会の会議の条を見てください（標準管理規約に沿った規約では第47条付近）。",
      options: [
        { label: "議決権総数の半数以上", result: "check" },
        { label: "区分所有者数・議決権総数の各過半数", result: "ok" },
        { label: "定めがない・分からない", result: "unknown" }
      ],
      checkNote: "新法では、区分所有者数と議決権総数の各過半数が出席の目安とされています。「半数以上」とは半数ちょうどの扱いが異なる点に注意が必要です。",
      sources: [SRC.mlitProcedure, SRC.fukuoka]
    },
    {
      id: "approval",
      title: "特別決議の賛成要件",
      question: "規約変更の賛成は、どこを母数に4分の3以上としていますか。",
      hint: "総会の会議の条を見てください（第47条付近）。",
      options: [
        { label: "全区分所有者・総議決権の各々", result: "check" },
        { label: "出席した区分所有者・議決権の各々", result: "ok" },
        { label: "定めがない・分からない", result: "unknown" }
      ],
      checkNote: "新法では、出席した区分所有者・議決権の各4分の3以上が賛成要件とされています（定足数あり）。",
      sources: [SRC.mlitPoints, SRC.kawaguchi]
    },
    {
      id: "notice",
      title: "招集通知の記載",
      question: "招集通知に「議案の要領」を入れるのは、どの議案ですか。",
      hint: "招集手続の条を見てください（第43条付近）。",
      options: [
        { label: "全ての議案", result: "ok" },
        { label: "特別決議の議案だけ", result: "check" },
        { label: "記載していない", result: "check" },
        { label: "分からない", result: "unknown" }
      ],
      checkNote: "新法では、全ての議案について「議案の要領」を示すこととされています。",
      sources: [SRC.mlitPoints, SRC.kawaguchi, SRC.fukuoka]
    },
    {
      id: "urgent",
      title: "緊急の総会の招集期間",
      question: "緊急のとき、招集通知の発送を何日前まで短縮できると定めていますか。",
      hint: "招集手続の条の、緊急時の項を見てください（現行の標準管理規約では第43条第9項）。",
      options: [
        { label: "5日前など、1週間より短い期間", result: "check" },
        { label: "1週間前以上", result: "ok" },
        { label: "短縮の定めがない", result: "ok" },
        { label: "分からない", result: "unknown" }
      ],
      checkNote: "新法（第35条第1項）は、発送を1週間前までとするのを原則とし、規約で変えられるのは伸ばす方向だけとされています。現行の標準管理規約には5日まで短縮できる書き方があります。",
      sources: [SRC.mlitProcedure, SRC.mlitPoints]
    }
  ];

  var LABELS = {
    check: "要確認",
    ok: "問題なし",
    unknown: "確認できず"
  };

  var MESSAGES = {
    check: "新法の内容と合っていない可能性があります。規約のこの部分は、見直しを検討する点です。根拠資料を見て、総会で相談してください。",
    ok: "この項目では、確認すべき点が見つかりませんでした。法的に問題がないという意味ではありません。",
    unknown: "選択からは分かりませんでした。規約の該当の条文を開いて確かめ、もう一度選んでください。"
  };

  // answers: { ruleId: optionIndex } → [{rule, option, result}]
  function evaluate(answers) {
    return RULES.map(function (rule) {
      var idx = answers[rule.id];
      var option = (typeof idx === "number") ? rule.options[idx] : null;
      return { rule: rule, option: option, result: option ? option.result : "unknown" };
    });
  }

  var api = { RULES: RULES, LABELS: LABELS, MESSAGES: MESSAGES, evaluate: evaluate };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }
  root.RIJICHO_RULES = api;
})(typeof window !== "undefined" ? window : globalThis);
