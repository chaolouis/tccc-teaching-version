import {
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { AppText as Text } from "@/components/app-text";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";

import {
  getTopic,
  ROLE_INFO,
  ROLE_NAMES,
  TOPICS,
  type LearnerRole,
} from "@/data/topics";
import { getFlowSections } from "@/data/flow";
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
};

export default function TopicScreen() {
  const params = useLocalSearchParams<{ id?: string; role?: string }>();
  const role: LearnerRole = params.role === "CMC" ? "CMC" : "CLS";
  const topic = getTopic(String(params.id ?? ""));
  if (!topic) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.notFound}>
          <Text style={styles.title}>找不到這個主題</Text>
          <TouchableOpacity onPress={() => router.replace("/")}>
            <Text style={styles.link}>返回首頁</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const roleText = topic.cmc;
  const info = ROLE_INFO[role];
  const index = TOPICS.findIndex((item) => item.id === topic.id);
  const nextTopic = TOPICS[(index + 1) % TOPICS.length];
  const flowLink = FLOW_SECTION_BY_TOPIC[role][topic.id];
  const courseSection = getFlowSections(role).find(
    (section) => section.id === flowLink.id,
  );
  const flowSection = { ...flowLink, items: courseSection?.items ?? [] };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.page}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.navRow}>
          <TouchableOpacity
            style={styles.back}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="返回 MARCHPAWS 主題索引"
          >
            <Text style={styles.backArrow}>←</Text>
            <Text style={styles.backText}>{role} · MARCHPAWS INDEX</Text>
          </TouchableOpacity>
          <QuickJump role={role} />
        </View>

        <View style={styles.titleArea}>
          <View style={styles.letterBadge}>
            <Text style={styles.letter}>{topic.letter}</Text>
          </View>
          <Text style={styles.eyebrow}>
            {String(index + 1).padStart(2, "0")} / 09 · {role} LEARNING PATH
          </Text>
          <Text style={styles.title}>
            {role === "CLS" && topic.id === "pain"
              ? "Pain + Antibiotics"
              : topic.title}
          </Text>
          <Text style={styles.subtitle}>
            {role === "CLS" && topic.id === "pain"
              ? "疼痛與戰傷藥物包"
              : topic.subtitle}
          </Text>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{info.subtitle}</Text>
          </View>
        </View>

        <View style={styles.conceptCard}>
          <Text style={styles.sectionLabel}>THE CONCEPT</Text>
          <Text style={styles.conceptText}>{topic.summary}</Text>
        </View>

        <View style={styles.roleCard}>
          <View style={styles.roleCardHeader}>
            <Text style={styles.sectionLabel}>LEARNING FOCUS</Text>
            <View style={styles.rolePill}>
              <Text style={styles.rolePillText}>{role}</Text>
            </View>
          </View>
          <Text style={styles.roleTitle}>
            {role === "CLS"
              ? `CLS｜${ROLE_NAMES.CLS} 流程`
              : `CMC｜${ROLE_NAMES.CMC} 學習重點`}
          </Text>
          {role === "CLS" ? (
            flowSection.items.map((item, itemIndex) => (
              <View
                key={`${flowSection.id}-${itemIndex}`}
                style={styles.roleStepRow}
              >
                <Text style={styles.roleStepNumber}>
                  {String(itemIndex + 1).padStart(2, "0")}
                </Text>
                <Text style={styles.roleStepText}>{item}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.roleText}>{roleText}</Text>
          )}
        </View>

        <View style={styles.scopeCard}>
          <View style={styles.scopeIcon}>
            <Text style={styles.scopeIconText}>!</Text>
          </View>
          <View style={styles.scopeBody}>
            <Text style={styles.scopeTitle}>範圍與安全提示</Text>
            <Text style={styles.scopeText}>
              {topic.scope}{" "}
              {role === "CLS"
                ? "不可超出自身訓練與授權範圍。"
                : "CMC 亦須依個人資質與單位正式規範行動。"}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.flowCard}
          onPress={() =>
            router.push({
              pathname: "/flow/[role]",
              params: { role, section: flowSection.id },
            } as never)
          }
          accessibilityRole="button"
        >
          <Text style={styles.flowEyebrow}>OPEN RELATED FLOW</Text>
          <Text style={styles.flowTitle}>{flowSection.title}　→</Text>
          {role === "CMC" && (
            <Text style={styles.flowSummary}>{flowSection.summary}</Text>
          )}
        </TouchableOpacity>

        <View style={styles.bottomNav}>
          <View style={styles.bottomLabel}>
            <Text style={styles.bottomEyebrow}>NEXT IN THE INDEX</Text>
            <Text style={styles.bottomTitle}>
              {nextTopic.letter} · {nextTopic.title}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.nextButton}
            onPress={() =>
              router.replace({
                pathname: "/topic/[id]",
                params: { id: nextTopic.id, role },
              } as never)
            }
            accessibilityRole="button"
            accessibilityLabel={`下一個主題：${nextTopic.title}`}
          >
            <Text style={styles.nextArrow}>→</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.disclaimer}>
          僅供教育參考 · 不取代正式訓練或醫療判斷。
        </Text>
        <PageFooterNav />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.paper },
  page: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 42,
    maxWidth: 640,
    width: "100%",
    alignSelf: "center",
  },
  navRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  back: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    paddingVertical: 11,
  },
  backArrow: { color: C.olive, fontSize: 21 },
  backText: {
    color: C.olive,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.8,
  },
  titleArea: { paddingTop: 20, paddingBottom: 21 },
  letterBadge: {
    width: 49,
    height: 49,
    backgroundColor: C.olive,
    borderRadius: 7,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  letter: { color: C.paper, fontWeight: "800", fontSize: 26 },
  eyebrow: {
    color: C.muted,
    fontSize: 8,
    letterSpacing: 1.5,
    fontWeight: "800",
  },
  title: {
    color: C.ink,
    fontSize: 27,
    lineHeight: 34,
    fontWeight: "800",
    letterSpacing: -0.6,
    marginTop: 8,
  },
  subtitle: { color: C.olive, fontWeight: "700", fontSize: 14, marginTop: 5 },
  tag: {
    alignSelf: "flex-start",
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 4,
    backgroundColor: C.pale,
    marginTop: 13,
  },
  tagText: {
    color: C.olive,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.7,
  },
  conceptCard: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 7,
    padding: 15,
  },
  sectionLabel: {
    color: C.muted,
    fontSize: 8,
    letterSpacing: 1.4,
    fontWeight: "800",
  },
  conceptText: { color: C.ink, fontSize: 14, lineHeight: 23, marginTop: 9 },
  roleCard: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 7,
    padding: 15,
    marginTop: 11,
  },
  roleCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  rolePill: {
    backgroundColor: C.olive,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  rolePillText: {
    color: C.paper,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.8,
  },
  roleTitle: { color: C.ink, fontSize: 14, fontWeight: "800", marginTop: 11 },
  roleText: { color: "#56574D", fontSize: 12, lineHeight: 21, marginTop: 7 },
  roleStepRow: { flexDirection: "row", gap: 9, marginTop: 9 },
  roleStepNumber: {
    color: C.olive,
    fontSize: 10,
    lineHeight: 19,
    fontWeight: "800",
  },
  roleStepText: { color: "#56574D", flex: 1, fontSize: 12, lineHeight: 19 },
  scopeCard: {
    marginTop: 11,
    backgroundColor: "#E9E4D5",
    padding: 13,
    borderRadius: 6,
    flexDirection: "row",
    gap: 10,
  },
  scopeIcon: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: C.amber,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 1,
  },
  scopeIconText: { color: C.amber, fontSize: 10, fontWeight: "800" },
  scopeBody: { flex: 1 },
  scopeTitle: { color: C.ink, fontSize: 10, fontWeight: "800" },
  scopeText: { color: "#615D52", fontSize: 10, lineHeight: 17, marginTop: 4 },
  flowCard: {
    backgroundColor: C.pale,
    borderRadius: 6,
    padding: 13,
    marginTop: 11,
    borderLeftWidth: 3,
    borderLeftColor: C.olive,
  },
  flowEyebrow: {
    color: C.muted,
    fontSize: 8,
    letterSpacing: 1.2,
    fontWeight: "800",
  },
  flowTitle: { color: C.olive, fontSize: 12, fontWeight: "800", marginTop: 5 },
  flowSummary: { color: C.muted, fontSize: 10, lineHeight: 16, marginTop: 4 },
  sources: { marginTop: 22 },
  sourcesIntro: {
    color: C.muted,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 6,
    marginBottom: 4,
  },
  sourceRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
    gap: 10,
  },
  sourceMain: { flex: 1 },
  sourceTitle: {
    color: C.olive,
    fontSize: 10,
    fontWeight: "800",
    textDecorationLine: "underline",
  },
  sourceDetail: { color: C.muted, fontSize: 9, lineHeight: 15, marginTop: 4 },
  sourceArrow: { color: C.olive, fontSize: 16 },
  bottomNav: {
    marginTop: 21,
    padding: 12,
    borderRadius: 6,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.line,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  bottomLabel: { flex: 1 },
  bottomEyebrow: {
    color: C.muted,
    fontSize: 8,
    letterSpacing: 1.1,
    fontWeight: "800",
  },
  bottomTitle: { color: C.ink, fontSize: 11, fontWeight: "700", marginTop: 5 },
  nextButton: {
    width: 35,
    height: 35,
    backgroundColor: C.olive,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  nextArrow: { color: C.paper, fontSize: 17 },
  disclaimer: {
    color: C.muted,
    fontSize: 9,
    lineHeight: 15,
    textAlign: "center",
    marginTop: 15,
  },
  notFound: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 22,
  },
  link: { color: C.olive, marginTop: 12, textDecorationLine: "underline" },
});
const FLOW_SECTION_BY_TOPIC: Record<
  LearnerRole,
  Record<string, { id: string; title: string; summary: string }>
> = {
  CLS: {
    "massive-hemorrhage": {
      id: "M",
      title: "M · 大出血控制",
      summary: "查看出血評估、處置交接及紅字錯誤提醒。",
    },
    airway: {
      id: "A-airway",
      title: "A · 呼吸道",
      summary: "查看呼吸道評估與受訓範圍提示。",
    },
    respiration: {
      id: "R",
      title: "R · 呼吸",
      summary: "查看胸部傷勢評估與後續再評估。",
    },
    circulation: {
      id: "C",
      title: "C · 循環",
      summary: "查看意識、循環觀察及保暖提示。",
    },
    hypothermia: {
      id: "H",
      title: "H · 頭部評估",
      summary: "查看頭部傷勢、保暖與教官校閱提醒。",
    },
    pain: {
      id: "PA",
      title: "PA · 疼痛與戰傷藥物包",
      summary: "CLS 將疼痛與戰傷藥物包合併複習。",
    },
    antibiotics: {
      id: "PA",
      title: "PA · 疼痛與戰傷藥物包",
      summary: "CLS 將疼痛與戰傷藥物包合併複習。",
    },
    wounds: { id: "W", title: "W · 傷口", summary: "查看傷勢觀察及交接流程。" },
    splinting: {
      id: "S",
      title: "S · 固定",
      summary: "查看固定後重新評估流程。",
    },
  },
  CMC: {
    "massive-hemorrhage": {
      id: "M",
      title: "M · 大出血控制",
      summary: "查看出血評估與處置流程。",
    },
    airway: {
      id: "A-airway",
      title: "A · 呼吸道",
      summary: "查看呼吸道流程。",
    },
    respiration: {
      id: "R",
      title: "R · 呼吸",
      summary: "查看胸部傷勢與呼吸評估。",
    },
    circulation: { id: "C", title: "C · 循環", summary: "查看循環觀察流程。" },
    hypothermia: {
      id: "H",
      title: "H · 頭部評估",
      summary: "查看頭部傷勢與保暖流程。",
    },
    pain: { id: "P", title: "P · 疼痛", summary: "查看疼痛評估流程。" },
    antibiotics: {
      id: "A-antibiotics",
      title: "A · 抗生素",
      summary: "查看抗生素照護流程。",
    },
    wounds: { id: "W", title: "W · 傷口", summary: "查看傷口觀察及交接。" },
    splinting: {
      id: "S",
      title: "S · 固定",
      summary: "查看固定後重新評估流程。",
    },
  },
};
