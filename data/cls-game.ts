export type ClsGameFlags = {
  safePosition: boolean;
  tourniquetReady: boolean;
  bleedingControlled: boolean;
  airwayObserved: boolean;
};

/** 協助者只能在治療者留下明確指令後行動。 */
export function assistantCanAct(command: string | null): boolean {
  return typeof command === "string" && command.trim().length > 0;
}

/** 大出血控制前，必須完成安全位置與受訓器材準備。 */
export function canControlBleeding(flags: ClsGameFlags): boolean {
  return flags.safePosition && flags.tourniquetReady;
}

/** 完成交接前，必須確認大出血已控制並完成持續觀察回報。 */
export function canCompleteHandoff(flags: ClsGameFlags): boolean {
  return flags.bleedingControlled && flags.airwayObserved;
}

/** 敵火下的遊戲情境可先快速使用止血帶，不以脫除衣物作為前置條件。 */
export function canApplyTourniquetUnderFire(flags: {
  underFire: boolean;
  nearCasualty: boolean;
}): boolean {
  return flags.underFire && flags.nearCasualty;
}

/** 撤離後，必須完成止血帶狀態檢查，才可進行交接。 */
export function canCompleteEvacuationHandoff(flags: {
  bleedingControlled: boolean;
  airwayObserved: boolean;
  evacuated: boolean;
  tourniquetChecked: boolean;
}): boolean {
  return flags.bleedingControlled && flags.airwayObserved && flags.evacuated && flags.tourniquetChecked;
}
