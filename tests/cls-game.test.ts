import { describe, expect, it } from "vitest";
import {
  assistantCanAct,
  canApplyTourniquetUnderFire,
  canCompleteEvacuationHandoff,
  canCompleteHandoff,
  canControlBleeding,
} from "../data/cls-game";

const base = {
  safePosition: false,
  tourniquetReady: false,
  bleedingControlled: false,
  airwayObserved: false,
};

describe("CLS 三人情境演練規則", () => {
  it("協助者沒有指令時不得自行行動", () => {
    expect(assistantCanAct(null)).toBe(false);
    expect(assistantCanAct("   ")).toBe(false);
    expect(assistantCanAct("準備止血帶")).toBe(true);
  });

  it("未完成安全位置與器材準備時不能進入大出血控制", () => {
    expect(canControlBleeding(base)).toBe(false);
    expect(canControlBleeding({ ...base, safePosition: true })).toBe(false);
    expect(canControlBleeding({ ...base, tourniquetReady: true })).toBe(false);
    expect(canControlBleeding({ ...base, safePosition: true, tourniquetReady: true })).toBe(true);
  });

  it("未完成持續觀察時不能完成交接", () => {
    expect(canCompleteHandoff(base)).toBe(false);
    expect(canCompleteHandoff({ ...base, bleedingControlled: true })).toBe(false);
    expect(canCompleteHandoff({ ...base, airwayObserved: true })).toBe(false);
    expect(canCompleteHandoff({ ...base, bleedingControlled: true, airwayObserved: true })).toBe(true);
  });

  it("敵火下接近傷患時可進入快速止血帶情境，不要求脫除衣物", () => {
    expect(canApplyTourniquetUnderFire({ underFire: false, nearCasualty: true })).toBe(false);
    expect(canApplyTourniquetUnderFire({ underFire: true, nearCasualty: false })).toBe(false);
    expect(canApplyTourniquetUnderFire({ underFire: true, nearCasualty: true })).toBe(true);
  });

  it("撤離後未檢查止血帶鬆脫時不能完成交接", () => {
    const flags = { bleedingControlled: true, airwayObserved: true, evacuated: true, tourniquetChecked: false };
    expect(canCompleteEvacuationHandoff(flags)).toBe(false);
    expect(canCompleteEvacuationHandoff({ ...flags, tourniquetChecked: true })).toBe(true);
  });
});
