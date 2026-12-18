import assert from "node:assert/strict";
import test from "node:test";
import {
  DEPTHS, FIRST_DIVE, GROUPS, intervalBands, firstDiveCell, repetitiveDiveCell,
  lookupFirstDive, lookupSurfaceInterval, lookupRepetitiveDive, lookupRepeatEnd,
} from "../dive-table-data.mjs";

test("the GIF example links all three lookups", () => {
  const first = lookupFirstDive(18, 40);
  assert.deepEqual(first, { depth: 18, limit: 60, group: "G", time: 40 });
  const interval = lookupSurfaceInterval(first.group, 60);
  assert.deepEqual(interval, { first: 41, last: 75, group: "F" });
  const repeat = lookupRepetitiveDive(16, interval.group);
  assert.deepEqual(repeat, { depth: 16, group: "F", limit: 70, residual: 42, adjusted: 28 });
  assert.deepEqual(lookupRepeatEnd(repeat, 20), { total: 62, time: 65, depth: 16, limit: 70, group: "I" });
});

test("editing the first dive to 12 m changes the pressure groups and repeat-dive limit", () => {
  const first = lookupFirstDive(12, 40);
  assert.equal(first.group, "E");
  const interval = lookupSurfaceInterval(first.group, 60);
  assert.deepEqual(interval, { first: 55, last: 117, group: "D" });
  const repeat = lookupRepetitiveDive(16, interval.group);
  assert.deepEqual(repeat, { depth: 16, group: "D", limit: 70, residual: 28, adjusted: 42 });
  assert.deepEqual(lookupRepeatEnd(repeat, 20), { total: 48, time: 50, depth: 16, limit: 70, group: "G" });
});

test("the return lookup does not assign a group above the adjusted limit", () => {
  const repeat = lookupRepetitiveDive(16, "F");
  assert.deepEqual(lookupRepeatEnd(repeat, 28), { total: 70, time: 70, depth: 16, limit: 70, group: "J" });
  assert.deepEqual(lookupRepeatEnd(repeat, 29), { total: 71, error: "above-limit" });
  assert.deepEqual(lookupRepeatEnd(repeat, 0), { error: "invalid-time" });
  assert.deepEqual(lookupRepeatEnd(lookupRepetitiveDive(16, "I"), 1), { total: 71, error: "above-limit" });
  assert.deepEqual(lookupRepeatEnd(lookupRepetitiveDive(16, "J"), 20), { error: "no-repeat-cell" });
});

test("depth and bottom time round up without moving the group labels", () => {
  assert.deepEqual(lookupFirstDive(25.1, 21), { depth: 26, limit: 35, group: "F", time: 23 });
  assert.equal(lookupFirstDive(40, 4).group, "C");
  assert.equal(lookupFirstDive(6, 9.5).depth, 10);
  assert.equal(lookupRepetitiveDive(14.1, "F").depth, 16);
});

test("no first-dive lookup returns a cell above the listed limit", () => {
  assert.equal(firstDiveCell(14, "L"), null);
  assert.deepEqual(lookupFirstDive(14, 91), { depth: 14, limit: 90, error: "above-limit" });
  for (const depth of DEPTHS) {
    const [limit, times] = FIRST_DIVE[depth];
    for (const [index, time] of times.entries()) {
      if (time == null || time > limit) continue;
      assert.equal(lookupFirstDive(depth, time).group, GROUPS[index]);
    }
    assert.equal(lookupFirstDive(depth, limit).time, limit);
    assert.equal(lookupFirstDive(depth, limit + 0.1).error, "above-limit");
  }
});

test("each interval band includes both endpoints without gaps or overlaps", () => {
  for (const group of GROUPS) {
    const bands = intervalBands(group);
    assert.equal(bands[0].first, 10);
    assert.equal(bands[0].group, group);
    assert.equal(bands.at(-1).last, 720);
    assert.equal(bands.at(-1).group, "A");
    for (const [index, band] of bands.entries()) {
      assert.deepEqual(lookupSurfaceInterval(group, band.first), band);
      assert.deepEqual(lookupSurfaceInterval(group, band.last), band);
      if (index > 0) assert.equal(bands[index - 1].last + 1, band.first);
    }
    assert.equal(lookupSurfaceInterval(group, 9).error, "short-interval");
    assert.equal(lookupSurfaceInterval(group, 721).error, "outside-interval");
  }
});

test("repeat-dive blanks and zero limits are not interchangeable", () => {
  assert.equal(lookupRepetitiveDive(16, "J").error, "no-cell");
  assert.deepEqual(lookupRepetitiveDive(16, "I"), {
    depth: 16, limit: 70, residual: 70, adjusted: 0, group: "I",
  });
  assert.equal(repetitiveDiveCell(40, "M"), null);
  assert.deepEqual(repetitiveDiveCell(14, "D"), { residual: 26, limit: 90, adjusted: 64 });
  assert.deepEqual(repetitiveDiveCell(10, "M"), { residual: 185, limit: 190, adjusted: 5 });
});

test("blank, invalid or out-of-range input gets an explicit error", () => {
  assert.equal(lookupFirstDive(NaN, 15).error, "invalid-depth");
  assert.equal(lookupFirstDive(41, 15).error, "outside-depth");
  assert.equal(lookupFirstDive(16, 0).error, "invalid-time");
  assert.equal(lookupSurfaceInterval("G", 75.5).error, "invalid-interval");
  assert.equal(lookupSurfaceInterval("X", 60).error, "invalid-group");
  assert.equal(lookupRepetitiveDive(16, "X").error, "invalid-group");
});
