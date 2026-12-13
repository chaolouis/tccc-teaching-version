export type LearnerRole = "CLS" | "CMC";

export const ROLE_NAMES: Record<LearnerRole, string> = {
  CLS: "專業戰傷救護員",
  CMC: "高階專業戰傷救護員",
};

export type Topic = {
  id: string;
  letter: string;
  title: string;
  subtitle: string;
  english: string;
  summary: string;
  cls: string;
  cmc: string;
  scope: string;
  sourceIds: string[];
};

export const SOURCES = {
  deployed: {
    label: "Deployed Medicine｜TCCC 教材",
    detail:
      "由國防部聯合贊助、DHA 與 Joint Trauma System 支援的官方 TCCC 教育內容入口。",
    url: "https://deployedmedicine.com/tccc",
  },
  dha: {
    label: "DHA / Joint Trauma System｜TCCC 教育與訓練",
    detail:
      "JTS 說明與 DHA 合作建立標準化戰傷照護課程，並連結 CLS Tier 2 與 Combat Medic Tier 3 官方課程材料。",
    url: "https://jts.health.mil/index.cfm/education/jtet_branch",
  },
} as const;

export const ROLE_INFO: Record<
  LearnerRole,
  { title: string; subtitle: string; description: string; focus: string }
> = {
  CLS: {
    title: "Combat Lifesaver",
    subtitle: "TCCC-CLS · Tier 2",
    description: "面向支援作戰的非醫療軍職人員之戰傷救護訓練。",
    focus: "依 MARCHPAWS 流程逐項評估、處理並重新檢查。",
  },
  CMC: {
    title: "Combat Medic / Corpsman",
    subtitle: "TCCC-CMC · Tier 3",
    description: "面向部署支援作戰的軍醫、衛勤救護人員及相關醫療人員。",
    focus:
      "學習重點：以臨床角色理解評估與照護主題；所有實際處置仍須依最新正式指引、資質及單位規範。",
  },
};

export const TOPICS: Topic[] = [
  {
    id: "massive-hemorrhage",
    letter: "M",
    title: "Massive Hemorrhage",
    subtitle: "大量出血",
    english: "Massive Hemorrhage",
    summary:
      "優先留意可能迅速危及生命的嚴重出血。TCCC 將可控制的嚴重出血列為重要的早期評估主題。",
    cls: "辨識明顯且嚴重的出血，依受訓內容和可用的正式核准裝備協助，並儘速通報。完成後依訓練要求持續觀察與交接。",
    cmc: "依最新 TCCC 指引與自身專業資格評估出血及整體狀況，規劃符合角色、資源與照護階段的處置和持續監測。",
    scope: "個別處置方法須由正式訓練教授，並依最新 CoTCCC 指引執行。",
    sourceIds: ["deployed"],
  },
  {
    id: "airway",
    letter: "A",
    title: "Airway",
    subtitle: "呼吸道",
    english: "Airway",
    summary: "觀察傷患是否能維持通暢呼吸道，以及意識或呼吸狀況是否出現變化。",
    cls: "留意傷患能否正常說話、呼吸與回應。發現呼吸道可能受影響時立即通報，依自身受訓範圍協助並持續觀察。",
    cmc: "依訓練與最新指引評估呼吸道及相關變化，選擇符合資格和照護情境的醫療處置。",
    scope: "進階呼吸道處置屬專業訓練範圍；此頁不提供器材操作步驟。",
    sourceIds: ["deployed"],
  },
  {
    id: "respiration",
    letter: "R",
    title: "Respiration",
    subtitle: "呼吸與胸部",
    english: "Respiration",
    summary: "胸部受傷或呼吸困難可能迅速惡化，需要及早辨識、通報與重新評估。",
    cls: "觀察呼吸是否困難、快速改變，或胸部有明顯傷勢；立即告知醫療人員並依訓練要求協助。",
    cmc: "依最新 TCCC 指引進行呼吸及胸部傷勢的臨床評估，並依專業資格與正式訓練採取適當行動。",
    scope: "本概述不包含胸部侵入性處置的適應症或操作程序。",
    sourceIds: ["deployed"],
  },
  {
    id: "circulation",
    letter: "C",
    title: "Circulation",
    subtitle: "循環",
    english: "Circulation",
    summary: "循環狀況有助於辨識傷患是否可能進入休克或出現進一步惡化。",
    cls: "留意反應、膚色與整體狀態的改變，及時回報並協助醫療人員交接觀察資訊。",
    cmc: "依專業訓練評估循環與休克相關徵象，結合傷勢及照護環境，依最新指引安排照護。",
    scope: "輸液、輸血及其他臨床處置須由具資格人員按指引執行。",
    sourceIds: ["deployed"],
  },
  {
    id: "hypothermia",
    letter: "H",
    title: "Hypothermia / Head Injury",
    subtitle: "低體溫／頭部傷",
    english: "Hypothermia / Head Injury",
    summary: "創傷可能伴隨失溫風險；頭部受傷也可能影響意識與整體評估。",
    cls: "注意環境暴露、傷患是否變冷，以及意識或行為改變。依受訓內容協助保暖，並迅速通報和交接。",
    cmc: "評估失溫與頭部傷相關風險，並依最新指引和專業資格進行持續照護與再評估。",
    scope: "避免延誤專業評估；本頁不提供頭部傷診斷或進階處置指示。",
    sourceIds: ["deployed"],
  },
  {
    id: "pain",
    letter: "P",
    title: "Pain",
    subtitle: "疼痛",
    english: "Pain",
    summary:
      "疼痛是傷患照護中需要評估和溝通的面向，也應與傷勢和整體狀況一併考量。",
    cls: "PA：一併複習疼痛與戰傷藥物包；如需給藥，只使用戰傷藥物包。",
    cmc: "依正式訓練、最新指引和病患狀況評估疼痛照護選項，並觀察處置後反應。",
    scope:
      "不提供藥品名稱、劑量或給藥途徑；用藥需由具資格人員依最新正式規範決定。",
    sourceIds: ["deployed"],
  },
  {
    id: "antibiotics",
    letter: "A",
    title: "Antibiotics",
    subtitle: "抗生素",
    english: "Antibiotics",
    summary:
      "CMC 分別複習疼痛評估與抗生素照護；CLS 將兩者合併為 PA，涉及給藥時只使用戰傷藥物包。",
    cls: "與疼痛合併為 PA 流程；如需給藥，只使用戰傷藥物包。",
    cmc: "依最新 TCCC 指引與專業資格評估抗生素使用相關事項，並遵守單位規範、禁忌與後續照護要求。",
    scope:
      "不提供藥品、適應症細節或劑量。應使用最新官方教材與具資格的醫療督導。",
    sourceIds: ["deployed"],
  },
  {
    id: "wounds",
    letter: "W",
    title: "Wounds",
    subtitle: "傷口",
    english: "Wounds",
    summary: "留意其他傷口與傷勢位置，並將重要資訊納入持續觀察和醫療交接。",
    cls: "在確保安全下協助揭露和辨識可見傷勢，記錄或口頭交接觀察到的資訊，並依訓練範圍協助。",
    cmc: "依最新指引評估傷勢、照護需求及可能的後續處置，維持適當記錄與交接。",
    scope: "本頁不示範傷口探查、清創或其他侵入性操作。",
    sourceIds: ["deployed"],
  },
  {
    id: "splinting",
    letter: "S",
    title: "Splinting",
    subtitle: "固定傷肢",
    english: "Splinting",
    summary: "疑似骨骼或肢體傷勢可能需要保護與適當固定，並納入整體狀況評估。",
    cls: "避免不必要的移動，及時通報疑似傷勢；只有在受訓、獲授權並符合安全條件時才協助固定。",
    cmc: "依臨床評估、正式訓練和最新指引決定是否及如何固定，並觀察肢體狀況變化。",
    scope: "此概念摘要不是固定器材操作教學；實作須由認證課程和合格教官教授。",
    sourceIds: ["deployed"],
  },
];

export function getTopic(id: string) {
  return TOPICS.find((topic) => topic.id === id);
}
