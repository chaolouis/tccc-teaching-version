export type AsmLesson = {
  number: string;
  title: string;
  body: string;
  bullets?: string[];
  courseSummary?: string;
  courseBullets?: string[];
  link?: string;
};

export const ASM_LESSONS: AsmLesson[] = [
  {
    number: "01",
    title: "戰傷救護的概念",
    body: "將學會五大救命術",
    courseSummary: "授課重點：先理解戰傷救護的基本概念，再建立現場自救、互救與通聯的共同語言。",
    courseBullets: [
      "認識戰傷救護的目的與訓練層級",
      "了解單兵急救包與現場可用資源的角色",
      "建立快速評估、優先處置與回報的觀念",
    ],
  },
  {
    number: "02",
    title: "五大救命術",
    body: "傷患快速評估、止血帶使用、止血敷料、加壓式彈繃、徒手暢通呼吸道。",
    courseSummary: "授課重點：五項技能需要依現場威脅、傷情與受訓內容判斷優先順序。",
    courseBullets: [
      "傷患快速評估",
      "止血帶使用",
      "止血敷料與加壓式彈繃",
      "徒手暢通呼吸道",
      "完成術科評核；課程重點不是筆試背誦",
    ],
  },
  {
    number: "03",
    title: "止血帶應用",
    body: "止血帶適用於四肢大出血。實際操作須依正式課程、器材說明及教官指導。",
    courseSummary: "授課重點：先辨識危及生命的大出血，再依正式訓練選用合適的止血工具。",
    courseBullets: [
      "觀察持續大量出血、血泊或疑似斷肢等警訊",
      "止血帶、止血敷料與加壓繃帶是常見止血工具",
      "檢查固定、持續觀察，並將處置結果回報衛勤人員",
    ],
  },
  {
    number: "04",
    title: "止血敷料",
    body: "無法打止血帶的大出血位置，可依正式訓練使用止血敷料並持續觀察。",
    courseSummary: "授課重點：對不適合使用止血帶的位置，依受訓方式進行傷口填塞與直接加壓。",
    courseBullets: [
      "確認出血位置與現場安全",
      "依器材說明與教官示範完成填塞或加壓包紮",
      "持續觀察是否仍出血，並在交接時清楚說明處置",
    ],
  },
  {
    number: "05",
    title: "加壓式彈繃",
    body: "可以對傷口實施良好的止血包紮效果；實作方式以上課教官示範為準。",
    courseSummary: "授課重點：加壓式彈繃用於維持傷口壓力與固定敷料，包紮後仍要持續評估。",
    courseBullets: [
      "依正式課程選擇合適的敷料與彈性繃帶",
      "確認敷料覆蓋、固定與止血效果",
      "後續移動或後送過程中持續觀察傷患狀況",
    ],
  },
  {
    number: "06",
    title: "暢通呼吸道",
    body: "壓額抬顎法暢通傷患呼吸道；實際評估與處置須依受訓資格及教官指導。",
    courseSummary: "授課重點：呼吸道與呼吸狀況需要快速辨識、持續觀察，並儘速向衛勤人員回報。",
    courseBullets: [
      "依受訓方式進行徒手暢通呼吸道",
      "留意意識改變、呼吸窘迫與呼吸衰竭徵象",
      "不可盲目以手指挖取看不見的異物",
      "疑似胸部或呼吸問題時，依正式課程立即回報與處置",
    ],
  },
  {
    number: "07",
    title: "DHA TCCC 網站的 ASM 裡 MARCH 流程",
    body: "前往 DHA／Deployed Medicine 官方 TCCC-ASM 教材，依最新課程內容學習 MARCH 流程。",
    courseSummary: "授課重點：MARCH 是傷患收集點照護的評估架構；完成主要救命處置後，仍要留意其他傷情與交接。",
    courseBullets: [
      "依 MARCH 架構整理大出血、呼吸道、呼吸、循環與頭部／低體溫等重點",
      "延伸留意頭部、眼部、骨折與燒灼傷等其他傷情",
      "記錄評估、已完成處置與傷患變化，協助通聯與後送",
    ],
    link: "https://deployedmedicine.com/market/193",
  },
];
