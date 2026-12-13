import { Link } from "expo-router";
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppText as Text } from "@/components/app-text";
import { QuickJump } from "@/components/quick-jump";
import { PageFooterNav } from "@/components/page-footer-nav";
import { ROLE_NAMES } from "@/data/topics";
const C = {
  paper: "#F1EBDD",
  card: "#FCFBF7",
  ink: "#252B22",
  muted: "#747466",
  olive: "#48533A",
  line: "#DCD6C7",
};
export default function BeginnerScreen() {
  return (
    <SafeAreaView style={s.safe} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={s.page}>
        <View style={s.top}>
          <Text style={s.eyebrow}>BEGINNER PATH</Text>
          <QuickJump />
        </View>
        <Text style={s.title}>初學者專區</Text>
        <Text style={s.intro}>選擇學習角色，開始依序熟悉課程流程。</Text>
        <Link href="/asm" asChild>
          <Pressable style={s.card}>
            <Text style={s.number}>01　ASM</Text>
            <Text style={s.action}>單兵戰傷救護　→</Text>
            <Text style={s.cardHint}>七頁入門重點：五大救命術與 MARCH 教材入口</Text>
          </Pressable>
        </Link>
        {(["CLS", "CMC"] as const).map((role, i) => (
          <Link
            key={role}
            href={{ pathname: "/flow/[role]", params: { role } } as never}
            asChild
          >
            <Pressable style={s.card}>
              <Text style={s.number}>
                0{i + 2}　{role}
              </Text>
              <Text style={s.action}>
                {ROLE_NAMES[role]}
                {role === "CMC" ? "（建置中，不準確）" : ""}
                　→
              </Text>
            </Pressable>
          </Link>
        ))}
        <PageFooterNav />
      </ScrollView>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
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
  intro: {
    color: C.muted,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 8,
    marginBottom: 17,
  },
  card: {
    backgroundColor: C.card,
    borderColor: C.line,
    borderWidth: 1,
    borderRadius: 7,
    padding: 16,
    marginTop: 10,
  },
  number: { color: C.olive, fontSize: 10, fontWeight: "900" },
  action: { color: C.ink, fontSize: 15, fontWeight: "900", marginTop: 12 },
  cardHint: { color: C.muted, fontSize: 10, lineHeight: 16, marginTop: 7 },
});
