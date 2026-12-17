import { useEffect, useMemo, useState } from "react";
import { router } from "expo-router";
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppText as Text } from "@/components/app-text";
import { PageFooterNav } from "@/components/page-footer-nav";
import { QuickJump } from "@/components/quick-jump";
import { assistantCanAct, canApplyTourniquetUnderFire, canCompleteEvacuationHandoff, canCompleteHandoff, canControlBleeding } from "@/data/cls-game";

type GameStatus = "ready" | "playing" | "won" | "lost";
type BleedingLevel = "controlled" | "severe" | "critical";
type ActionLog = { actor: "治療者" | "協助者" | "戰場事件" | "系統"; text: string; tone?: "good" | "bad" | "warning" };

type Point = { x: number; y: number };

const C = {
  sky: "#172A2D",
  asphalt: "#3B4C4B",
  asphalt2: "#465A56",
  grass: "#536B4C",
  grass2: "#69815A",
  water: "#24566A",
  sand: "#B29B6D",
  yellow: "#F8D72F",
  ink: "#1C2826",
  paper: "#F5F0DF",
  white: "#FFFFFF",
  red: "#E6493E",
  redDark: "#9D2D2C",
  green: "#49B66D",
  orange: "#F08A37",
  blue: "#61B5D6",
  line: "#D9D0BC",
  muted: "#83928B",
};

const INITIAL_LOG: ActionLog[] = [
  { actor: "系統", text: "戰場警報：掩蔽區外發現傷患，右大腿疑似危及生命的大出血。", tone: "warning" },
  { actor: "系統", text: "協助者已就位，等待治療者下達明確指令。" },
];

function Avatar({ kind, label, point, active }: { kind: "casualty" | "medic" | "assistant" | "enemy"; label: string; point: Point; active?: boolean }) {
  const color = kind === "casualty" ? C.red : kind === "medic" ? C.blue : kind === "assistant" ? C.orange : C.redDark;
  return (
    <View style={[styles.avatarWrap, { left: `${point.x}%`, top: `${point.y}%` }]}>
      <View style={[styles.avatarRing, { borderColor: active ? C.yellow : "transparent" }]}>
        <View style={[styles.avatar, { backgroundColor: color }]}>
          <Text style={styles.avatarIcon}>{kind === "casualty" ? "+" : kind === "medic" ? "✚" : kind === "assistant" ? "↗" : "!"}</Text>
        </View>
      </View>
      <View style={styles.avatarLabel}><Text style={styles.avatarLabelText}>{label}</Text></View>
    </View>
  );
}

export default function ClsGameScreen() {
  const [status, setStatus] = useState<GameStatus>("ready");
  const [bleeding, setBleeding] = useState<BleedingLevel>("critical");
  const [safePosition, setSafePosition] = useState(false);
  const [tourniquetReady, setTourniquetReady] = useState(false);
  const [airwayObserved, setAirwayObserved] = useState(false);
  const [bleedingControlled, setBleedingControlled] = useState(false);
  const [tourniquetApplied, setTourniquetApplied] = useState(false);
  const [tourniquetChecked, setTourniquetChecked] = useState(false);
  const [tourniquetNeedsCheck, setTourniquetNeedsCheck] = useState(false);
  const [evacuated, setEvacuated] = useState(false);
  const [assistantCommand, setAssistantCommand] = useState<string | null>(null);
  const [stability, setStability] = useState(100);
  const [score, setScore] = useState(0);
  const [turn, setTurn] = useState(0);
  const [seconds, setSeconds] = useState(197);
  const [playerPoint, setPlayerPoint] = useState<Point>({ x: 29, y: 58 });
  const [mapSize, setMapSize] = useState({ width: 640, height: 390 });
  const [nearCasualty, setNearCasualty] = useState(false);
  const [inCover, setInCover] = useState(false);
  const [enemyAlive, setEnemyAlive] = useState(true);
  const [enemyAttacking, setEnemyAttacking] = useState(false);
  const [log, setLog] = useState<ActionLog[]>(INITIAL_LOG);
  const [feedback, setFeedback] = useState("先進入掩蔽區，再開始處理傷患。協助者只會依照你的指令行動。");

  const addLog = (entry: ActionLog) => setLog((current) => [entry, ...current].slice(0, 6));
  const advanceTurn = () => setTurn((current) => current + 1);

  useEffect(() => {
    if (status !== "playing") return;
    const timer = setInterval(() => {
      setSeconds((current) => Math.max(0, current - 1));
      setBleeding((current) => {
        if (current === "controlled") return current;
        setStability((value) => Math.max(0, value - 1));
        if (current === "severe") {
          addLog({ actor: "戰場事件", text: "傷口持續滲血，請立即重新評估。", tone: "warning" });
          return "critical";
        }
        return "severe";
      });
    }, 10000);
    return () => clearInterval(timer);
  }, [status]);

  useEffect(() => {
    if (status !== "playing" || !enemyAlive) return;
    const attackTimer = setInterval(() => {
      setEnemyAttacking(true);
      addLog({ actor: "戰場事件", text: inCover ? "敵火力壓制！掩蔽物暫時保護治療者，請即時回應威脅。" : "敵火力壓制！治療者暴露在危險區，請立即回應並尋找掩蔽物。", tone: "warning" });
      if (!inCover) setStability((value) => Math.max(0, value - 12));
      setFeedback(inCover ? "敵人正在攻擊！你暫在掩蔽物後，請按「回應敵方威脅」解除事件。" : "敵人正在攻擊！請立即移動到掩蔽物並回應敵方威脅。");
    }, 7000);
    return () => clearInterval(attackTimer);
  }, [enemyAlive, inCover, status]);

  useEffect(() => {
    if (status === "playing" && (stability <= 0 || seconds <= 0)) {
      setStatus("lost");
      setFeedback("救援倒數結束或傷患狀況失去控制。重新部署，再依正確順序完成任務。");
    }
  }, [seconds, stability, status]);

  const reset = () => {
    setStatus("ready"); setBleeding("critical"); setSafePosition(false); setTourniquetReady(false);
    setAirwayObserved(false); setBleedingControlled(false); setTourniquetApplied(false); setTourniquetChecked(false); setTourniquetNeedsCheck(false); setEvacuated(false); setAssistantCommand(null); setStability(100);
    setScore(0); setTurn(0); setSeconds(197); setPlayerPoint({ x: 29, y: 58 }); setLog(INITIAL_LOG);
    setNearCasualty(false); setInCover(false); setEnemyAlive(true); setEnemyAttacking(false);
    setFeedback("先進入掩蔽區，再開始處理傷患。協助者只會依照你的指令行動。");
  };

  const start = () => { reset(); setStatus("playing"); setFeedback("行動開始！點擊地圖中的掩蔽區，或使用下方移動按鈕接近傷患。"); };

  const moveToCover = () => {
    if (status !== "playing") return;
    setPlayerPoint({ x: 24, y: 24 });
    setSafePosition(true);
    setInCover(true);
    setNearCasualty(false);
    setScore((value) => value + 10);
    setFeedback("已進入掩蔽區，現在可以安全接近並重新評估傷患。");
    addLog({ actor: "治療者", text: "治療者進入掩蔽區並確認可安全照護。", tone: "good" });
    advanceTurn();
  };

  const moveOnMap = (event: any) => {
    if (status !== "playing") return;
    const { locationX, locationY } = event.nativeEvent;
    const x = Math.max(10, Math.min(86, (locationX / mapSize.width) * 100));
    const y = Math.max(13, Math.min(80, (locationY / mapSize.height) * 100));
    const closeToCasualty = Math.hypot(x - 68, y - 47) < 15;
    const underCover = x < 37 && y < 39;
    setPlayerPoint({ x, y });
    setNearCasualty(closeToCasualty);
    setInCover(underCover);
    setSafePosition(underCover);
    setFeedback(closeToCasualty ? "你已接近傷患！CLS 指令面板已解鎖，請依流程處置。" : underCover ? "你已進入掩蔽區。請注意敵方威脅，接近傷患時才會出現照護指令。" : "治療者已移動。請注意敵方威脅與可用掩蔽物。");
    advanceTurn();
  };

  const respondToEnemy = () => {
    if (status !== "playing" || !enemyAlive || !enemyAttacking) return;
    setEnemyAttacking(false);
    setEnemyAlive(false);
    setScore((value) => value + 20);
    setFeedback("已即時回應敵方威脅，敵人從場景中撤離，現在可以專注處理傷患。 ");
    addLog({ actor: "治療者", text: "完成即時威脅回應，敵人已離開威脅區。", tone: "good" });
    advanceTurn();
  };

  const issueCommand = (command: string) => {
    if (status !== "playing" || !nearCasualty) return;
    setAssistantCommand(command);
    setFeedback(`已下達：「${command}」。請按下協助者面板的執行按鈕。`);
    addLog({ actor: "治療者", text: `下達指令：${command}` });
    advanceTurn();
  };

  const applyTourniquetUnderFire = () => {
    if (status !== "playing" || !canApplyTourniquetUnderFire({ underFire: enemyAlive, nearCasualty })) return;
    setTourniquetApplied(true);
    setTourniquetChecked(false);
    setTourniquetNeedsCheck(false);
    setBleeding("controlled");
    setBleedingControlled(true);
    setTourniquetReady(true);
    setScore((value) => value + 25);
    setFeedback("敵火下已快速使用止血帶：遊戲情境不要求先脫除衣物，重點是依正式訓練完成高位、緊固與持續監測。接著撤離至集合點。");
    addLog({ actor: "治療者", text: "敵火下快速使用止血帶，未以脫除衣物作為前置條件。", tone: "good" });
    advanceTurn();
  };

  const evacuateCasualty = () => {
    if (status !== "playing" || !tourniquetApplied) return;
    setEvacuated(true);
    setTourniquetChecked(false);
    setTourniquetNeedsCheck(true);
    setFeedback("已拉回撤離點。搬運與震動可能使止血帶鬆脫，現在必須檢查止血帶狀態。");
    addLog({ actor: "治療者", text: "已將傷患拉回撤離點；系統提示止血帶可能鬆脫。", tone: "warning" });
    advanceTurn();
  };

  const checkTourniquet = () => {
    if (status !== "playing" || !evacuated || !tourniquetNeedsCheck) return;
    setTourniquetChecked(true);
    setTourniquetNeedsCheck(false);
    setScore((value) => value + 20);
    setFeedback("已檢查止血帶，確認沒有鬆脫；請持續觀察傷患並完成交接。");
    addLog({ actor: "治療者", text: "撤離點重新檢查止血帶，確認固定狀態。", tone: "good" });
    advanceTurn();
  };

  const executeAssistant = () => {
    const command = assistantCommand;
    if (!assistantCanAct(command) || status !== "playing" || typeof command !== "string") return;
    setAssistantCommand(null);
    if (command.includes("移至掩蔽處")) {
      setSafePosition(true); setScore((value) => value + 10);
      setFeedback("協助者已把傷患移至掩蔽處並回報。現在請重新評估大出血。");
      addLog({ actor: "協助者", text: "已將傷患移至掩蔽處並完成回報。", tone: "good" });
    } else if (command.includes("準備止血帶")) {
      if (!safePosition) {
        setFeedback("協助者回報：位置仍不安全，無法準備器材。請先完成安全位置確認。");
        addLog({ actor: "協助者", text: "無法執行：目前位置仍不安全。", tone: "bad" });
        setScore((value) => Math.max(0, value - 5));
      } else {
        setTourniquetReady(true); setScore((value) => value + 10);
        setFeedback("協助者已準備受訓核准的止血器材並回報，請由治療者依正式訓練完成處置。");
        addLog({ actor: "協助者", text: "已準備受訓核准的止血器材。", tone: "good" });
      }
    } else if (command.includes("觀察呼吸")) {
      setAirwayObserved(true); setScore((value) => value + 10);
      setFeedback("協助者已回報傷患呼吸與反應，請完成團隊交接。");
      addLog({ actor: "協助者", text: "已完成呼吸與反應觀察並回報。", tone: "good" });
    }
    advanceTurn();
  };

  const treat = (action: "reassess" | "control" | "handoff") => {
    if (status !== "playing") return;
    if (action === "reassess") {
      if (!safePosition) {
        setFeedback("尚未完成安全位置確認，治療者不能跳過威脅與安全評估。");
        addLog({ actor: "治療者", text: "嘗試在不安全位置處置，流程被中止。", tone: "bad" });
        setScore((value) => Math.max(0, value - 5));
      } else {
        setFeedback("重新評估確認首要問題為危及生命的大出血，請先讓協助者準備器材。");
        addLog({ actor: "治療者", text: "重新評估確認首要問題為危及生命的大出血。", tone: "good" });
        setScore((value) => value + 10);
      }
    } else if (action === "control") {
      if (!canControlBleeding({ safePosition, tourniquetReady, bleedingControlled, airwayObserved })) {
        setFeedback("條件不足：請先完成安全位置與受訓器材準備，再依正式訓練控制大出血。");
        addLog({ actor: "治療者", text: "處置條件不足，未能完成大出血控制。", tone: "bad" });
        setScore((value) => Math.max(0, value - 5));
      } else {
        setBleeding("controlled"); setBleedingControlled(true); setStability((value) => Math.min(100, value + 15));
        setScore((value) => value + 30); setFeedback("大出血已控制。請下令協助者持續觀察呼吸與反應，再完成交接。");
        addLog({ actor: "治療者", text: "依正式訓練完成大出血控制並確認效果。", tone: "good" });
      }
    } else if (action === "handoff") {
      if (!canCompleteHandoff({ safePosition, tourniquetReady, bleedingControlled, airwayObserved }) || !canCompleteEvacuationHandoff({ bleedingControlled, airwayObserved, evacuated, tourniquetChecked })) {
        setFeedback("交接資訊還不完整：請確認大出血控制，並讓協助者完成呼吸與反應回報。");
        addLog({ actor: "治療者", text: "交接資訊不足，仍需完成持續評估。", tone: "bad" });
        setScore((value) => Math.max(0, value - 5));
      } else {
        setScore((value) => value + 30); setStatus("won");
        setFeedback("救援任務完成！你依序處理安全、指令、大出血控制、持續觀察與交接。");
        addLog({ actor: "治療者", text: "完成 MIST／團隊交接，傷患進入持續照護。", tone: "good" });
      }
    }
    advanceTurn();
  };

  const bleedingLabel = useMemo(() => bleeding === "controlled" ? "出血已控制" : bleeding === "critical" ? "危急出血" : "持續出血", [bleeding]);
  const canAct = status === "playing";

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.page} showsVerticalScrollIndicator={false}>
        <View style={styles.nav}><Pressable onPress={() => router.back()}><Text style={styles.back}>← 返回</Text></Pressable><QuickJump role="CLS" /></View>
        <View style={styles.hudTop}><View><Text style={styles.eyebrow}>HTM-CLS // FIELD RESCUE</Text><Text style={styles.gameTitle}>救援行動：掩蔽區</Text></View><View style={styles.timer}><Text style={styles.timerIcon}>◷</Text><Text style={styles.timerText}>{seconds}</Text></View></View>
        <View style={styles.objective}><Text style={styles.objectiveMain}>{status === "won" ? "任務完成！" : status === "lost" ? "任務失敗" : enemyAttacking ? "敵火力壓制！" : "救援行動！"}</Text><Text style={styles.objectiveSub}>{status === "playing" ? (enemyAttacking ? "即時回應威脅，讓敵人離開場景" : "接近傷患後才會出現 CLS 照護指令") : "盡量救出更多受傷隊員"}</Text></View>

        <View style={styles.mapFrame}>
          <Pressable style={styles.map} onLayout={(event) => setMapSize({ width: event.nativeEvent.layout.width, height: event.nativeEvent.layout.height })} onPress={moveOnMap} accessibilityRole="button">
            <View style={[styles.mapZone, styles.zoneRoad]} /><View style={[styles.mapZone, styles.zoneGrass]} /><View style={[styles.mapZone, styles.zoneGrass2]} />
            <View style={[styles.water, { left: "73%", top: 0 }]} /><View style={[styles.water, { left: "78%", top: "64%" }]} />
            <View style={[styles.building, { left: "7%", top: "10%", width: "27%", height: 82 }]}><Text style={styles.buildingText}>掩蔽區 A</Text></View>
            <View style={[styles.building, { left: "46%", top: "7%", width: "22%", height: 58 }]}><Text style={styles.buildingText}>補給點</Text></View>
            <View style={[styles.building, { left: "49%", top: "66%", width: "29%", height: 62 }]}><Text style={styles.buildingText}>安全集合點</Text></View>
            <View style={[styles.cover, { left: "17%", top: "68%", transform: [{ rotate: "-8deg" }] }]} /><View style={[styles.cover, { left: "81%", top: "30%", transform: [{ rotate: "14deg" }] }]} />
            <View style={styles.pathArrow}><Text style={styles.pathArrowText}>→</Text></View>
            {enemyAlive && <Avatar kind="enemy" label={enemyAttacking ? "攻擊中" : "敵威脅"} point={{ x: 88, y: 22 }} active={enemyAttacking} />}
            {enemyAttacking && <View style={styles.attackBanner}><Text style={styles.attackBannerText}>⚠ 敵方攻擊</Text></View>}
            <Avatar kind="casualty" label={nearCasualty ? "可下指令" : bleedingLabel} point={{ x: 68, y: 47 }} active={bleeding !== "controlled" || nearCasualty} />
            <Avatar kind="assistant" label={assistantCommand ? "收到指令" : "待命"} point={{ x: 83, y: 68 }} active={!!assistantCommand} />
            <Avatar kind="medic" label="治療者" point={playerPoint} active={status === "playing"} />
            <View style={styles.mapLegend}><Text style={styles.legendText}>{nearCasualty ? "已接近傷患：指令解鎖" : "點擊地圖即時移動治療者"}</Text></View>
          </Pressable>
        </View>

        <View style={styles.statusStrip}><View style={styles.miniStatus}><Text style={styles.miniLabel}>傷患</Text><View style={styles.healthTrack}><View style={[styles.healthFill, { width: `${stability}%`, backgroundColor: bleeding === "controlled" ? C.green : C.red }]} /></View><Text style={styles.miniValue}>{stability}%</Text></View><View style={styles.miniStatus}><Text style={styles.miniLabel}>止血帶</Text><Text style={styles.miniValue}>{!tourniquetApplied ? "未使用" : tourniquetNeedsCheck ? "待檢查" : tourniquetChecked ? "已檢查" : "已使用"}</Text></View><View style={styles.miniStatus}><Text style={styles.miniLabel}>分數</Text><Text style={styles.score}>{score}</Text></View><View style={styles.miniStatus}><Text style={styles.miniLabel}>回合</Text><Text style={styles.miniValue}>{turn}</Text></View></View>

        {status === "ready" && <View style={styles.startPanel}><Text style={styles.panelTitle}>任務簡報</Text><Text style={styles.panelText}>戰場環境不穩定，傷患正在流血。治療者要先進入安全位置，再透過指令帶領協助者完成救援。</Text><Pressable style={styles.primaryButton} onPress={start}><Text style={styles.primaryButtonText}>開始救援行動　▶</Text></Pressable></View>}

        {canAct && <>
          <View style={styles.commandPanel}><View style={styles.panelHeader}><Text style={styles.panelTitle}>行動指令</Text><Text style={styles.panelHint}>{nearCasualty ? "已接觸傷患" : "先移動與尋找掩蔽物"}</Text></View><View style={styles.actionGrid}><Pressable style={styles.actionButton} onPress={moveToCover}><Text style={styles.actionIcon}>⌖</Text><Text style={styles.actionText}>進入掩蔽區</Text></Pressable>{nearCasualty && <><Pressable style={styles.actionButton} onPress={() => treat("reassess")}><Text style={styles.actionIcon}>◉</Text><Text style={styles.actionText}>重新評估</Text></Pressable><Pressable style={styles.actionButton} onPress={() => treat("control")}><Text style={styles.actionIcon}>✚</Text><Text style={styles.actionText}>控制大出血</Text></Pressable>{enemyAlive && <Pressable style={styles.actionButton} onPress={applyTourniquetUnderFire}><Text style={styles.actionIcon}>▣</Text><Text style={styles.actionText}>敵火下止血帶</Text></Pressable>}{tourniquetApplied && !evacuated && <Pressable style={styles.actionButton} onPress={evacuateCasualty}><Text style={styles.actionIcon}>→</Text><Text style={styles.actionText}>拉回撤離點</Text></Pressable>}{tourniquetNeedsCheck && <Pressable style={styles.actionButton} onPress={checkTourniquet}><Text style={styles.actionIcon}>✓</Text><Text style={styles.actionText}>檢查是否鬆脫</Text></Pressable>}<Pressable style={styles.actionButton} onPress={() => treat("handoff")}><Text style={styles.actionIcon}>▣</Text><Text style={styles.actionText}>完成交接</Text></Pressable></>}</View></View>
          {enemyAttacking && <View style={styles.threatPanel}><View><Text style={styles.threatTitle}>敵方正在攻擊</Text><Text style={styles.threatText}>{inCover ? "你目前在掩蔽物後，請即時回應威脅。" : "你目前暴露在危險區，請先移動或立即回應。"}</Text></View><Pressable style={styles.threatButton} onPress={respondToEnemy}><Text style={styles.threatButtonText}>回應敵方威脅</Text></Pressable></View>}
          {nearCasualty ? <View style={styles.commandPanel}><View style={styles.panelHeader}><Text style={styles.panelTitle}>傷患接觸：協助者指令</Text><Text style={styles.panelHint}>{assistantCommand ? "等待執行" : "指令已解鎖"}</Text></View><View style={styles.actionGrid}><Pressable style={styles.commandButton} onPress={() => issueCommand("移至掩蔽處並回報")}><Text style={styles.commandText}>移動傷患</Text></Pressable><Pressable style={styles.commandButton} onPress={() => issueCommand("準備止血帶")}><Text style={styles.commandText}>準備器材</Text></Pressable><Pressable style={styles.commandButton} onPress={() => issueCommand("持續觀察呼吸與反應")}><Text style={styles.commandText}>持續觀察</Text></Pressable></View>{assistantCommand && <Pressable style={styles.executeButton} onPress={executeAssistant}><Text style={styles.executeText}>協助者執行：「{assistantCommand}」　▶</Text></Pressable>}</View> : <View style={styles.lockPanel}><Text style={styles.lockIcon}>⌖</Text><View><Text style={styles.lockTitle}>接近傷患以解鎖指令</Text><Text style={styles.lockText}>目前距離太遠，治療者靠近傷患後才會顯示照護操作。</Text></View></View>}
        </>}

        {(status === "won" || status === "lost") && <View style={[styles.resultPanel, status === "won" ? styles.success : styles.failure]}><Text style={styles.panelTitle}>{status === "won" ? "救援任務完成！" : "需要重新部署"}</Text><Text style={styles.panelText}>{feedback}</Text><Pressable style={styles.primaryButton} onPress={reset}><Text style={styles.primaryButtonText}>重新開始</Text></Pressable></View>}
        {status === "playing" && <View style={styles.feedback}><Text style={styles.feedbackTag}>即時回報</Text><Text style={styles.feedbackText}>{feedback}</Text></View>}
        <View style={styles.logPanel}><Text style={styles.panelTitle}>通訊紀錄</Text>{log.map((entry, index) => <View key={`${entry.text}-${index}`} style={styles.logRow}><Text style={styles.logActor}>{entry.actor}</Text><Text style={[styles.logText, entry.tone === "bad" && styles.bad, entry.tone === "warning" && styles.warning]}>{entry.text}</Text></View>)}</View>
        <PageFooterNav />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.sky },
  page: { padding: 16, paddingBottom: 42, maxWidth: 760, width: "100%", alignSelf: "center" },
  nav: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 14 },
  back: { color: C.paper, fontSize: 11, fontWeight: "800" },
  hudTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  eyebrow: { color: C.yellow, fontSize: 8, fontWeight: "900", letterSpacing: 1.2 },
  gameTitle: { color: C.paper, fontSize: 24, fontWeight: "900", marginTop: 4 },
  timer: { backgroundColor: "#223B3B", borderColor: C.yellow, borderWidth: 1, borderRadius: 6, flexDirection: "row", alignItems: "center", paddingVertical: 6, paddingHorizontal: 9 },
  timerIcon: { color: C.yellow, fontSize: 20, marginRight: 5 },
  timerText: { color: C.paper, fontSize: 20, fontWeight: "900" },
  objective: { backgroundColor: C.yellow, marginTop: 15, marginHorizontal: -16, paddingVertical: 8, paddingHorizontal: 24, transform: [{ skewX: "-4deg" }] },
  objectiveMain: { color: C.ink, fontSize: 20, fontWeight: "900", transform: [{ skewX: "4deg" }] },
  objectiveSub: { color: C.ink, fontSize: 10, fontWeight: "700", marginTop: 1, transform: [{ skewX: "4deg" }] },
  mapFrame: { backgroundColor: "#101E21", padding: 5, marginTop: 14, borderRadius: 8, shadowColor: "#000", shadowOpacity: 0.5, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 5 },
  map: { height: 390, overflow: "hidden", borderRadius: 5, backgroundColor: C.asphalt, position: "relative", transform: [{ perspective: 900 }, { rotateX: "5deg" }, { rotateZ: "-1deg" }] },
  mapZone: { position: "absolute" },
  zoneRoad: { left: 0, top: "39%", width: "100%", height: "22%", backgroundColor: C.asphalt2, borderTopWidth: 2, borderBottomWidth: 2, borderColor: "#5F7069" },
  zoneGrass: { left: 0, top: 0, width: "38%", height: "39%", backgroundColor: C.grass },
  zoneGrass2: { left: 0, top: "61%", width: "42%", height: "39%", backgroundColor: C.grass2 },
  water: { position: "absolute", width: "17%", height: "42%", backgroundColor: C.water, borderLeftWidth: 3, borderColor: "#39788B" },
  building: { position: "absolute", backgroundColor: "#7B6653", borderWidth: 3, borderColor: "#B69668", borderRadius: 3, alignItems: "center", justifyContent: "center" },
  buildingText: { color: "#E7D4A7", fontSize: 8, fontWeight: "900", backgroundColor: "#57483C", paddingHorizontal: 4, paddingVertical: 2 },
  cover: { position: "absolute", width: 48, height: 11, backgroundColor: "#A87849", borderWidth: 2, borderColor: "#66452E" },
  pathArrow: { position: "absolute", left: "39%", top: "46%" },
  pathArrowText: { color: "#8CACA0", fontSize: 30, fontWeight: "900" },
  avatarWrap: { position: "absolute", alignItems: "center", transform: [{ translateX: -21 }, { translateY: -20 }] },
  avatarRing: { width: 42, height: 42, borderRadius: 24, borderWidth: 3, alignItems: "center", justifyContent: "center" },
  avatar: { width: 30, height: 30, borderRadius: 18, borderWidth: 2, borderColor: "#F6E7B5", alignItems: "center", justifyContent: "center" },
  avatarIcon: { color: C.white, fontSize: 17, fontWeight: "900" },
  avatarLabel: { backgroundColor: "rgba(15,25,25,0.82)", paddingHorizontal: 5, paddingVertical: 2, borderRadius: 3, marginTop: 1 },
  avatarLabelText: { color: C.white, fontSize: 8, fontWeight: "900" },
  attackBanner: { position: "absolute", left: "69%", top: "13%", backgroundColor: "rgba(157,45,44,0.92)", borderColor: C.yellow, borderWidth: 1, borderRadius: 4, paddingHorizontal: 6, paddingVertical: 4 },
  attackBannerText: { color: C.yellow, fontSize: 8, fontWeight: "900" },
  mapLegend: { position: "absolute", right: 7, bottom: 7, backgroundColor: "rgba(15,25,25,0.72)", paddingHorizontal: 6, paddingVertical: 4, borderRadius: 3 },
  legendText: { color: "#DCE6D8", fontSize: 8 },
  statusStrip: { backgroundColor: "#223B3B", borderColor: "#47605B", borderWidth: 1, borderRadius: 5, marginTop: 8, padding: 10, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  miniStatus: { flex: 1, paddingHorizontal: 6, borderRightWidth: 1, borderRightColor: "#47605B" },
  miniLabel: { color: C.muted, fontSize: 8, fontWeight: "900" },
  miniValue: { color: C.paper, fontSize: 12, fontWeight: "900", marginTop: 3 },
  score: { color: C.yellow, fontSize: 16, fontWeight: "900", marginTop: 1 },
  healthTrack: { height: 7, backgroundColor: "#142426", borderRadius: 5, marginTop: 5, overflow: "hidden" },
  healthFill: { height: "100%", borderRadius: 5 },
  startPanel: { backgroundColor: C.paper, borderRadius: 6, padding: 15, marginTop: 10 },
  commandPanel: { backgroundColor: "#223B3B", borderColor: "#47605B", borderWidth: 1, borderRadius: 6, padding: 12, marginTop: 10 },
  panelHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  panelTitle: { color: C.ink, fontSize: 14, fontWeight: "900" },
  commandPanelTitle: { color: C.paper },
  panelHint: { color: C.muted, fontSize: 9 },
  panelText: { color: "#49534D", fontSize: 11, lineHeight: 18, marginTop: 7 },
  actionGrid: { flexDirection: "row", flexWrap: "wrap", gap: 7, marginTop: 10 },
  actionButton: { backgroundColor: "#31514D", borderColor: "#55736B", borderWidth: 1, borderRadius: 5, minWidth: "23%", flexGrow: 1, paddingVertical: 9, alignItems: "center" },
  actionIcon: { color: C.yellow, fontSize: 17, fontWeight: "900" },
  actionText: { color: C.paper, fontSize: 9, fontWeight: "800", marginTop: 3 },
  commandButton: { backgroundColor: "#394E49", borderColor: C.orange, borderWidth: 1, borderRadius: 5, paddingVertical: 10, paddingHorizontal: 10, flexGrow: 1, minWidth: "30%", alignItems: "center" },
  commandText: { color: C.paper, fontSize: 10, fontWeight: "900" },
  executeButton: { backgroundColor: C.orange, borderRadius: 5, padding: 12, marginTop: 9, alignItems: "center" },
  executeText: { color: C.ink, fontSize: 10, fontWeight: "900" },
  threatPanel: { backgroundColor: "#5D292B", borderColor: C.red, borderWidth: 1, borderRadius: 6, padding: 11, marginTop: 10, flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 },
  threatTitle: { color: "#FFD76E", fontSize: 12, fontWeight: "900" },
  threatText: { color: "#FFE5D6", fontSize: 9, lineHeight: 14, marginTop: 3, maxWidth: 220 },
  threatButton: { backgroundColor: C.yellow, borderRadius: 4, paddingVertical: 9, paddingHorizontal: 10 },
  threatButtonText: { color: C.ink, fontSize: 9, fontWeight: "900" },
  lockPanel: { backgroundColor: "#1C3030", borderColor: "#47605B", borderWidth: 1, borderRadius: 6, padding: 12, marginTop: 10, flexDirection: "row", alignItems: "center", gap: 10 },
  lockIcon: { color: C.muted, fontSize: 22 },
  lockTitle: { color: C.paper, fontSize: 11, fontWeight: "900" },
  lockText: { color: C.muted, fontSize: 9, lineHeight: 14, marginTop: 3 },
  primaryButton: { backgroundColor: C.redDark, borderRadius: 5, padding: 13, marginTop: 12, alignItems: "center" },
  primaryButtonText: { color: C.white, fontSize: 11, fontWeight: "900" },
  feedback: { backgroundColor: "#314A45", borderLeftWidth: 4, borderLeftColor: C.yellow, borderRadius: 5, padding: 11, marginTop: 10 },
  feedbackTag: { color: C.yellow, fontSize: 9, fontWeight: "900" },
  feedbackText: { color: C.paper, fontSize: 10, lineHeight: 16, marginTop: 4 },
  resultPanel: { borderRadius: 6, padding: 15, marginTop: 10 },
  success: { backgroundColor: "#DDF1DF" },
  failure: { backgroundColor: "#F9DAD2" },
  logPanel: { backgroundColor: "#223B3B", borderColor: "#47605B", borderWidth: 1, borderRadius: 6, padding: 12, marginTop: 10 },
  logPanelTitle: { color: C.paper },
  logRow: { flexDirection: "row", gap: 7, borderTopWidth: 1, borderTopColor: "#47605B", paddingTop: 7, marginTop: 7 },
  logActor: { color: C.yellow, fontSize: 8, fontWeight: "900", width: 45 },
  logText: { color: "#CFDBD1", fontSize: 9, lineHeight: 14, flex: 1 },
  bad: { color: "#FF9F93" },
  warning: { color: "#FFD46A" },
});
