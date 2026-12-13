import { router } from "expo-router";
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { AppText as Text } from "@/components/app-text";
import { SafeAreaView } from "react-native-safe-area-context";
import { ExternalLink } from "@/components/external-link";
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
const GOOGLE_FORM_URL = "https://forms.gle/Fo1VQWggoBGE9pao9";

export default function ReportScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.nav}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.back}
            accessibilityRole="button"
          >
            <Text style={styles.backText}>←　返回</Text>
          </TouchableOpacity>
          <QuickJump />
        </View>

        <Text style={styles.kicker}>提供意見 · FEEDBACK</Text>
        <Text style={styles.title}>提供意見</Text>
        <Text style={styles.intro}>
          請透過下方 Google 表單提供課程意見、內容修正建議或回報問題。點擊按鈕即可前往
          Google 表單，填寫與送出由 Google Forms 處理。
        </Text>

        <View style={styles.formCard}>
          <Text style={styles.formEyebrow}>GOOGLE FORMS</Text>
          <Text style={styles.formTitle}>填寫意見表單</Text>
          <Text style={styles.formDescription}>
            可在表單中填寫主題與回報內容；送出前請確認資料正確。
          </Text>
          <ExternalLink href={GOOGLE_FORM_URL} asChild>
            <Pressable style={styles.formButton} accessibilityRole="link">
              <Text style={styles.formButtonText}>開啟 Google 表單　↗</Text>
            </Pressable>
          </ExternalLink>
        </View>

        <View style={styles.privacy}>
          <Text style={styles.privacyTitle}>個資與敏感資訊提醒</Text>
          <Text style={styles.privacyText}>
            請勿在表單中填入傷患姓名、座標、電話或其他個人資料與敏感任務資訊。表單由
            Google 提供與處理。
          </Text>
        </View>
        <PageFooterNav />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.paper },
  page: {
    padding: 20,
    paddingBottom: 44,
    maxWidth: 640,
    width: "100%",
    alignSelf: "center",
  },
  nav: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 20,
  },
  back: { paddingVertical: 8 },
  backText: { color: C.olive, fontWeight: "700", fontSize: 11 },
  kicker: {
    color: C.olive,
    fontWeight: "800",
    fontSize: 8,
    letterSpacing: 1.2,
  },
  title: { color: C.ink, fontWeight: "800", fontSize: 28, marginTop: 8 },
  intro: {
    color: C.muted,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 7,
    marginBottom: 18,
  },
  formCard: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 8,
    padding: 18,
  },
  formEyebrow: {
    color: C.olive,
    fontWeight: "900",
    fontSize: 9,
    letterSpacing: 1.4,
  },
  formTitle: { color: C.ink, fontWeight: "800", fontSize: 18, marginTop: 8 },
  formDescription: {
    color: C.muted,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 6,
  },
  formButton: {
    backgroundColor: C.olive,
    alignItems: "center",
    padding: 14,
    borderRadius: 6,
    marginTop: 16,
  },
  formButtonText: { color: C.paper, fontSize: 11, fontWeight: "800" },
  privacy: {
    backgroundColor: C.pale,
    padding: 13,
    borderRadius: 6,
    marginTop: 18,
  },
  privacyTitle: { color: C.ink, fontWeight: "800", fontSize: 10 },
  privacyText: { color: "#615D52", fontSize: 10, lineHeight: 17, marginTop: 5 },
});
