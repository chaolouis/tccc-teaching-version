import { describe, expect, it } from "vitest";
import { FLOW_SECTIONS } from "../data/flow";

describe("casualty-care flow sequence", () => {
  const respiratory = FLOW_SECTIONS.find((section) => section.id === "R");
  const circulation = FLOW_SECTIONS.find((section) => section.id === "C");
  const head = FLOW_SECTIONS.find((section) => section.id === "H");

  it("places chest, back, and post-stretcher reassessment in R order", () => {
    expect(respiratory?.items[1]).toBe(
      "先目視胸部有無傷情，再以虎爪檢查；有傷情則依訓練處置。",
    );
    expect(respiratory?.items[3]).toBe(
      "先目視背部有無傷情，再以虎爪檢查；有傷情則依訓練處置。",
    );
    expect(respiratory?.items[4]).toBe(
      "上擔架後先評估原有處置，再評估呼吸起伏是否一致；不一致則處置後，評估呼吸次數。",
    );
  });

  it("removes the moved reassessment item from C and updates H assessment", () => {
    expect(circulation?.items).not.toContain(
      "上擔架後先評估原先處置，再評估胸部起伏；如無起伏則依訓練處置，並評估呼吸次數。",
    );
    expect(head?.items[0]).toBe("檢查並記錄可見頭部傷口，包紮眼部傷口。");
    expect(head?.items[1]).toBe("再次檢查浣熊眼、耳漏、鼻漏及耳後瘀青。");
  });
});
