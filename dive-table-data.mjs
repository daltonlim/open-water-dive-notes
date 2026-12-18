// Metric air-table data from the supplied ISC Dive Planner prototype.
export const GROUPS = "ABCDEFGHIJKLM".split("");

// Depth in metres: [no-decompression limit, bottom times by ending group A–M].
export const FIRST_DIVE = {
  10: [190, [10, 15, 30, 40, 50, 70, 80, 100, 110, 140, 150, 170, 190]],
  12: [170, [5, 15, 25, 30, 40, 50, 70, 80, 100, 110, 130, 150, 170]],
  14: [90, [5, 10, 15, 25, 30, 40, 50, 60, 70, 80, 90, 100]],
  16: [70, [5, 10, 15, 25, 30, 40, 50, 60, 65, 70]],
  18: [60, [5, 10, 15, 20, 25, 30, 40, 50, 55, 60]],
  21: [50, [null, 5, 10, 15, 20, 30, 35, 40, 45, 50]],
  24: [40, [null, 5, 10, 15, 20, 25, 30, 35, 40]],
  26: [35, [null, 5, 10, 14, 17, 23, 27, 35]],
  28: [30, [null, 5, 10, 12, 15, 20, 25, 30]],
  30: [25, [null, 5, 7, 10, 14, 19, 22, 25]],
  34: [20, [null, null, 5, 10, 13, 15, 20]],
  36: [15, [null, null, 5, 10, 12, 15]],
  40: [10, [null, null, 5, 8, 10]],
};

// Starting group: final minute of each band, from the starting group back to A.
export const INTERVAL_ENDS = {
  A: [720],
  B: [200, 720],
  C: [99, 289, 720],
  D: [69, 158, 348, 720],
  E: [54, 117, 204, 394, 720],
  F: [45, 89, 148, 237, 425, 720],
  G: [40, 75, 119, 178, 265, 455, 720],
  H: [36, 66, 101, 143, 200, 289, 479, 720],
  I: [33, 59, 89, 122, 164, 223, 312, 501, 720],
  J: [31, 54, 79, 107, 140, 185, 242, 340, 530, 720],
  K: [28, 49, 71, 95, 123, 159, 201, 259, 348, 538, 720],
  L: [26, 45, 64, 86, 110, 139, 173, 216, 275, 363, 553, 720],
  M: [25, 42, 59, 78, 95, 125, 154, 188, 232, 289, 378, 568, 720],
};

// Depth in metres: residual nitrogen minutes by starting group A–M.
// In the prototype, each adjusted limit equals this depth's NDL minus residual time.
export const RESIDUAL = {
  10: [20, 32, 44, 58, 73, 89, 107, 127, 150, 165, 170, 180, 185],
  12: [6, 15, 22, 32, 42, 52, 62, 74, 86, 99, 118, 137, 159],
  14: [6, 12, 19, 26, 34, 42, 50, 60, 68, 79, 89],
  16: [6, 13, 20, 28, 35, 42, 52, 61, 70],
  18: [5, 11, 17, 24, 30, 36, 44, 52, 60],
  21: [4, 9, 15, 20, 26, 31, 37, 43, 50],
  24: [4, 8, 13, 18, 23, 28, 32, 40],
  26: [4, 7, 12, 17, 21, 26, 30, 35],
  28: [3, 7, 11, 16, 20, 24, 29, 30],
  30: [3, 7, 10, 14, 18, 22, 25],
  34: [3, 6, 10, 13, 16, 20],
  36: [3, 6, 9, 12, 15],
  40: [3, 6, 8, 10],
};

export const DEPTHS = Object.keys(FIRST_DIVE).map(Number);
export const MIN_INTERVAL = 10;

export function tableDepth(depth) {
  if (!Number.isFinite(depth) || depth <= 0) return { error: "invalid-depth" };
  const row = DEPTHS.find((tabulated) => tabulated >= depth);
  return row == null ? { error: "outside-depth" } : { depth: row };
}

export function firstDiveCell(depth, group) {
  const [limit, times] = FIRST_DIVE[depth];
  const time = times[GROUPS.indexOf(group)];
  return time != null && time <= limit ? time : null;
}

export function lookupFirstDive(depth, time) {
  const row = tableDepth(depth);
  if (row.error) return row;
  const [limit] = FIRST_DIVE[row.depth];
  if (!Number.isFinite(time) || time <= 0) return { ...row, limit, error: "invalid-time" };
  if (time > limit) return { ...row, limit, error: "above-limit" };
  const group = GROUPS.find((letter) => (firstDiveCell(row.depth, letter) ?? -Infinity) >= time);
  return { ...row, limit, group, time: firstDiveCell(row.depth, group) };
}

export function intervalBands(start) {
  const column = GROUPS.indexOf(start);
  if (column < 0) return [];
  return INTERVAL_ENDS[start].map((last, index, ends) => ({
    group: GROUPS[column - index],
    first: index === 0 ? MIN_INTERVAL : ends[index - 1] + 1,
    last,
  }));
}

export function lookupSurfaceInterval(start, minutes) {
  const bands = intervalBands(start);
  if (!bands.length) return { error: "invalid-group" };
  if (!Number.isInteger(minutes) || minutes < 0) return { error: "invalid-interval" };
  if (minutes < MIN_INTERVAL) return { error: "short-interval" };
  return bands.find(({ first, last }) => minutes >= first && minutes <= last)
    ?? { error: "outside-interval" };
}

export function repetitiveDiveCell(depth, start) {
  const residual = RESIDUAL[depth]?.[GROUPS.indexOf(start)];
  if (residual == null) return null;
  const [limit] = FIRST_DIVE[depth];
  return { residual, adjusted: limit - residual, limit };
}

export function lookupRepetitiveDive(depth, start) {
  const row = tableDepth(depth);
  if (row.error) return row;
  if (!GROUPS.includes(start)) return { ...row, error: "invalid-group" };
  const pair = repetitiveDiveCell(row.depth, start);
  return pair ? { ...row, ...pair, group: start } : { ...row, error: "no-cell" };
}

export function lookupRepeatEnd(repeat, bottomTime) {
  if (repeat.error) return { error: "no-repeat-cell" };
  if (!Number.isFinite(bottomTime) || bottomTime <= 0) return { error: "invalid-time" };
  const total = repeat.residual + bottomTime;
  if (bottomTime > repeat.adjusted) return { total, error: "above-limit" };
  return { ...lookupFirstDive(repeat.depth, total), total };
}
