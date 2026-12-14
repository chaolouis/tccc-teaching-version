import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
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

const C = {
  paper: "#F1EBDD",
  card: "#FCFBF7",
  ink: "#252B22",
  muted: "#747466",
  olive: "#48533A",
  line: "#DCD6C7",
  pale: "#E8E4D7",
};
export default function AllFlowScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.top}>
          <Text style={styles.eyebrow}>COURSE PATH · COMPLETE FLOW</Text>
          <QuickJump />
        </View>
        <Text style={styles.title}>結訓後複訓專區</Text>
        <Text style={styles.intro}>選擇 ASM、CLS 或 CMC，檢視對應複訓內容。</Text>
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/asm" as never)}
          accessibilityRole="button"
        >
          <Text style={styles.number}>03　ASM · 單兵戰傷救護</Text>
          <Text style={styles.action}>複習 ASM 七頁與 MARCH 流程　→</Text>
        </TouchableOpacity>
        {(["CLS", "CMC"] as const).map((role, i) => (
          <TouchableOpacity
            key={role}
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/flow/[role]",
                params: { role, view: "all" },
              } as never)
            }
            accessibilityRole="button"
          >
            <Text style={styles.number}>
              0{i + 4}　{role} · {ROLE_NAMES[role]}
            </Text>
            <Text style={styles.action}>查看完整流程　→</Text>
          </TouchableOpacity>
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
    maxWidth: 640,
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
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  title: { color: C.ink, fontSize: 27, fontWeight: "800" },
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
  number: { color: C.olive, fontSize: 10, fontWeight: "800" },
  action: { color: C.ink, fontSize: 15, fontWeight: "800", marginTop: 12 },
});
