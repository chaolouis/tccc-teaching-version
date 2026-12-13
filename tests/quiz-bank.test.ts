import { describe, expect, it } from "vitest";
import { createQuizRound, QUIZ_QUESTIONS } from "../data/quiz";

describe("practice question bank", () => {
  it("contains 200 CLS questions and 200 CMC questions", () => {
    expect(
      QUIZ_QUESTIONS.filter((question) => question.role === "CLS"),
    ).toHaveLength(200);
    expect(
      QUIZ_QUESTIONS.filter((question) => question.role === "CMC"),
    ).toHaveLength(200);
  });

  it("draws no more than ten unique questions for one practice round", () => {
    const round = createQuizRound("CLS");
    expect(round).toHaveLength(10);
    expect(new Set(round.map((question) => question.id)).size).toBe(10);
    expect(round.every((question) => question.role === "CLS")).toBe(true);
  });

  it("includes movement reassessment and advanced CMC decision scenarios", () => {
    expect(
      QUIZ_QUESTIONS.some(
        (question) => question.id === "cls-reassess-after-movement",
      ),
    ).toBe(true);
    expect(
      QUIZ_QUESTIONS.some(
        (question) => question.id === "cmc-reassess-after-movement",
      ),
    ).toBe(true);
    expect(
      QUIZ_QUESTIONS.some(
        (question) => question.id === "cmc-transfer-respiratory-decline",
      ),
    ).toBe(true);
    expect(
      QUIZ_QUESTIONS.some(
        (question) => question.id === "cmc-transfer-bleeding-shock",
      ),
    ).toBe(true);
  });

  it("keeps CMC scenarios distinct from CLS prompts", () => {
    const clsPrompts = new Set(
      QUIZ_QUESTIONS.filter((question) => question.role === "CLS").map(
        (question) => question.prompt,
      ),
    );
    const cmcQuestions = QUIZ_QUESTIONS.filter(
      (question) => question.role === "CMC",
    );
    expect(
      cmcQuestions.every((question) => !clsPrompts.has(question.prompt)),
    ).toBe(true);
  });

  it("keeps every answer index inside its four choices", () => {
    expect(
      QUIZ_QUESTIONS.every(
        (question) =>
          question.choices.length === 4 &&
          Number.isInteger(question.answer) &&
          question.answer >= 0 &&
          question.answer < question.choices.length,
      ),
    ).toBe(true);
  });
});
