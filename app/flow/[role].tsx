import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { AppText as Text } from "@/components/app-text";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  APPROACH_QUESTIONS,
  getFlowSections,
  NINE_LINE,
  PRE_MISSION_EQUIPMENT_NOTICE,
} from "@/data/flow";
import type { FlowSection } from "@/data/flow";
import { ROLE_NAMES, type LearnerRole } from "@/data/topics";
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
  amber: "#986A31",
  warning: "#F0E2D0",
};
const CRITICAL_ERRORS: Record<string, string[]> = {
  M: ["未及時辨識或處理大量出血；既有處置後未重新觀察。"],
  "A-airway": ["未持續觀察呼吸道徵象與呼吸變化。"],
  R: ["未留意胸部傷勢、呼吸狀況或左右起伏變化。"],
  C: ["移動後未重新觀察傷患狀況及已採取照護。"],
  H: ["未注意保暖或頭部傷勢。"],
  evacuation: ["交接遺漏已知傷情、已採取照護或重要變化。"],
};
function isComplete(section: FlowSection, checked: Record<string, boolean[]>) {
  const state = checked[section.id] ?? [];
  return (
    section.items.length > 0 && section.items.every((_, i) => Boolean(state[i]))
  );
}
export default function CasualtyFlowScreen() {
  const params = useLocalSearchParams<{
    role?: string;
    section?: string;
    view?: string;
  }>();
  const role: LearnerRole = params.role === "CMC" ? "CMC" : "CLS";
  const allMode = params.view === "all";
  const sections = getFlowSections(role).filter(
    (s) => allMode || s.id !== "before-approach",
  );
  const requestedIndex = params.section
    ? sections.findIndex((s) => s.id === params.section)
    : 0;
  const [started, setStarted] = useState(allMode || Boolean(params.section));
  const [currentIndex, setCurrentIndex] = useState(Math.max(0, requestedIndex));
  const [checked, setChecked] = useState<Record<string, boolean[]>>({});
  const current =
    sections[Math.min(currentIndex, Math.max(0, sections.length - 1))];
  const previousCurrent = sections[currentIndex - 1];
  const currentLocked = Boolean(
    currentIndex > 0 &&
    previousCurrent &&
    !isComplete(previousCurrent, checked),
  );
  const toggleItem = (section: FlowSection, index: number) =>
    setChecked((old) => {
      const values = [
        ...(old[section.id] ?? Array(section.items.length).fill(false)),
      ];
      values[index] = !values[index];
      const next = { ...old, [section.id]: values };
      if (!isComplete(section, next)) {
        const sectionIndex = sections.findIndex(
          (candidate) => candidate.id === section.id,
        );
        for (const laterSection of sections.slice(sectionIndex + 1))
          delete next[laterSection.id];
      }
      return next;
    });
  const toggleAllItems = (section: FlowSection) =>
    setChecked((old) => {
      const wasComplete = isComplete(section, old);
      const next = {
        ...old,
        [section.id]: Array(section.items.length).fill(!wasComplete),
      };
      if (wasComplete) {
        const sectionIndex = sections.findIndex(
          (candidate) => candidate.id === section.id,
        );
        for (const laterSection of sections.slice(sectionIndex + 1))
          delete next[laterSection.id];
      }
      return next;
    });
  const begin = () => {
    setStarted(true);
    setCurrentIndex(0);
  };
  const line345 = NINE_LINE.filter((line) => [3, 4, 5].includes(line.number));

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.page}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.navRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.back}>
            <Text style={styles.backText}>← 返回</Text>
          </TouchableOpacity>
          <QuickJump role={role} />
        </View>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>
            TCCC 教學 · {role}｜{ROLE_NAMES[role]}
          </Text>
          <Text style={styles.title}>
            {allMode
              ? `${ROLE_NAMES[role]} 全流程`
              : `${ROLE_NAMES[role]} 學習流程`}
          </Text>
          <Text style={styles.subtitle}>
            {allMode
              ? "完整流程一次展開瀏覽，不需勾選。"
              : "依序完成每一段流程項目。"}
          </Text>
        </View>
        <View style={styles.equipmentNotice}>
          <Text style={styles.equipmentNoticeText}>
            {PRE_MISSION_EQUIPMENT_NOTICE}
          </Text>
        </View>
        {!started ? (
          <View style={styles.confirmCard}>
            <Text style={styles.confirmEyebrow}>BEFORE APPROACH</Text>
            <Text style={styles.confirmTitle}>接近傷患前，先確認三句話</Text>
            <Text style={styles.confirmIntro}>
              逐句確認，完成後進入後續流程。
            </Text>
            {APPROACH_QUESTIONS.map((question, index) => (
              <View key={question} style={styles.questionRow}>
                <Text style={styles.questionNumber}>0{index + 1}</Text>
                <Text style={styles.question}>{question}</Text>
              </View>
            ))}
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={begin}
              accessibilityRole="button"
            >
              <Text style={styles.primaryText}>開始 {role} 流程　→</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <View style={styles.warning}>
              <Text style={styles.warningTitle}>課程複習提示</Text>
              <Text style={styles.warningText}>
                課程複習請結合現場情境、團隊協調與已完成訓練；所有內容以傷患安全及實際觀察為核心。
              </Text>
            </View>
            {allMode ? (
              sections.map((section, index) => (
                <FlowCard
                  key={section.id}
                  section={section}
                  index={index}
                  checked={[]}
                  complete={false}
                  disabled={false}
                  readOnly
                  onToggle={() => undefined}
                  onCheckAll={() => undefined}
                  line345={line345}
                />
              ))
            ) : current ? (
              <>
                <View style={styles.progress}>
                  <Text style={styles.progressText}>
                    流程段落 {String(currentIndex + 1).padStart(2, "0")} /{" "}
                    {String(sections.length).padStart(2, "0")}
                  </Text>
                  <View style={styles.progressTrack}>
                    <View
                      style={[
                        styles.progressFill,
                        {
                          width: `${Math.round(((currentIndex + 1) / sections.length) * 100)}%`,
                        },
                      ]}
                    />
                  </View>
                </View>
                <FlowCard
                  section={current}
                  index={currentIndex}
                  checked={checked[current.id] ?? []}
                  complete={isComplete(current, checked)}
                  disabled={currentLocked}
                  onToggle={(itemIndex) => toggleItem(current, itemIndex)}
                  onCheckAll={() => toggleAllItems(current)}
                  line345={line345}
                />
                <View style={styles.stepNav}>
                  <TouchableOpacity
                    style={[
                      styles.stepButton,
                      currentIndex === 0 && styles.stepDisabled,
                    ]}
                    disabled={currentIndex === 0}
                    onPress={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  >
                    <Text style={styles.stepText}>← 上一段</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.stepButton,
                      styles.nextButton,
                      !isComplete(current, checked) && styles.stepDisabled,
                    ]}
                    disabled={!isComplete(current, checked)}
                    onPress={() =>
                      setCurrentIndex((i) =>
                        Math.min(sections.length - 1, i + 1),
                      )
                    }
                  >
                    <Text style={[styles.stepText, styles.nextText]}>
                      {currentIndex === sections.length - 1
                        ? "已到最後一段"
                        : "下一段 →"}
                    </Text>
                  </TouchableOpacity>
                </View>
                {!isComplete(current, checked) && (
                  <Text style={styles.hint}>
                    請先勾選本段所有項目，完成後會自動標記並開放下一段。
                  </Text>
                )}
                {currentIndex === sections.length - 1 &&
                  isComplete(current, checked) && (
                    <View style={styles.mistEnd}>
                      <Text style={styles.mistTitle}>流程結束交接</Text>
                      <Text style={styles.mistText}>
                        以中文 MIST
                        交接受傷機轉、傷勢、徵象／症狀及已採取處置。只提供已確認的資訊。
                      </Text>
                    </View>
                  )}
              </>
            ) : null}
            {allMode && (
              <View style={styles.mistEnd}>
                <Text style={styles.mistTitle}>流程結束交接</Text>
                <Text style={styles.mistText}>
                  以中文 MIST
                  交接受傷機轉、傷勢、徵象／症狀及已採取處置。只提供已確認的資訊。
                </Text>
              </View>
            )}
            <View style={styles.practiceCta}>
              <Text style={styles.practiceTitle}>流程複習完成？</Text>
              <Text style={styles.practiceDesc}>進入 {role} 情境小測驗。</Text>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={() =>
                  router.push({
                    pathname: "/practice",
                    params: { role },
                  } as never)
                }
              >
                <Text style={styles.primaryText}>開始情境小測驗　→</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
        <PageFooterNav />
      </ScrollView>
    </SafeAreaView>
  );
}
function FlowCard({
  section,
  index,
  checked,
  complete,
  disabled = false,
  readOnly = false,
  onToggle,
  onCheckAll,
  line345,
}: {
  section: FlowSection;
  index: number;
  checked: boolean[];
  complete: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  onToggle: (i: number) => void;
  onCheckAll: () => void;
  line345: typeof NINE_LINE;
}) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={[styles.sectionNum, complete && styles.sectionNumDone]}>
          <Text
            style={[
              styles.sectionNumText,
              complete && styles.sectionNumDoneText,
            ]}
          >
            {String(index + 1).padStart(2, "0")}
          </Text>
        </View>
        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>
            {section.title}
            {section.equipment && (
              <Text style={styles.sectionEquipment}>
                {" "}
                · 器材：{section.equipment}
              </Text>
            )}
          </Text>
          <Text style={styles.sectionSubtitle}>{section.subtitle}</Text>
        </View>
        {complete && <Text style={styles.autoDone}>✓ 已完成</Text>}
      </View>
      <View style={styles.sectionBody}>
        {disabled && !readOnly && (
          <Text style={styles.lockedHint}>請先完成前一段，才可勾選本段。</Text>
        )}
        {!readOnly && (
          <TouchableOpacity
            style={[styles.selectAll, disabled && styles.rowDisabled]}
            onPress={onCheckAll}
            disabled={disabled}
            accessibilityRole="button"
          >
            <View style={[styles.checkbox, complete && styles.checkboxDone]}>
              {complete && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.selectAllText}>
              {complete ? "取消全選" : "一鍵勾選本段全部項目"}
            </Text>
          </TouchableOpacity>
        )}
        {section.items.map((item, itemIndex) =>
          readOnly ? (
            <View key={`${section.id}-${itemIndex}`} style={styles.itemRow}>
              <Text style={styles.itemNumber}>
                {String(itemIndex + 1).padStart(2, "0")}
              </Text>
              <Text style={styles.itemText}>{item}</Text>
            </View>
          ) : (
            <TouchableOpacity
              key={`${section.id}-${itemIndex}`}
              style={[styles.itemRow, disabled && styles.rowDisabled]}
              onPress={() => onToggle(itemIndex)}
              disabled={disabled}
              accessibilityRole="checkbox"
              accessibilityState={{
                checked: Boolean(checked[itemIndex]),
                disabled,
              }}
            >
              <View
                style={[
                  styles.checkbox,
                  checked[itemIndex] && styles.checkboxDone,
                ]}
              >
                {checked[itemIndex] && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.itemNumber}>
                {String(itemIndex + 1).padStart(2, "0")}
              </Text>
              <Text
                style={[
                  styles.itemText,
                  checked[itemIndex] && styles.itemChecked,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ),
        )}
        {section.id === "report-post-h" && (
          <View style={styles.lineList}>
            <Text style={styles.lineLabel}>LINE 3、4、5</Text>
            {line345.map((line) => (
              <View key={line.number} style={styles.lineItem}>
                <Text style={styles.lineTitle}>
                  {line.number} · {line.zh}
                </Text>
                <Text style={styles.lineExample}>{line.example}</Text>
              </View>
            ))}
            <Text style={styles.mistTitle}>MIST 中文交接</Text>
            <Text style={styles.mistText}>
              受傷機轉 · 傷勢 · 徵象／症狀 · 已採取處置
            </Text>
          </View>
        )}
        {CRITICAL_ERRORS[section.id]?.map((message) => (
          <View key={message} style={styles.criticalBox}>
            <Text style={styles.criticalLabel}>重要錯誤提醒</Text>
            <Text style={styles.criticalText}>{message}</Text>
          </View>
        ))}
        {section.caution && (
          <View style={styles.caution}>
            <Text style={styles.cautionText}>{section.caution}</Text>
          </View>
        )}
        {!readOnly && (
          <View style={styles.doneRow}>
            <View style={[styles.checkbox, complete && styles.checkboxDone]}>
              {complete && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.doneText}>
              {complete ? "此段已完成" : "全部項目勾選後自動完成此段"}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.paper },
  page: {
    paddingHorizontal: 18,
    paddingTop: 7,
    paddingBottom: 36,
    maxWidth: 660,
    width: "100%",
    alignSelf: "center",
  },
  navRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  back: { paddingVertical: 10 },
  backText: { color: C.olive, fontSize: 11, fontWeight: "800" },
  header: { paddingTop: 17, paddingBottom: 14 },
  eyebrow: {
    color: C.olive,
    fontWeight: "900",
    fontSize: 9,
    letterSpacing: 1.2,
  },
  title: { color: C.ink, fontSize: 26, fontWeight: "900", marginTop: 8 },
  subtitle: { color: C.muted, fontSize: 10, marginTop: 5 },
  equipmentNotice: {
    backgroundColor: C.warning,
    borderLeftColor: C.olive,
    borderLeftWidth: 4,
    borderRadius: 5,
    padding: 11,
    marginBottom: 12,
  },
  equipmentNoticeText: {
    color: C.ink,
    fontSize: 12,
    lineHeight: 19,
    fontWeight: "800",
  },
  confirmCard: {
    backgroundColor: C.card,
    borderColor: C.line,
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
  },
  confirmEyebrow: {
    color: C.olive,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1.3,
  },
  confirmTitle: { color: C.ink, fontWeight: "900", fontSize: 18, marginTop: 8 },
  confirmIntro: {
    color: C.muted,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 6,
    marginBottom: 6,
  },
  questionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    borderTopColor: C.pale,
    borderTopWidth: 1,
  },
  questionNumber: { color: C.olive, fontSize: 10, fontWeight: "900" },
  question: {
    flex: 1,
    color: C.ink,
    fontSize: 13,
    fontWeight: "800",
    lineHeight: 20,
  },
  primaryButton: {
    marginTop: 12,
    backgroundColor: C.olive,
    borderRadius: 5,
    padding: 13,
    alignItems: "center",
  },
  primaryText: { color: C.paper, fontWeight: "900", fontSize: 11 },
  warning: {
    backgroundColor: C.warning,
    borderLeftColor: C.amber,
    borderLeftWidth: 4,
    borderRadius: 5,
    padding: 12,
    marginBottom: 12,
  },
  warningTitle: { color: C.ink, fontWeight: "900", fontSize: 10 },
  warningText: { color: "#5F594C", fontSize: 9, lineHeight: 15, marginTop: 4 },
  progress: { marginBottom: 9 },
  progressText: {
    color: C.olive,
    fontSize: 9,
    fontWeight: "800",
    marginBottom: 6,
  },
  progressTrack: { height: 4, backgroundColor: C.line, borderRadius: 3 },
  progressFill: { height: 4, backgroundColor: C.olive, borderRadius: 3 },
  section: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 7,
    marginBottom: 9,
    overflow: "hidden",
  },
  sectionHeader: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  sectionNum: {
    width: 32,
    height: 33,
    backgroundColor: C.pale,
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  sectionNumDone: { backgroundColor: C.olive },
  sectionNumText: { color: C.olive, fontSize: 10, fontWeight: "900" },
  sectionNumDoneText: { color: C.paper },
  sectionHeading: { flex: 1 },
  sectionTitle: { color: C.ink, fontSize: 12, fontWeight: "900" },
  sectionEquipment: { color: C.olive, fontSize: 9, fontWeight: "800" },
  sectionSubtitle: { color: C.muted, fontSize: 8, marginTop: 3 },
  autoDone: { color: C.olive, fontSize: 8, fontWeight: "900", marginLeft: 5 },
  sectionBody: {
    borderTopWidth: 1,
    borderTopColor: C.pale,
    paddingHorizontal: 11,
    paddingBottom: 10,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 9,
    gap: 9,
  },
  rowDisabled: { opacity: 0.48 },
  lockedHint: {
    color: C.amber,
    fontSize: 8,
    fontWeight: "800",
    paddingVertical: 7,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: C.olive,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 1,
  },
  checkboxDone: { backgroundColor: C.olive },
  checkmark: { color: C.paper, fontSize: 11, fontWeight: "900" },
  itemNumber: {
    width: 18,
    color: C.olive,
    fontSize: 8,
    fontWeight: "900",
    paddingTop: 4,
  },
  itemText: { flex: 1, color: "#484A40", fontSize: 12, lineHeight: 19 },
  itemChecked: { color: C.muted },
  doneRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 6,
    paddingTop: 9,
    borderTopWidth: 1,
    borderTopColor: C.pale,
  },
  doneText: { color: C.olive, fontSize: 9, fontWeight: "800" },
  selectAll: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: C.pale,
    marginBottom: 3,
  },
  selectAllText: { color: C.olive, fontSize: 9, fontWeight: "900" },
  criticalBox: {
    marginTop: 6,
    padding: 8,
    backgroundColor: "#FDECEC",
    borderRadius: 4,
    borderLeftColor: "#B42318",
    borderLeftWidth: 3,
  },
  criticalLabel: { color: "#B42318", fontSize: 8, fontWeight: "900" },
  criticalText: {
    color: "#B42318",
    fontSize: 9,
    lineHeight: 14,
    fontWeight: "700",
    marginTop: 3,
  },
  caution: {
    backgroundColor: "#F4F0E6",
    padding: 9,
    borderRadius: 4,
    marginTop: 6,
  },
  cautionText: {
    color: C.amber,
    fontSize: 8,
    lineHeight: 14,
    fontWeight: "600",
  },
  lineList: {
    backgroundColor: C.pale,
    padding: 10,
    borderRadius: 5,
    marginTop: 6,
  },
  lineLabel: {
    color: C.olive,
    fontWeight: "900",
    fontSize: 9,
    marginBottom: 5,
  },
  lineItem: { paddingVertical: 5, borderTopWidth: 1, borderTopColor: C.line },
  lineTitle: { color: C.ink, fontWeight: "800", fontSize: 9 },
  lineExample: { color: C.muted, fontSize: 8, lineHeight: 13, marginTop: 2 },
  mistTitle: { color: C.ink, fontSize: 9, fontWeight: "900", marginTop: 8 },
  mistText: { color: C.muted, fontSize: 8, lineHeight: 14, marginTop: 4 },
  stepNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
    marginTop: 3,
  },
  stepButton: {
    flex: 1,
    padding: 11,
    alignItems: "center",
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 5,
    backgroundColor: C.card,
  },
  nextButton: { backgroundColor: C.olive, borderColor: C.olive },
  stepDisabled: { opacity: 0.45 },
  stepText: { color: C.olive, fontSize: 9, fontWeight: "900" },
  nextText: { color: C.paper },
  hint: {
    color: C.muted,
    fontSize: 8,
    lineHeight: 13,
    textAlign: "center",
    marginTop: 7,
  },
  mistEnd: {
    backgroundColor: C.pale,
    padding: 12,
    borderRadius: 5,
    marginTop: 12,
  },
  practiceCta: {
    marginTop: 13,
    padding: 13,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 6,
  },
  practiceTitle: { color: C.ink, fontWeight: "900", fontSize: 12 },
  practiceDesc: { color: C.muted, fontSize: 9, marginTop: 4 },
});
