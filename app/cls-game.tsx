import { createElement } from "react";
import { Linking, Platform, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppText as Text } from "@/components/app-text";
import { PageFooterNav } from "@/components/page-footer-nav";
import { QuickJump } from "@/components/quick-jump";

const SIMULATOR_PATH = "/tccc-cls-simulator.html";
const PUBLIC_SIMULATOR_URL = "https://tcccweb-37mh8h7e.manus.space/tccc-cls-simulator.html";

export default function ClsGameScreen() {
  if (Platform.OS === "web") {
    return createElement("iframe", {
      title: "TCCC CLS 戰術救護模擬器",
      src: SIMULATOR_PATH,
      style: {
        width: "100%",
        height: "100dvh",
        minHeight: 0,
        border: "0",
        display: "block",
        backgroundColor: "#030604",
        touchAction: "manipulation",
      },
      allow: "fullscreen",
    });
  }

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.top}>
          <Text style={styles.eyebrow}>CLS TRAINING SIMULATOR</Text>
          <QuickJump role="CLS" />
        </View>
        <Text style={styles.title}>TCCC CLS 戰術救護模擬器</Text>
        <Text style={styles.body}>
          這是由你提供的完整 HTML Canvas／SVG 模擬器。Web 版會直接載入原始遊戲；Android／iOS 可由下方按鈕在瀏覽器開啟同一份模擬器。
        </Text>
        <Pressable style={styles.button} onPress={() => Linking.openURL(PUBLIC_SIMULATOR_URL)}>
          <Text style={styles.buttonText}>開啟戰術救護模擬器　→</Text>
        </Pressable>
        <PageFooterNav />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F1EBDD" },
  page: { padding: 20, paddingBottom: 42, maxWidth: 700, width: "100%", alignSelf: "center" },
  top: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 22 },
  eyebrow: { color: "#48533A", fontSize: 9, fontWeight: "900", letterSpacing: 1.1 },
  title: { color: "#252B22", fontSize: 26, fontWeight: "900" },
  body: { color: "#747466", fontSize: 12, lineHeight: 20, marginTop: 10 },
  button: { backgroundColor: "#48533A", borderRadius: 7, padding: 14, alignItems: "center", marginTop: 18 },
  buttonText: { color: "#F1EBDD", fontSize: 11, fontWeight: "900" },
});
