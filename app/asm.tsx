import { router } from "expo-router";
import { useState } from "react";
import { Linking, Pressable, ScrollView, StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppText as Text } from "@/components/app-text";
import { PageFooterNav } from "@/components/page-footer-nav";
import { QuickJump } from "@/components/quick-jump";
import { ASM_LESSONS } from "@/data/asm";

const C = {
  paper: "#F1EBDD",
  card: "#FCFBF7",
  ink: "#252B22",
  muted: "#747466",
  olive: "#48533A",
  line: "#DCD6C7",
};

export default function AsmScreen() {
  const [index, setIndex] = useState(0);
  const lesson = ASM_LESSONS[index] ?? ASM_LESSONS[ASM_LESSONS.length - 1];
  const totalLessons = ASM_LESSONS.length;
  const isLast = index === ASM_LESSONS.length - 1;

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.top}>
          <View>
            <Text style={styles.eyebrow}>BEGINNER PATH · ASM</Text>
            <Text style={styles.title}>01. ASM</Text>
            <Text style={styles.subtitle}>單兵戰傷救護｜基礎＋詳細教材</Text>
          </View>
          <QuickJump />
        </View>

        <View style={styles.progressRow}>
          <Text style={styles.progress}>第 {lesson.number} 頁／共 {String(totalLessons).padStart(2, "0")} 頁</Text>
          <Text style={styles.progressHint}>依序閱讀</Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${((index + 1) / ASM_LESSONS.length) * 100}%` }]} />
        </View>

        <View style={styles.card}>
          <Text style={styles.number}>{lesson.number}</Text>
          <Text style={styles.lessonTitle}>{lesson.title}</Text>
          <Text style={styles.body}>
            {lesson.body || "請依下方按鈕開啟 DHA／Deployed Medicine 官方教材。"}
          </Text>
          {lesson.number === "02" && (
            <View style={styles.list}>
              {[
                "傷患快速評估",
                "止血帶使用",
                "止血敷料",
                "加壓式彈繃",
                "徒手暢通呼吸道",
              ].map((item) => (
                <Text key={item} style={styles.listItem}>• {item}</Text>
              ))}
            </View>
          )}
          <View style={styles.courseCard}>
            <Text style={styles.courseLabel}>{lesson.extraTitle}</Text>
            <Text style={styles.extraBody}>{lesson.extraBody}</Text>
            {lesson.extraBullets.map((item) => (
              <Text key={item} style={styles.extraBullet}>• {item}</Text>
            ))}
            {lesson.operationSteps && (
              <View style={styles.stepsBlock}>
                <Text style={styles.stepsTitle}>操作步驟</Text>
                {lesson.operationSteps.map((step, stepIndex) => (
                  <View key={step} style={styles.stepRow}>
                    <Text style={styles.stepNumber}>{stepIndex + 1}</Text>
                    <Text style={styles.stepText}>{step}</Text>
                  </View>
                ))}
              </View>
            )}
            {lesson.cautions && (
              <View style={styles.cautionBlock}>
                <Text style={styles.cautionTitle}>教官提醒</Text>
                {lesson.cautions.map((item) => (
                  <Text key={item} style={styles.cautionText}>• {item}</Text>
                ))}
              </View>
            )}
          </View>
          {lesson.link && (
            <Pressable
              style={styles.linkButton}
              onPress={() => {
                void Linking.openURL(lesson.link!).catch(() => undefined);
              }}
              accessibilityRole="link"
            >
              <Text style={styles.linkText}>
                開啟 DHA／Deployed Medicine ASM 官方教材 ↗
              </Text>
            </Pressable>
          )}
        </View>

        <View style={styles.notice}>
          <Text style={styles.noticeText}>本頁為訓練重點摘要；實際課程內容、操作順序與判斷方式以上課教官及最新正式教材為準。</Text>
        </View>

        <View style={styles.controls}>
          <Pressable
            style={[styles.controlButton, index === 0 && styles.disabled]}
            disabled={index === 0}
            onPress={() => setIndex((value) => Math.max(0, value - 1))}
          >
            <Text style={styles.controlText}>‹ 上一頁</Text>
          </Pressable>
          {!isLast ? (
            <Pressable style={[styles.controlButton, styles.nextButton]} onPress={() => setIndex((value) => Math.min(ASM_LESSONS.length - 1, value + 1))}>
              <Text style={styles.nextText}>下一頁 ›</Text>
            </Pressable>
          ) : (
            <Pressable
              style={[styles.controlButton, styles.nextButton]}
              onPress={() => router.push("/beginner")}
              accessibilityRole="button"
            >
              <Text style={styles.nextText}>返回初學者專區</Text>
            </Pressable>
          )}
        </View>
        <PageFooterNav />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.paper },
  page: { padding: 20, paddingBottom: 40, maxWidth: 660, width: "100%", alignSelf: "center" },
  top: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 },
  eyebrow: { color: C.olive, fontSize: 9, fontWeight: "900", letterSpacing: 1.2 },
  title: { color: C.ink, fontSize: 28, fontWeight: "900", marginTop: 6 },
  subtitle: { color: C.olive, fontSize: 15, fontWeight: "800", marginTop: 4 },
  progressRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  progress: { color: C.olive, fontSize: 11, fontWeight: "900" },
  progressHint: { color: C.muted, fontSize: 10 },
  progressTrack: { height: 7, backgroundColor: C.line, borderRadius: 8, marginTop: 8, overflow: "hidden" },
  progressFill: { height: "100%", backgroundColor: C.olive },
  card: { backgroundColor: C.card, borderWidth: 1, borderColor: C.line, borderRadius: 8, padding: 18, marginTop: 18, minHeight: 270 },
  number: { color: C.olive, fontSize: 12, fontWeight: "900" },
  lessonTitle: { color: C.ink, fontSize: 24, lineHeight: 32, fontWeight: "900", marginTop: 13 },
  body: { color: C.ink, fontSize: 17, lineHeight: 29, marginTop: 18 },
  list: { marginTop: 12, gap: 7 },
  listItem: { color: C.ink, fontSize: 16, lineHeight: 25, fontWeight: "700" },
  courseCard: { backgroundColor: "#E9E4D5", borderRadius: 6, padding: 13, marginTop: 20 },
  courseLabel: { color: C.olive, fontSize: 11, fontWeight: "900", letterSpacing: 0.4 },
  extraBody: { color: C.ink, fontSize: 13, lineHeight: 21, marginTop: 7 },
  extraBullet: { color: C.ink, fontSize: 13, lineHeight: 20, marginTop: 5 },
  stepsBlock: { marginTop: 15, borderTopWidth: 1, borderTopColor: C.line, paddingTop: 11 },
  stepsTitle: { color: C.olive, fontSize: 11, fontWeight: "900", marginBottom: 7 },
  stepRow: { flexDirection: "row", alignItems: "flex-start", gap: 8, marginTop: 6 },
  stepNumber: { color: C.paper, backgroundColor: C.olive, width: 20, height: 20, borderRadius: 10, textAlign: "center", lineHeight: 20, fontSize: 10, fontWeight: "900" },
  stepText: { color: C.ink, flex: 1, fontSize: 13, lineHeight: 20 },
  cautionBlock: { marginTop: 14, padding: 10, backgroundColor: "#F4E1D5", borderRadius: 5 },
  cautionTitle: { color: "#8B3E2F", fontSize: 10, fontWeight: "900" },
  cautionText: { color: "#6F4037", fontSize: 11, lineHeight: 17, marginTop: 4 },
  courseSource: { color: C.muted, fontSize: 9, lineHeight: 15, marginTop: 9 },
  linkButton: { backgroundColor: C.olive, borderRadius: 6, padding: 13, marginTop: 22 },
  linkText: { color: C.paper, fontSize: 12, fontWeight: "900", textAlign: "center" },
  notice: { backgroundColor: "#E9E4D5", borderRadius: 6, padding: 13, marginTop: 13 },
  noticeText: { color: "#615D52", fontSize: 11, lineHeight: 18 },
  controls: { flexDirection: "row", justifyContent: "space-between", gap: 10, marginTop: 16 },
  controlButton: { flex: 1, borderWidth: 1, borderColor: C.line, backgroundColor: C.card, borderRadius: 6, paddingVertical: 13, alignItems: "center" },
  nextButton: { backgroundColor: C.olive, borderColor: C.olive },
  disabled: { opacity: 0.4 },
  controlText: { color: C.ink, fontSize: 12, fontWeight: "900" },
  nextText: { color: C.paper, fontSize: 12, fontWeight: "900" },
});
