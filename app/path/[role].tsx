import { router, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet } from "react-native";
import { AppText as Text } from "@/components/app-text";
import { ROLE_NAMES, type LearnerRole } from "@/data/topics";

export default function LearningPathRedirect() {
  const params = useLocalSearchParams<{ role?: string }>();
  const role: LearnerRole = params.role === "CMC" ? "CMC" : "CLS";
  useEffect(() => {
    router.replace({ pathname: "/flow/[role]", params: { role } } as never);
  }, [role]);
  return (
    <SafeAreaView style={styles.safe}>
      <Text style={styles.text}>
        正在開啟 {role}｜{ROLE_NAMES[role]} 流程…
      </Text>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F1EBDD",
  },
  text: { color: "#48533A", fontSize: 12, fontWeight: "700" },
});
