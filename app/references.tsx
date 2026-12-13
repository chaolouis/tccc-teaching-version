import { Image, Linking, ScrollView, StatusBar, StyleSheet, TouchableOpacity, View, useWindowDimensions } from "react-native";
import { AppText as Text } from "@/components/app-text";
import { SafeAreaView } from "react-native-safe-area-context";
import { QuickJump } from "@/components/quick-jump";
import { PageFooterNav } from "@/components/page-footer-nav";
import { SOURCES } from "@/data/topics";

const C = { paper: "#F1EBDD", card: "#FCFBF7", ink: "#252B22", muted: "#747466", olive: "#48533A", line: "#DCD6C7" };
const REFS = Object.values(SOURCES).map((source) => ({ label: source.label, detail: source.detail, url: source.url }));
const TECHNICAL_VIDEOS = [
  {
    label: "DHA／Deployed Medicine｜TCCC-ASM 課程與影片入口",
    detail: "由 Defense Health Agency 支援的官方學習平台；登入後依課程權限觀看 ASM 教學內容。",
    url: "https://deployedmedicine.com/market/193",
  },
  {
    label: "JTS／CoTCCC｜TCCC 官方教材與更新入口",
    detail: "查閱最新 TCCC 指引、教材與訓練資源；影片與課程內容以官方頁面目前提供者為準。",
    url: "https://jts.health.mil/index.cfm/committees/cotccc",
  },
];

export default function ReferencesScreen() {
  const { width: windowWidth } = useWindowDimensions();
  const referenceImageWidth = Math.max(0, Math.min(windowWidth, 640) - 64);
  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.top}>
          <Text style={styles.eyebrow}>REFERENCE MATERIALS</Text>
          <QuickJump />
        </View>
        <Text style={styles.title}>參考資料</Text>
        <Text style={styles.intro}>課程教材、指南與公開背景資料集中於此；本頁不替代正式課程材料。</Text>
        {REFS.map((ref) => (
          <TouchableOpacity key={ref.url} style={styles.card} onPress={() => Linking.openURL(ref.url).catch(() => undefined)} accessibilityRole="link">
            <Text style={styles.name}>{ref.label}　↗</Text>
            <Text style={styles.detail}>{ref.detail}</Text>
          </TouchableOpacity>
        ))}
        <View style={styles.videoSection}>
          <Text style={styles.videoTitle}>技術影片收視區</Text>
          <Text style={styles.videoIntro}>以下為官方課程與教材影片入口；請依課程權限及教官指定內容觀看。</Text>
          {TECHNICAL_VIDEOS.map((video) => (
            <TouchableOpacity key={video.url} style={styles.videoCard} onPress={() => Linking.openURL(video.url).catch(() => undefined)} accessibilityRole="link">
              <Text style={styles.videoName}>{video.label}　↗</Text>
              <Text style={styles.videoDetail}>{video.detail}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.imageCard}>
          <Text style={styles.imageTitle}>教學圖卡</Text>
          <Text style={styles.imageDescription}>課程圖像參考；實際課程內容仍以上課與教材為主。</Text>
          <Image
            source={require("../assets/images/march-paws-reference-card-trimmed.jpg")}
            style={[styles.referenceImage, { width: referenceImageWidth, height: referenceImageWidth * (845 / 1274) }]}
            resizeMode="contain"
            accessibilityLabel="MARCH PAWS 戰術戰傷救護 TCCC 小火龍教學圖卡"
          />
        </View>
        <View style={styles.note}>
          <Text style={styles.noteText}>資料頁與教材可能更新；以課堂正式教材及教官說明為準。</Text>
        </View>
        <PageFooterNav />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.paper },
  page: { padding: 20, paddingBottom: 40, maxWidth: 640, width: "100%", alignSelf: "center" },
  top: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 20 },
  eyebrow: { color: C.olive, fontSize: 9, fontWeight: "800", letterSpacing: 1.2 },
  title: { color: C.ink, fontSize: 27, fontWeight: "800" },
  intro: { color: C.muted, fontSize: 11, lineHeight: 18, marginTop: 7, marginBottom: 12 },
  card: { backgroundColor: C.card, borderWidth: 1, borderColor: C.line, borderRadius: 7, padding: 14, marginTop: 9 },
  name: { color: C.olive, fontSize: 11, fontWeight: "800" },
  detail: { color: C.muted, fontSize: 10, lineHeight: 16, marginTop: 6 },
  imageCard: { backgroundColor: C.card, borderWidth: 1, borderColor: C.line, borderRadius: 7, padding: 12, marginTop: 16 },
  imageTitle: { color: C.ink, fontSize: 13, fontWeight: "900" },
  imageDescription: { color: C.muted, fontSize: 10, lineHeight: 16, marginTop: 4, marginBottom: 9 },
  referenceImage: { alignSelf: "center", backgroundColor: "#FFFFFF", borderRadius: 4, flexGrow: 0, flexShrink: 0 },
  note: { backgroundColor: "#E9E4D5", padding: 12, borderRadius: 6, marginTop: 14 },
  noteText: { color: C.muted, fontSize: 10, lineHeight: 16 },
  videoSection: { marginTop: 18 },
  videoTitle: { color: C.ink, fontSize: 18, fontWeight: "900" },
  videoIntro: { color: C.muted, fontSize: 10, lineHeight: 16, marginTop: 5, marginBottom: 4 },
  videoCard: { backgroundColor: C.olive, borderRadius: 7, padding: 14, marginTop: 9 },
  videoName: { color: C.paper, fontSize: 12, lineHeight: 18, fontWeight: "900" },
  videoDetail: { color: "#E6E7DA", fontSize: 10, lineHeight: 16, marginTop: 6 },
});
