import { useState } from "react";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { AppText as Text } from "@/components/app-text";
import { QuickJump } from "@/components/quick-jump";
import { PageFooterNav } from "@/components/page-footer-nav";
import { ROLE_NAMES } from "@/data/topics";
import {
  createQuizRound,
  type LearnerRole,
  type QuizQuestion,
} from "@/data/quiz";

const C = {
  paper: "#F1EBDD",
  card: "#FCFBF7",
  ink: "#252B22",
  muted: "#747466",
  olive: "#48533A",
  line: "#DCD6C7",
  pale: "#E8E4D7",
  green: "#177245",
  greenBg: "#E4F4EA",
  red: "#B42318",
  redBg: "#FDECEC",
};

export default function PracticeScreen() {
  const [role, setRole] = useState<LearnerRole | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [position, setPosition] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const question = questions[position];
  const answered = selected !== null;

  const startQuiz = (nextRole: LearnerRole) => {
    setRole(nextRole);
    setQuestions(createQuizRound(nextRole));
    setPosition(0);
    setSelected(null);
    setScore(0);
    setCompleted(false);
  };

  const changeRole = () => {
    setRole(null);
    setQuestions([]);
    setPosition(0);
    setSelected(null);
    setScore(0);
    setCompleted(false);
  };

  const choose = (index: number) => {
    if (answered || !question) return;
    setSelected(index);
    if (index === question.answer) setScore((value) => value + 1);
  };

  const next = () => {
    if (!answered || !question) return;
    if (position + 1 >= questions.length) {
      setCompleted(true);
      return;
    }
    setPosition((value) => value + 1);
    setSelected(null);
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.nav}>
          <TouchableOpacity
            style={styles.back}
            onPress={role ? changeRole : () => router.back()}
            accessibilityRole="button"
          >
            <Text style={styles.backText}>
              {role ? "←　更換角色" : "←　返回"}
            </Text>
          </TouchableOpacity>
          <QuickJump role={role ?? "CLS"} />
        </View>

        <Text style={styles.kicker}>TCCC 教學 · 情境小測驗</Text>
        <Text style={styles.title}>情境小測驗</Text>
        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            本練習為加深印象，一切以上課或教材為主；若有問題請洽教官。
          </Text>
        </View>

        {role === null && (
          <View>
            <Text style={styles.sub}>請先選擇練習身分。</Text>
            <TouchableOpacity
              style={styles.gameCard}
              onPress={() => router.push("/cls-game" as never)}
              accessibilityRole="button"
            >
              <Text style={styles.gameEyebrow}>NEW · CLS TEAM SIMULATION</Text>
              <Text style={styles.gameTitle}>CLS 三人戰場情境演練　→</Text>
              <Text style={styles.gameDescription}>
                傷患、治療者、協助者三人協作；只有收到指令後，協助者才會行動。
              </Text>
            </TouchableOpacity>
            <View style={styles.roleChoices}>
              <TouchableOpacity
                style={styles.roleCard}
                onPress={() => startQuiz("CLS")}
                accessibilityRole="button"
              >
                <Text style={styles.roleCode}>CLS</Text>
                <Text style={styles.roleDescription}>{ROLE_NAMES.CLS}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.roleCard}
                onPress={() => startQuiz("CMC")}
                accessibilityRole="button"
              >
                <Text style={styles.roleCode}>CMC</Text>
                <Text style={styles.roleDescription}>{ROLE_NAMES.CMC}</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {role !== null && !completed && question && (
          <View>
            <View style={styles.progressRow}>
              <Text style={styles.progress}>
                {role} ·　第 {position + 1} / {questions.length} 題
              </Text>
              <Text style={styles.score}>答對 {score}</Text>
            </View>
            <View style={styles.questionCard}>
              <Text style={styles.question}>{question.prompt}</Text>
            </View>
            <View style={styles.options}>
              {question.choices.map((choice, index) => {
                const isSelected = selected === index;
                const isAnswer = index === question.answer;
                const roleAccent = C.olive;
                const optionStyle =
                  answered && isAnswer
                    ? styles.correct
                    : answered && isSelected
                      ? styles.incorrect
                      : [
                          styles.option,
                          {
                            borderColor: roleAccent,
                            backgroundColor: "#F1F2E9",
                          },
                        ];
                const labelColor =
                  answered && isAnswer
                    ? C.green
                    : answered && isSelected
                      ? C.red
                      : roleAccent;
                return (
                  <TouchableOpacity
                    key={`${question.id}-${index}`}
                    disabled={answered}
                    onPress={() => choose(index)}
                    style={optionStyle}
                    accessibilityRole="button"
                  >
                    <View
                      style={[
                        styles.choiceNumber,
                        !answered && { borderColor: roleAccent },
                        answered && isAnswer && styles.choiceNumberCorrect,
                        answered &&
                          isSelected &&
                          !isAnswer &&
                          styles.choiceNumberWrong,
                      ]}
                    >
                      <Text
                        style={[styles.choiceNumberText, { color: labelColor }]}
                      >
                        {String.fromCharCode(65 + index)}
                      </Text>
                    </View>
                    <Text style={[styles.choiceText, { color: labelColor }]}>
                      {choice}
                    </Text>
                    {answered && isAnswer ? (
                      <Text style={styles.resultMark}>✓</Text>
                    ) : null}
                    {answered && isSelected && !isAnswer ? (
                      <Text style={styles.resultMark}>×</Text>
                    ) : null}
                  </TouchableOpacity>
                );
              })}
            </View>

            {answered && (
              <View
                style={[
                  styles.explanation,
                  selected === question.answer
                    ? styles.explanationCorrect
                    : styles.explanationWrong,
                ]}
              >
                <Text
                  style={[
                    styles.feedback,
                    { color: selected === question.answer ? C.green : C.red },
                  ]}
                >
                  {selected === question.answer
                    ? "答對了"
                    : `答錯了｜正確答案：${question.choices[question.answer]}`}
                </Text>
                <Text style={styles.explanationText}>
                  {question.explanation}
                </Text>
                {selected !== question.answer && (
                  <TouchableOpacity
                    style={styles.flowLink}
                    onPress={() =>
                      router.push({
                        pathname: "/flow/[role]",
                        params: { role, section: question.flowSection },
                      } as never)
                    }
                    accessibilityRole="button"
                  >
                    <Text style={styles.flowLinkText}>
                      跳轉到前面流程複習這一項　→
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            )}

            <TouchableOpacity
              style={[
                styles.nextButton,
                !answered && styles.nextButtonDisabled,
              ]}
              disabled={!answered}
              onPress={next}
              accessibilityRole="button"
            >
              <Text style={styles.nextButtonText}>
                {position + 1 === questions.length ? "完成本輪" : "下一題　→"}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {role !== null && completed && (
          <View style={styles.resultCard}>
            <Text style={styles.resultEyebrow}>
              {role}｜{ROLE_NAMES[role]} 情境小測驗完成
            </Text>
            <Text style={styles.resultTitle}>
              {score === questions.length ? "合格戰傷員" : "平時需好好複習"}
            </Text>
            <Text style={styles.resultText}>
              本輪答對 {score} / {questions.length} 題。
              {score === questions.length
                ? "表現良好，繼續保持。"
                : "加油，再練習一次會更熟悉。"}
            </Text>
            <Image
              source={
                score === questions.length
                  ? {
                      uri: "/manus-storage/public/async-images/lSl9hozv5SdhwLSwbebWya/image-1.webp",
                    }
                  : require("../assets/images/practice-missed-icon.png")
              }
              style={styles.resultImage}
              resizeMode="contain"
              accessibilityLabel={
                score === questions.length
                  ? "全對結果圖示"
                  : "有答錯題目的結果圖示"
              }
            />
            <TouchableOpacity
              style={styles.nextButton}
              onPress={() => startQuiz(role)}
              accessibilityRole="button"
            >
              <Text style={styles.nextButtonText}>重新抽題　→</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.changeRoleButton}
              onPress={changeRole}
              accessibilityRole="button"
            >
              <Text style={styles.changeRoleText}>更換角色</Text>
            </TouchableOpacity>
          </View>
        )}

        <TouchableOpacity
          style={styles.reportLink}
          onPress={() =>
            router.push({
              pathname: "/report",
              params: { role: role ?? "CLS" },
            } as never)
          }
        >
          <Text style={styles.reportLinkText}>發現內容問題？回報教官　→</Text>
        </TouchableOpacity>
        <Text style={styles.footer}>
          本練習用於課程內容回顧；實際授課與考核依正式課程安排。
        </Text>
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
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 20,
  },
  back: { paddingVertical: 8 },
  backText: { color: C.olive, fontWeight: "700", fontSize: 11 },
  kicker: {
    color: C.olive,
    fontSize: 8,
    letterSpacing: 1.3,
    fontWeight: "800",
  },
  title: { color: C.ink, fontSize: 28, fontWeight: "800", marginTop: 7 },
  sub: { color: C.muted, fontSize: 12, marginTop: 8 },
  gameCard: {
    backgroundColor: "#E4F4EA",
    borderColor: C.green,
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
    marginTop: 16,
  },
  gameEyebrow: { color: C.green, fontSize: 9, fontWeight: "900", letterSpacing: 1 },
  gameTitle: { color: C.ink, fontSize: 15, fontWeight: "900", marginTop: 8 },
  gameDescription: { color: C.muted, fontSize: 10, lineHeight: 16, marginTop: 6 },
  roleChoices: { gap: 12, marginTop: 20 },
  roleCard: {
    backgroundColor: C.card,
    borderColor: C.line,
    borderWidth: 1,
    borderRadius: 8,
    padding: 18,
  },
  roleCode: {
    color: C.olive,
    fontSize: 22,
    fontWeight: "900",
    letterSpacing: 1.2,
  },
  roleDescription: {
    color: C.ink,
    fontSize: 11,
    fontWeight: "700",
    marginTop: 8,
  },
  sourceNote: {
    backgroundColor: C.pale,
    borderRadius: 7,
    padding: 13,
    marginTop: 18,
  },
  sourceTitle: { color: C.olive, fontSize: 10, fontWeight: "800" },
  sourceText: { color: C.muted, fontSize: 10, lineHeight: 16, marginTop: 4 },
  sourceLink: { alignSelf: "flex-start", paddingVertical: 8 },
  sourceLinkText: {
    color: C.olive,
    fontSize: 10,
    fontWeight: "800",
    textDecorationLine: "underline",
  },
  progressRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 22,
    marginBottom: 8,
  },
  progress: { color: C.muted, fontSize: 10, fontWeight: "700" },
  score: { color: C.olive, fontSize: 10, fontWeight: "800" },
  notice: {
    backgroundColor: C.pale,
    borderLeftWidth: 3,
    borderLeftColor: C.olive,
    borderRadius: 5,
    padding: 11,
    marginTop: 10,
    marginBottom: 12,
  },
  noticeText: { color: C.ink, fontSize: 10, lineHeight: 16, fontWeight: "700" },
  questionCard: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 8,
    padding: 17,
  },
  question: { color: C.ink, fontWeight: "800", fontSize: 17, lineHeight: 25 },
  options: { gap: 9, marginTop: 12 },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 13,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: C.line,
    backgroundColor: C.card,
    minHeight: 54,
  },
  correct: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 13,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: C.green,
    backgroundColor: C.greenBg,
    minHeight: 54,
  },
  incorrect: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 13,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: C.red,
    backgroundColor: C.redBg,
    minHeight: 54,
  },
  choiceNumber: {
    width: 25,
    height: 25,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: C.line,
    alignItems: "center",
    justifyContent: "center",
  },
  choiceNumberCorrect: { borderColor: C.green },
  choiceNumberWrong: { borderColor: C.red },
  choiceNumberText: { fontSize: 10, fontWeight: "800" },
  choiceText: { flex: 1, fontSize: 11, lineHeight: 17, fontWeight: "600" },
  resultMark: { fontWeight: "900", fontSize: 17 },
  explanation: { marginTop: 12, borderRadius: 6, padding: 13 },
  explanationCorrect: { backgroundColor: C.greenBg },
  explanationWrong: { backgroundColor: C.redBg },
  feedback: { fontWeight: "900", fontSize: 12 },
  explanationText: { color: C.ink, fontSize: 10, lineHeight: 16, marginTop: 5 },
  flowLink: {
    backgroundColor: C.card,
    borderRadius: 5,
    padding: 10,
    marginTop: 10,
  },
  flowLinkText: {
    color: C.olive,
    fontWeight: "800",
    fontSize: 10,
    textDecorationLine: "underline",
  },
  nextButton: {
    backgroundColor: C.olive,
    padding: 14,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 15,
  },
  nextButtonDisabled: { opacity: 0.42 },
  nextButtonText: { color: C.paper, fontWeight: "800", fontSize: 11 },
  changeRoleButton: { padding: 14, alignItems: "center", marginTop: 4 },
  changeRoleText: {
    color: C.olive,
    fontWeight: "700",
    fontSize: 11,
    textDecorationLine: "underline",
  },
  resultCard: {
    backgroundColor: C.card,
    borderColor: C.line,
    borderWidth: 1,
    borderRadius: 8,
    padding: 18,
    marginTop: 20,
  },
  resultEyebrow: {
    color: C.olive,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },
  resultImage: {
    width: 144,
    height: 144,
    alignSelf: "center",
    marginTop: 14,
    marginBottom: 4,
    borderRadius: 8,
  },
  resultTitle: { color: C.ink, fontSize: 20, fontWeight: "900", marginTop: 9 },
  resultText: { color: C.muted, fontSize: 11, marginTop: 6 },
  reportLink: { alignItems: "center", marginTop: 17, padding: 9 },
  reportLinkText: {
    color: C.olive,
    textDecorationLine: "underline",
    fontWeight: "700",
    fontSize: 10,
  },
  footer: {
    color: C.muted,
    fontSize: 9,
    lineHeight: 15,
    textAlign: "center",
    marginTop: 14,
  },
});
