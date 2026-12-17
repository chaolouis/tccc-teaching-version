import { ScrollView, StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppText as Text } from "@/components/app-text";
import { QuickJump } from "@/components/quick-jump";
import { PageFooterNav } from "@/components/page-footer-nav";

const C = {
  paper: "#F1EBDD",
  card: "#FCFBF7",
  ink: "#252B22",
  muted: "#747466",
  olive: "#48533A",
  line: "#DCD6C7",
  pale: "#E8E4D7",
};
const ENTRIES = [
  {
    date: "2026-12-18",
    title: "CLS流程深度整合與手機操作優化",
    details: [
      "遊戲HUD新增CLS流程對照卡，會依實際完成任務同步顯示目前MARCH＋PAWS階段、下一個任務與訓練提示。",
      "保留使用者提供的原始Canvas／SVG遊戲介面，並將安全接近、控制大出血、重新評估、搬運與H撤離交接串成同一條訓練路線。",
      "調整手機瀏覽器動態高度、觸控操作與按鈕尺寸，讓方向鍵、拖曳傷患、救護視角及後送操作更容易點按。",
    ],
  },
  {
    date: "2026-12-17",
    title: "CLS 三人戰場情境演練",
    details: [
      "新增傷患、治療者與協助者三人情境；戰場事件會讓出血狀況隨時間變化。",
      "治療者需依安全確認、重新評估、大出血控制、持續觀察與團隊交接完成演練。",
      "協助者不會自行動作，只有在治療者下達明確指令並執行後才會改變狀態。",
      "加入流程回饋與規則測試，並明確標示本功能不取代正式 CLS 課程與教官指導。",
      "戰場介面升級為透視立體視角；治療者可即時移動，接近傷患後才解鎖照護指令。",
      "加入週期性敵方威脅與即時回應機制，完成回應後敵人才會離開場景。",
      "新增敵火下止血帶情境：不以脫除衣物作為前置條件；撤離至集合點後，需檢查止血帶是否因搬運鬆脫。",
    ],
  },
  {
    date: "2026-12-18",
    title: "整合使用者提供的 TCCC CLS 原始模擬器",
    details: [
      "正式遊戲來源改為使用者提供的完整自包含 HTML；保留 Canvas 戰場地圖、SVG 人體檢查、MARCH＋PAWS、波次、撤離與 AAR，不再使用先前的 React Native 遊戲介面。",
      "紅區敵火下的肢體大出血可直接使用 CAT 止血帶，不要求先脫除衣物；訓練提示改為打高、打緊、絞緊並持續觀察。",
      "傷患拖回右側 H 撤離點後，新增搬運造成止血帶鬆脫的再檢查關卡；完成檢查前不可後送。",
    ],
  },
  {
    date: "2026-12-16",
    title: "首頁、ASM 與 CLS／CMC 流程文字更新",
    details: [
      "首頁初學者入口改為明確顯示 ASM、CLS、CMC；保留全站網站使用人次計數。",
      "ASM 移除原本第 3–7 頁摘要內容，保留第 1、2 頁與後續詳細教材。",
      "調整 CLS 頭部評估、H 後回報及接近傷患的流程順序與文字。",
    ],
  },
  {
    date: "2026-12-07（第二次更新）",
    title: "登入活躍統計",
    details: [
      "首頁新增全站最近登入時間，以及今日、近 7 日、近 30 日登入人次。",
      "只保存全站最近登入時間與按日彙總數字，不記錄登入者姓名或帳號；近期區間自功能上線後累計。",
    ],
  },
  {
    date: "2026-12-07",
    title: "全站登入人次統計",
    details: [
      "首頁新增全站累積成功登入人次，所有使用者合併計數，不顯示個人姓名或帳號。",
      "登入統計從此版本上線後開始累計；既有登入沒有事件紀錄，無法回溯補算。",
    ],
  },
  {
    date: "2026-12-17",
    title: "複訓入口與情境小測驗更新",
    details: [
      "移除首頁的網站使用人次（全站）欄位。",
      "重新排列結訓後複訓專區編號，並將 ASM 七頁與 MARCH 流程入口文字改為查看完整流程。",
      "CLS 與 CMC 題庫各調整為 150 題，新增 30 題控制危及生命大出血時機情境。",
      "新增 CMC 鼾音無法排除且血氧低於 90%時，依正式訓練評估環甲膜切開術（CRIC）的情境題。",
    ],
  },
  {
    date: "2026-12-16",
    title: "流程評估順序與頭部評估內容修訂",
    details: [
      "更新接近傷患時的大出血處置；四肢大出血依訓練於 1 分鐘內施用止血帶，其餘處置於撤離後依流程進行。",
      "結訓後複訓專區可一次瀏覽完整流程，不需勾選；題庫增加移動、搬運及傷患坐起後重新評估的情境。",
      "增加 CMC 移動後呼吸惡化與再出血／休克情境，練習辨識變化並判斷處置優先順序。",
      "調整 R 胸背部評估、上擔架後重新評估的順序，以及 H 頭部評估項目。",
    ],
  },
  {
    date: "2026-12-05（第二次更新）",
    title: "角色名稱、流程與情境小測驗",
    details: [
      "CLS／CMC 中文名稱更新，並調整循環評估、CMC 頭部評估及藥物紀錄流程。",
      "全站統一以「情境小測驗」呈現練習功能，並更新快速跳轉專區名稱。",
      "增加 CMC 專屬任務情境，強化題目與 CLS 的角色差異。",
    ],
  },
  {
    date: "2026-12-05",
    title: "學習流程與更新日誌",
    details: [
      "新增任務前醫療裝備檢查提示，並調整 A、R、C、PA 與傷口流程文字。",
      "首頁新增 07 更新日誌，集中列示版本日期與簡要內容。",
    ],
  },
  {
    date: "2026-12-04",
    title: "字型與 CLS 題庫",
    details: [
      "全站統一採用標楷體字型候選，字級放大 1 號。",
      "CLS 題庫增加 50 題，總數 150 題；CMC 維持 100 題。",
    ],
  },
  {
    date: "日期未留存",
    title: "早期版本功能更新摘要",
    details: [
      "建立 CLS／CMC 戰傷照護學習流程、全流程檢視與情境小測驗。",
      "加入三階段架構、LINE 3–5 與 MIST 交接範例、參考資料及問題回報。",
      "持續調整流程內容、題庫情境、操作介面與圖卡；更早版本的實際日期未留存。",
    ],
  },
];
export default function ChangelogScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.top}>
          <Text style={styles.eyebrow}>VERSION HISTORY</Text>
          <QuickJump />
        </View>
        <Text style={styles.title}>更新日誌</Text>
        <Text style={styles.intro}>版本更新日期與主要內容摘要。</Text>
        {ENTRIES.map((entry) => (
          <View key={entry.date} style={styles.card}>
            <Text style={styles.date}>{entry.date}</Text>
            <Text style={styles.entryTitle}>{entry.title}</Text>
            {entry.details.map((detail) => (
              <Text key={detail} style={styles.detail}>
                • {detail}
              </Text>
            ))}
          </View>
        ))}
        <PageFooterNav />
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.paper },
  page: {
    padding: 20,
    paddingBottom: 40,
    maxWidth: 660,
    width: "100%",
    alignSelf: "center",
  },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  eyebrow: {
    color: C.olive,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.2,
  },
  title: { color: C.ink, fontSize: 27, fontWeight: "900" },
  intro: { color: C.muted, fontSize: 12, marginTop: 7, marginBottom: 16 },
  card: {
    backgroundColor: C.card,
    borderColor: C.line,
    borderWidth: 1,
    borderRadius: 7,
    padding: 15,
    marginBottom: 10,
  },
  date: { color: C.olive, fontSize: 10, fontWeight: "900" },
  entryTitle: {
    color: C.ink,
    fontSize: 14,
    fontWeight: "900",
    marginTop: 6,
    marginBottom: 7,
  },
  detail: { color: C.muted, fontSize: 11, lineHeight: 18, marginTop: 4 },
});
