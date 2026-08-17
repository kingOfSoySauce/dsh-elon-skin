import { describe, expect, it } from "vitest";
import {
  frameForEffort,
  indicatorLabel,
  muskRankForFrame,
  nearestEffortIndex,
  paletteForFrame,
  portraitBlendForLevel,
  selectedEffortIndex,
} from "./logic";

const efforts = [
  { id: "off", name: "Off" },
  { id: "high", name: "High" },
  { id: "max", name: "Max" },
];

describe("滑动变祖 effort mapping", () => {
  it("spreads dynamic effort metadata across all 241 preview frames", () => {
    expect(frameForEffort(0, 3)).toBe(0);
    expect(frameForEffort(1, 3)).toBe(120);
    expect(frameForEffort(2, 3)).toBe(240);
    expect(nearestEffortIndex(119, efforts)).toBe(1);
    expect(nearestEffortIndex(181, efforts)).toBe(2);
  });

  it("recomputes anchors for two-level and five-level models", () => {
    expect([0, 1].map((index) => frameForEffort(index, 2))).toEqual([0, 240]);
    expect([0, 1, 2, 3, 4].map((index) => frameForEffort(index, 5))).toEqual([
      0, 60, 120, 180, 240,
    ]);
  });

  it("uses the provider default only when the current selection omits an effort", () => {
    expect(selectedEffortIndex(efforts, "max", "high")).toBe(2);
    expect(selectedEffortIndex(efforts, undefined, "high")).toBe(1);
    expect(selectedEffortIndex(efforts)).toBe(-1);
  });

  it("keeps the native light shell and switches to the charcoal/red stage", () => {
    expect(paletteForFrame(0)).toMatchObject({ stage: 0, strength: 0 });
    expect(paletteForFrame(120)).toMatchObject({ stage: 0, level: 15 });
    expect(paletteForFrame(191)).toMatchObject({ stage: 0 });
    expect(paletteForFrame(192)).toMatchObject({ stage: 5 });
    expect(paletteForFrame(239)).toMatchObject({ stage: 5 });
    expect(paletteForFrame(240)).toMatchObject({ stage: 5, strength: 1 });
    expect(paletteForFrame(0).accent).toBe("rgb(65 118 230)");
    expect(paletteForFrame(240).accent).toBe("rgb(196 54 42)");
  });

  it("finds the nearest available portrait keys", () => {
    const anchors = [0, 6, 12, 15, 18, 24, 27, 30];
    expect(portraitBlendForLevel(0, anchors)).toEqual({ lowerIndex: 0, upperIndex: 0, mix: 0 });
    expect(portraitBlendForLevel(13.5, anchors)).toEqual({ lowerIndex: 2, upperIndex: 3, mix: 0.5 });
    expect(portraitBlendForLevel(31, anchors)).toEqual({ lowerIndex: 7, upperIndex: 7, mix: 0 });
  });

  it("labels continuous Musk ranks independently from model efforts", () => {
    expect(muskRankForFrame(0)).toBe("埃隆酱");
    expect(muskRankForFrame(48)).toBe("马一龙");
    expect(muskRankForFrame(96)).toBe("硅谷钢铁侠");
    expect(muskRankForFrame(168)).toBe("马圣");
    expect(muskRankForFrame(240)).toBe("马祖");
    expect(indicatorLabel(240, efforts)).toBe("马祖 · Max");
    expect(indicatorLabel(119, efforts)).toBe("硅谷钢铁侠 · High");
  });
});
