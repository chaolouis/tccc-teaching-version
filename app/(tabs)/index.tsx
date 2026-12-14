import { Link, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from "react-native";
import { AppText as Text } from "@/components/app-text";
import { SafeAreaView } from "react-native-safe-area-context";
import { QuickJump } from "@/components/quick-jump";
import { PageFooterNav } from "@/components/page-footer-nav";
import { TCCC_PHASES } from "@/data/flow";
import {
  getLoginActivity,
  getUniqueVisitorCount,
  recordHomeVisit,
  recordAuthenticatedVisit,
  type LoginActivityStats,
} from "@/lib/visit-counter";

const C = {
  paper: "#F1EBDD",
  card: "#FCFBF7",
  ink: "#252B22",
  muted: "#747466",
  olive: "#48533A",
  line: "#DCD6C7",
  pale: "#E8E4D7",
  amber: "#986A31",
};
const LINKS = [
  {
    no: "01",
    title: "初學者專區",
    subtitle: "選擇 CLS 或 CMC 開始學習",
    route: "/beginner",
  },
  {
    no: "03",
    title: "結訓後複訓專區",
    subtitle: "選擇角色查看完整流程",
    route: "/all-flow",
  },
  {
    no: "04",
    title: "情境小測驗",
    subtitle: "依 CLS 或 CMC 進行情境練習",
    route: "/practice",
  },
  {
    no: "05",
    title: "參考資料專區",
    subtitle: "官方教材與公開來源集中於此",
    route: "/references",
  },
  {
    no: "06",
    title: "提供意見專區",
    subtitle: "分享課程內容意見與改善建議",
    route: "/report",
  },
  {
    no: "07",
    title: "更新日誌",
    subtitle: "查看版本日期與更新摘要",
    route: "/changelog",
  },
] as const;
export default function HomeScreen() {
  const [homeVisitCount, setHomeVisitCount] = useState(0);
  const [uniqueVisitorCount, setUniqueVisitorCount] = useState(0);
  const [loginActivity, setLoginActivity] =
    useState<LoginActivityStats | null>(null);
  const [loginActivityLoaded, setLoginActivityLoaded] = useState(false);

  useFocusEffect(
    useCallback(() => {
      if (Platform.OS !== "web") return;
      let focused = true;
      void recordHomeVisit().then((count) => {
        if (focused && count !== null) setHomeVisitCount(count);
      });
      void recordAuthenticatedVisit().then(() => {
        void getUniqueVisitorCount().then((count) => {
          if (focused && count !== null) setUniqueVisitorCount(count);
        });
      });
      setLoginActivityLoaded(false);
      void getLoginActivity().then((activity) => {
        if (!focused) return;
        setLoginActivity(activity);
        setLoginActivityLoaded(true);
      });
      return () => {
        focused = false;
      };
    }, []),
  );

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.page}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.top}>
          <View style={styles.brandRow}>
            <Image
              source={require("../../assets/images/casualty-care-badge.jpeg")}
              style={styles.brandIcon}
              resizeMode="cover"
              accessibilityLabel="Tactical Combat Casualty Care 標誌"
            />
            <View>
              <Text style={styles.brand}>TCCC教學版</Text>
              <Text style={styles.subbrand}>
                陸戰隊專長訓練中心小火龍教官製作訓練用
              </Text>
            </View>
          </View>
          <QuickJump />
        </View>
        <View style={styles.warningBox} accessibilityRole="alert">
          <Text style={styles.warningText}>
            此網站僅供訓練參考用，一切以上課教官教學方式為主
          </Text>
        </View>
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>TCCC · THREE PHASES</Text>
          <Text style={styles.title}>戰傷照護三階段</Text>
          <Text style={styles.intro}>
            以三階段架構理解戰術情境下的照護與後送。
          </Text>
          {TCCC_PHASES.map((phase) => (
            <View key={phase.acronym} style={styles.phase}>
              <View style={styles.phaseNo}>
                <Text style={styles.phaseNoText}>{phase.number}</Text>
              </View>
              <View style={styles.phaseCopy}>
                <Text style={styles.phaseTitle}>{phase.zh}</Text>
                <Text style={styles.phaseAcronym}>
                  {phase.acronym} · {phase.title}
                </Text>
                <Text style={styles.phaseDesc}>{phase.description}</Text>
              </View>
            </View>
          ))}
        </View>
        <View style={styles.goals}>
          <Text style={styles.goalHead}>戰傷三目標</Text>
          <View style={styles.goalList}>
            {["完成任務", "預防額外傷患", "救治傷患"].map((goal, i) => (
              <View key={goal} style={styles.goal}>
                <Text style={styles.goalNo}>0{i + 1}</Text>
                <Text style={styles.goalText}>{goal}</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={styles.pathHead}>
          <Text style={styles.eyebrow}>LEARNING PATH</Text>
          <Text style={styles.pathTitle}>選擇學習路徑</Text>
        </View>
        <View style={styles.links}>
          {LINKS.map((link) => {
            const href =
              "params" in link
                ? { pathname: link.route, params: link.params }
                : link.route;
            return (
              <Link key={link.no} href={href as never} asChild>
                <Pressable style={styles.link} accessibilityRole="link">
                  <Text style={styles.linkNo}>{link.no}</Text>
                  <View style={styles.linkCopy}>
                    <Text style={styles.linkTitle}>{link.title}</Text>
                    <Text style={styles.linkSub}>{link.subtitle}</Text>
                  </View>
                  <Text style={styles.arrow}>›</Text>
                </Pressable>
              </Link>
            );
          })}
        </View>
        <View style={styles.safety}>
          <Text style={styles.safetyTitle}>安全與訓練界線</Text>
          <Text style={styles.safetyText}>
            本工具供教育參考，不取代正式課程或現場指揮。藥物與侵入性處置的決策及操作，須依正式訓練、個人資格與單位現行規範。
          </Text>
        </View>
        <View style={styles.activityCard} accessibilityRole="summary">
          <Text style={styles.activityTitle}>網站使用人次（全站）</Text>
          <Text style={styles.activityLabel}>每次開啟首頁都會累計，所有訪客看到相同數字</Text>
          <Text style={styles.visitorNumber}>
            {homeVisitCount.toLocaleString("zh-TW")}
          </Text>
          <View style={styles.activityDivider} />
          <Text style={styles.activityTitle}>登入者去重人數</Text>
          <Text style={styles.visitorNumber}>
            {uniqueVisitorCount.toLocaleString("zh-TW")}
          </Text>
          <Text style={styles.activityNote}>
            已登入且曾訪問本網站的不同人數；所有訪客看到相同統計
          </Text>
          <View style={styles.activityHeader}>
            <Text style={styles.activityTitle}>登入活動</Text>
            <Text style={styles.activityTime}>
              {loginActivity
                ? formatLoginTime(loginActivity.lastLoginAt)
                : loginActivityLoaded
                  ? "目前無法取得"
                  : "讀取中…"}
            </Text>
          </View>
          <View style={styles.activityStats}>
            <ActivityStat label="今日" value={loginActivity?.today} />
            <ActivityStat label="近 7 日" value={loginActivity?.last7Days} />
            <ActivityStat label="近 30 日" value={loginActivity?.last30Days} />
          </View>
        </View>
        <PageFooterNav showHome={false} />
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.paper },
  page: {
    paddingHorizontal: 19,
    paddingTop: 8,
    paddingBottom: 35,
    maxWidth: 660,
    width: "100%",
    alignSelf: "center",
  },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 17,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 9 },
  brandIcon: { width: 40, height: 40, borderRadius: 6 },
  brand: { color: C.ink, fontSize: 16, fontWeight: "900", letterSpacing: 1 },
  subbrand: { color: C.muted, fontSize: 8, letterSpacing: 0.6, marginTop: 4 },
  warningBox: {
    backgroundColor: "#9D2F24",
    borderRadius: 7,
    paddingHorizontal: 15,
    paddingVertical: 15,
    marginTop: 15,
    borderWidth: 2,
    borderColor: "#6E1E18",
  },
  warningText: {
    color: "#FFFFFF",
    fontSize: 17,
    lineHeight: 25,
    fontWeight: "900",
    textAlign: "center",
    flexShrink: 1,
  },
  activityCard: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 9,
    marginTop: 7,
  },
  activityHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    flexWrap: "wrap",
    gap: 6,
  },
  activityTitle: { color: C.ink, fontSize: 12, lineHeight: 17, fontWeight: "800" },
  activityLabel: { color: C.muted, fontSize: 9, lineHeight: 14, marginTop: 3 },
  activityTime: { color: C.olive, fontSize: 10, lineHeight: 15, fontWeight: "700" },
  activityStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
    marginTop: 9,
  },
  activityStat: { flex: 1 },
  activityStatLabel: { color: C.muted, fontSize: 9, fontWeight: "700" },
  activityStatValue: {
    color: C.olive,
    fontSize: 12,
    fontWeight: "900",
    marginTop: 3,
  },
  activityNote: { color: C.muted, fontSize: 9, lineHeight: 14, marginTop: 7 },
  activityDivider: { height: 1, backgroundColor: C.line, marginVertical: 10 },
  visitorNumber: { color: C.olive, fontSize: 28, lineHeight: 34, fontWeight: "900", marginTop: 5 },
  hero: { paddingTop: 22 },
  eyebrow: {
    color: C.olive,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.5,
  },
  title: { color: C.ink, fontSize: 24, fontWeight: "900", marginTop: 7 },
  intro: {
    color: C.muted,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
    marginBottom: 9,
  },
  phase: {
    flexDirection: "row",
    gap: 11,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: C.line,
  },
  phaseNo: {
    width: 29,
    height: 29,
    borderRadius: 4,
    backgroundColor: C.olive,
    alignItems: "center",
    justifyContent: "center",
  },
  phaseNoText: { color: C.paper, fontSize: 9, fontWeight: "900" },
  phaseCopy: { flex: 1 },
  phaseTitle: { color: C.ink, fontSize: 11, fontWeight: "900" },
  phaseAcronym: {
    color: C.olive,
    fontSize: 8,
    fontWeight: "700",
    marginTop: 2,
  },
  phaseDesc: { color: C.muted, fontSize: 9, lineHeight: 14, marginTop: 4 },
  goals: {
    backgroundColor: C.olive,
    borderRadius: 6,
    padding: 13,
    marginTop: 12,
  },
  goalHead: {
    color: C.paper,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.8,
  },
  goalList: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 5,
    marginTop: 9,
  },
  goal: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,.11)",
    padding: 8,
    borderRadius: 4,
  },
  goalNo: { color: "#D6D8C8", fontSize: 7, fontWeight: "800" },
  goalText: { color: C.paper, fontSize: 9, fontWeight: "800", marginTop: 4 },
  pathHead: { marginTop: 22, marginBottom: 9 },
  pathTitle: { color: C.ink, fontSize: 18, fontWeight: "900", marginTop: 5 },
  links: { gap: 7 },
  link: {
    minHeight: 59,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 6,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  linkNo: { width: 31, color: C.olive, fontSize: 10, fontWeight: "900" },
  linkCopy: { flex: 1 },
  linkTitle: { color: C.ink, fontSize: 12, fontWeight: "900" },
  linkSub: { color: C.muted, fontSize: 9, marginTop: 3 },
  arrow: { fontSize: 22, color: C.olive, paddingHorizontal: 5 },
  safety: {
    marginTop: 14,
    padding: 12,
    backgroundColor: "#E9E4D5",
    borderRadius: 5,
  },
  safetyTitle: { color: C.ink, fontSize: 10, fontWeight: "900" },
  safetyText: { color: "#615D52", fontSize: 9, lineHeight: 15, marginTop: 4 },
});

function ActivityStat({
  label,
  value,
}: {
  label: string;
  value: number | undefined;
}) {
  return (
    <View style={styles.activityStat}>
      <Text style={styles.activityStatLabel}>{label}</Text>
      <Text style={styles.activityStatValue}>
        {value === undefined ? "—" : value.toLocaleString("zh-TW")}
      </Text>
    </View>
  );
}

function formatLoginTime(value: string | null): string {
  if (!value) return "尚無登入紀錄";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("zh-TW", {
    timeZone: "Asia/Taipei",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
}
