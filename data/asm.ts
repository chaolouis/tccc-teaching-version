export type AsmLesson = {
  number: string;
  title: string;
  body: string;
  bullets?: string[];
  link?: string;
};

export const ASM_LESSONS: AsmLesson[] = [
  {
    number: "01",
    title: "戰傷救護的概念",
    body: "將學會五大救命術",
  },
  {
    number: "02",
    title: "五大救命術",
    body: "傷患快速評估、止血帶使用、止血敷料、加壓式彈繃、徒手暢通呼吸道。",
  },
  {
    number: "03",
    title: "止血帶應用",
    body: "止血帶適用於四肢大出血。實際操作須依正式課程、器材說明及教官指導。",
  },
  {
    number: "04",
    title: "止血敷料",
    body: "無法打止血帶的大出血位置，可依正式訓練使用止血敷料並持續觀察。",
  },
  {
    number: "05",
    title: "加壓式彈繃",
    body: "可以對傷口實施良好的止血包紮效果；實作方式以上課教官示範為準。",
  },
  {
    number: "06",
    title: "暢通呼吸道",
    body: "壓額抬顎法暢通傷患呼吸道；實際評估與處置須依受訓資格及教官指導。",
  },
  {
    number: "07",
    title: "DHA TCCC 網站的 ASM 裡 MARCH 流程",
    body: "前往 DHA／Deployed Medicine 官方 TCCC-ASM 教材，依最新課程內容學習 MARCH 流程。",
    link: "https://deployedmedicine.com/market/193",
  },
];
