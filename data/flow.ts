export type FlowSection = {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
  equipment?: string;
  caution?: string;
};

export const APPROACH_QUESTIONS = [
  "弟兄可以火力反擊嗎？",
  "弟兄可以自行到掩蔽物後方嗎？",
  "弟兄可以自行打止血帶嗎？",
];

export const PRE_MISSION_EQUIPMENT_NOTICE =
  "任務前檢查醫療裝備是否充足，並優先使用傷患單兵急救包。";

export const TCCC_PHASES = [
  {
    number: "01",
    acronym: "CUF",
    title: "Care Under Fire / Threat",
    zh: "敵火下照護",
    description:
      "敵火威脅持續時的照護階段；行動優先次序須配合現場情勢與人員安全。",
  },
  {
    number: "02",
    acronym: "TFC",
    title: "Tactical Field Care",
    zh: "戰術區照護",
    description:
      "威脅情勢允許後的現場照護階段；進行系統化評估、照護及持續重新評估。",
  },
  {
    number: "03",
    acronym: "TACEVAC / TEC",
    title: "Tactical Evacuation Care",
    zh: "後送照護",
    description:
      "傷患進入戰術後送期間的照護階段；持續觀察變化、維持照護銜接並完成可靠交接。",
  },
];

export const FLOW_SECTIONS: FlowSection[] = [
  {
    id: "before-approach",
    title: "接近傷患前",
    subtitle: "三句話確認後，依情境評估是否接近。",
    items: APPROACH_QUESTIONS,
    caution:
      "此處是使用者提供的訓練草稿；戰術決策須依現場狀況、受訓內容及單位 SOP。",
  },
  {
    id: "on-approach",
    title: "接近傷患後",
    subtitle: "先確認安全並協調救護分工。",
    items: [
      "快速目視有無大出血；若為四肢大出血，依訓練於 1 分鐘內施用止血帶並確認控制、記錄時間；其餘處置於撤離後依流程進行。",
      "向隊長回報撤離需求；依命令轉移至安全點。",
      "主手請副手準備擔架並填寫傷票卡。",
      "同時評估傷患意識，呼喚傷患並依訓練執行反應評估。",
      "依任務 SOP 協調解除裝備、通訊器材及武器安全管理，交由指定人員處理。",
      "檢查止血帶；若鬆脫或持續出血，先旋緊止血帶；若未控制，依訓練加上第二條止血帶。若未能在敵火下施作，則依訓練在傷口近心端約 5–8 公分處施作，避開關節並再次確認控制效果。",
      "向副手交接止血帶廠牌、使用時間等資訊並記錄於傷票卡。",
    ],
    caution:
      "武器與通信裝備安全管理依單位流程執行；醫療照護依個人訓練內容與能力執行。",
  },
  {
    id: "M",
    title: "M · 大出血控制",
    subtitle: "Massive Hemorrhage",
    equipment: "止血帶、止血紗布",
    items: [
      "檢查頸部、腋下及鼠蹊等部位是否有出血。",
      "發現出血點時，使用止血紗布填塞傷口；請副手確實加壓 3 分鐘；時間到後依教學確實包紮並再次確認止血效果。",
      "再次檢查四肢與可見傷處是否出血，並記錄已採取的措施。",
    ],
    caution: "止血器材操作應在技能訓練中演練，並將處置時間和反應納入紀錄。",
  },
  {
    id: "A-airway",
    title: "A · 呼吸道",
    subtitle: "Airway",
    equipment: "鼻咽呼吸道（NPA）",
    items: [
      "依現場安全狀況，脫除鋼盔。",
      "依受訓內容評估並維持呼吸道；留意口腔可見異物及呼吸聲變化。",
      "發現狀況則依訓練處置。",
      "確認鼻咽呼吸道相關適應症與禁忌資訊；使用後持續觀察呼吸道變化。",
    ],
    caution: "器材及侵入性照護需經過技能訓練並持續觀察處置後反應。",
  },
  {
    id: "R",
    title: "R · 呼吸",
    subtitle: "Respiration",
    equipment: "胸封、NDC",
    items: [
      "依現場狀況，脫除背心及衣物。",
      "先目視胸部有無傷情，再以虎爪檢查；有傷情則依訓練處置。",
      "檢查骨盆；發現異常則記錄，若無異常則翻身。",
      "先目視背部有無傷情，再以虎爪檢查；有傷情則依訓練處置。",
      "上擔架後先評估原有處置，再評估呼吸起伏是否一致；不一致則處置後，評估呼吸次數。",
    ],
    caution: "胸部評估、處置與翻身需納入技能訓練演練，操作後重新檢查傷患狀況。",
  },
  {
    id: "C",
    title: "C · 循環",
    subtitle: "Circulation",
    items: [
      "依正式訓練使用 AVPU 等方式記錄意識反應。",
      "依受訓方式評估脈搏與循環徵象，記錄可觀察到的變化。",
      "請副手依現行保暖流程協助保暖及後續評估。",
    ],
    caution:
      "CMC依正式課程評估藥物及血液資源；CLS依自身課程內容處理。所有給藥前均須詢問過敏史，並記錄實際處置與反應。",
  },
  {
    id: "H",
    title: "H · 頭部評估",
    subtitle: "Head Injury / Hypothermia",
    items: [
      "先覆蓋保暖毯，再剪除不必要之衣物。",
      "檢查並記錄可見頭部傷口。",
      "再次檢查浣熊眼、耳漏、鼻漏及耳後瘀青。",
    ],
  },
  {
    id: "report-post-h",
    title: "H 後回報",
    subtitle: "LINE 3、4、5 + MIST",
    items: [
      "回報 LINE 3。",
      "回報 LINE 4。",
      "回報 LINE 5。",
      "回報 MIST：M（受傷機轉）。",
      "回報 MIST：I（傷勢）。",
      "回報 MIST：S（徵象／症狀）。",
      "回報 MIST：T（已採取處置）。",
    ],
  },
  {
    id: "PA",
    title: "PA · 疼痛與戰傷藥物包",
    subtitle: "Pain · Antibiotics",
    items: [
      "評估傷患意識。",
      "如需給藥，詢問過敏史，並使用戰傷藥物卡；記錄時間並記載在傷票卡上。",
    ],
  },
  {
    id: "P",
    title: "P · 疼痛",
    subtitle: "Pain",
    items: [
      "評估並記錄疼痛與傷患反應。",
      "詢問過敏史，給予藥物，記載在傷票卡上。",
    ],
  },
  {
    id: "A-antibiotics",
    title: "A · 抗生素",
    subtitle: "Antibiotics",
    items: [
      "確認傷患狀況與用藥紀錄。",
      "詢問過敏史，給予藥物，記載在傷票卡上。",
    ],
  },
  {
    id: "W",
    title: "W · 傷口",
    subtitle: "Wounds",
    items: [
      "檢查四肢傷口，並依訓練包紮所有檢查到的傷情（如燒傷、撕裂傷、彈孔）。",
    ],
  },
  {
    id: "S",
    title: "S · 固定",
    subtitle: "Splinting",
    items: [
      "檢查肢體傷勢與固定狀況，準備合適護木。",
      "以健肢量取所需長度，護木須超過骨折處上下兩側關節。",
      "固定前評估並記錄遠端脈搏、感覺、運動（脈、感、動）。",
      "完成固定後再次評估並比較遠端脈搏、感覺、運動（脈、感、動）。",
    ],
  },
  {
    id: "evacuation",
    title: "後送、重新評估與交接",
    subtitle: "Reassess · Evacuate · Handoff",
    items: [
      "依命令及安全程序抬運擔架至後送點。",
      "重新評估所做處置及生命徵象，記錄新發現。",
      "到達後向接手人員交接傷情、觀察、處置、時間與反應，並確認資訊已接收。",
    ],
    caution: "回報內容遵守保密要求並只提供已確認的資訊。",
  },
];

export const NINE_LINE = [
  {
    number: 1,
    title: "Location of Pickup Site",
    zh: "接載地點位置",
    example: "虛構示例：GRID-XXXX（請勿用作實際座標）",
  },
  {
    number: 2,
    title: "Radio Frequency, Call Sign, Suffix",
    zh: "無線電頻率、呼號與後綴",
    example: "虛構示例：頻率／呼號欄位依當次任務填入。",
  },
  {
    number: 3,
    title: "Number of Patients by Precedence",
    zh: "依優先級分類的傷患人數",
    example: "虛構示例：依優先級分類回報人數，優先級由醫療指揮確認。",
  },
  {
    number: 4,
    title: "Special Equipment Required",
    zh: "所需特殊裝備",
    example: "虛構示例：NONE（依實際需求及單位代碼）",
  },
  {
    number: 5,
    title: "Number of Patients by Type",
    zh: "依運送型態分類的人數",
    example: "虛構示例：L + 1（擔架）",
  },
  {
    number: 6,
    title: "Security of Pickup Site",
    zh: "接載點安全狀況",
    example: "虛構示例：依適用時期、單位代碼及現場回報。",
  },
  {
    number: 7,
    title: "Method of Marking Pickup Site",
    zh: "接載點標示方式",
    example: "虛構示例：依當次任務選用安全且可辨識的標示方式。",
  },
  {
    number: 8,
    title: "Patient Nationality and Status",
    zh: "傷患國籍與身分狀態",
    example: "虛構示例：依適用身分分類回報，不填寫真實個人資料。",
  },
  {
    number: 9,
    title: "NBC Contamination",
    zh: "核、生、化污染狀況",
    example: "虛構示例：NONE／依單位代碼及已確認資訊。",
  },
];

export function getFlowSections(role: "CLS" | "CMC"): FlowSection[] {
  const sections = FLOW_SECTIONS.filter((section) =>
    role === "CLS"
      ? section.id !== "P" && section.id !== "A-antibiotics"
      : section.id !== "PA",
  );
  if (role === "CLS") return sections;
  return sections.map((section) => {
    switch (section.id) {
      case "M":
        return {
          ...section,
          equipment: "止血帶、止血紗布、SJT",
          items: [...section.items, "若有大出血，依課程流程啟動 WBB。"],
        };
      case "A-airway":
        return {
          ...section,
          equipment: "鼻咽呼吸道（NPA）、血氧機",
          items: [...section.items, "夾上血氧機，持續觀察並記錄血氧數值。"],
        };
      case "R":
        return { ...section, equipment: "胸封、NDC、骨盆固定帶" };
      case "C":
        return {
          ...section,
          equipment: "IV、IO、TXA",
          items: section.items.map((item, index) =>
            index === 2 ? "判斷是否休克，並依受訓治療處置。" : item,
          ),
        };
      case "H":
        return {
          ...section,
          items: [
            ...section.items.slice(0, 2),
            "評估瞳孔對光是否有反應、大小是否一致。",
            ...section.items.slice(2),
            "再次評估 MARCH 的所有處置。",
          ],
        };
      case "P":
        return { ...section, equipment: "K 他命" };
      case "A-antibiotics":
        return { ...section, equipment: "厄他培南" };
      default:
        return section;
    }
  });
}
