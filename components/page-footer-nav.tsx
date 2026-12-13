import { router } from "expo-router";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { AppText as Text } from "@/components/app-text";

const C = {
  card: "#FCFBF7",
  ink: "#252B22",
  olive: "#48533A",
  line: "#DCD6C7",
};

export function PageFooterNav({ showHome = true }: { showHome?: boolean }) {
  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/");
  };
  return (
    <View style={styles.row}>
      <TouchableOpacity
        style={styles.button}
        onPress={goBack}
        accessibilityRole="button"
      >
        <Text style={styles.text}>← 上一頁</Text>
      </TouchableOpacity>
      {showHome && (
        <TouchableOpacity
          style={[styles.button, styles.center]}
          onPress={() => router.replace("/")}
          accessibilityRole="button"
        >
          <Text style={styles.text}>首頁</Text>
        </TouchableOpacity>
      )}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/all-flow" as never)}
        accessibilityRole="button"
      >
        <Text style={styles.text}>結訓後複訓專區 →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 7,
    marginTop: 22,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: C.line,
  },
  button: {
    flex: 1,
    minHeight: 40,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: C.line,
    backgroundColor: C.card,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  center: { backgroundColor: C.olive, borderColor: C.olive },
  text: { color: C.ink, fontSize: 9, fontWeight: "800" },
});
