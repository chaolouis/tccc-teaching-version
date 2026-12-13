import { router } from "expo-router";
import { useState } from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { AppText as Text } from "@/components/app-text";

const C = {
  paper: "#F1EBDD",
  card: "#FCFBF7",
  ink: "#252B22",
  muted: "#747466",
  olive: "#48533A",
  line: "#DCD6C7",
  pale: "#E8E4D7",
};
const DESTINATIONS = [
  { title: "初學者專區", route: "/beginner" },
  { title: "結訓後複訓專區", route: "/all-flow" },
  { title: "情境小測驗專區", route: "/practice" },
  { title: "參考資料專區", route: "/references" },
  { title: "提供意見專區", route: "/report" },
] as const;

export function QuickJump(_props: { role?: string } = {}) {
  const [visible, setVisible] = useState(false);
  const go = (route: string) => {
    setVisible(false);
    router.push(route as never);
  };

  return (
    <>
      <TouchableOpacity
        style={styles.button}
        onPress={() => setVisible(true)}
        accessibilityRole="button"
        accessibilityLabel="開啟快速跳轉"
      >
        <Text style={styles.buttonText}>跳轉⌄</Text>
      </TouchableOpacity>
      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.scrim}>
          <View style={styles.sheet}>
            <View style={styles.header}>
              <View>
                <Text style={styles.kicker}>QUICK NAVIGATION</Text>
                <Text style={styles.title}>快速跳轉</Text>
              </View>
              <TouchableOpacity
                onPress={() => setVisible(false)}
                style={styles.close}
                accessibilityRole="button"
                accessibilityLabel="關閉"
              >
                <Text style={styles.closeText}>×</Text>
              </TouchableOpacity>
            </View>
            <ScrollView contentContainerStyle={styles.content}>
              <Text style={styles.group}>前往專區</Text>
              {DESTINATIONS.map((destination) => (
                <Row
                  key={destination.route}
                  title={destination.title}
                  onPress={() => go(destination.route)}
                />
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

function Row({ title, onPress }: { title: string; onPress: () => void }) {
  return (
    <TouchableOpacity
      style={styles.row}
      onPress={onPress}
      accessibilityRole="button"
    >
      <Text style={styles.rowText}>{title}</Text>
      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 32,
    paddingHorizontal: 11,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: C.line,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: C.card,
  },
  buttonText: { color: C.olive, fontSize: 10, fontWeight: "800" },
  scrim: {
    flex: 1,
    backgroundColor: "rgba(25,28,22,0.42)",
    justifyContent: "flex-end",
  },
  sheet: {
    maxHeight: "88%",
    backgroundColor: C.paper,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingTop: 18,
    paddingHorizontal: 18,
    paddingBottom: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 14,
  },
  kicker: {
    color: C.olive,
    fontWeight: "800",
    fontSize: 8,
    letterSpacing: 1.4,
  },
  title: { color: C.ink, fontWeight: "800", fontSize: 19, marginTop: 4 },
  close: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: C.pale,
    alignItems: "center",
    justifyContent: "center",
  },
  closeText: { color: C.olive, fontSize: 24, lineHeight: 27 },
  content: { paddingBottom: 14 },
  group: {
    color: C.muted,
    fontWeight: "800",
    fontSize: 9,
    letterSpacing: 1,
    marginTop: 12,
    marginBottom: 6,
  },
  row: {
    flexDirection: "row",
    minHeight: 43,
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomColor: C.line,
    borderBottomWidth: 1,
    paddingHorizontal: 4,
  },
  rowText: { flex: 1, color: C.ink, fontSize: 11, fontWeight: "700" },
  arrow: { color: C.olive, fontSize: 20, paddingLeft: 10 },
});
