import type {
  OptionLetter,
  PracticeQuestion,
  SnbtSubtestCode,
} from "@/lib/supabase/types";

export const OPTION_LETTERS: readonly OptionLetter[] = ["A", "B", "C", "D", "E"];

export interface SnbtTryoutSubtestSpec {
  code: SnbtSubtestCode;
  group: "TPS" | "Literasi";
  questionCount: number;
  durationSeconds: number;
  durationLabel: string;
}

/**
 * Official UTBK-SNBT subtest sequence, question quotas, and isolated timers (total 160 qs / 195 min).
 */
export const UTBK_SUBTEST_SPECS: readonly SnbtTryoutSubtestSpec[] = [
  {
    code: "PU",
    group: "TPS",
    questionCount: 30,
    durationSeconds: 30 * 60,
    durationLabel: "30 menit",
  },
  {
    code: "PPU",
    group: "TPS",
    questionCount: 20,
    durationSeconds: 15 * 60,
    durationLabel: "15 menit",
  },
  {
    code: "PBM",
    group: "TPS",
    questionCount: 20,
    durationSeconds: 25 * 60,
    durationLabel: "25 menit",
  },
  {
    code: "PK",
    group: "TPS",
    questionCount: 20,
    durationSeconds: 20 * 60,
    durationLabel: "20 menit",
  },
  {
    code: "LBI",
    group: "Literasi",
    questionCount: 30,
    durationSeconds: 42 * 60 + 30,
    durationLabel: "42,5 menit",
  },
  {
    code: "LBE",
    group: "Literasi",
    questionCount: 20,
    durationSeconds: 20 * 60,
    durationLabel: "20 menit",
  },
  {
    code: "PM",
    group: "Literasi",
    questionCount: 20,
    durationSeconds: 42 * 60 + 30,
    durationLabel: "42,5 menit",
  },
];

export const UTBK_SUBTEST_SPEC_MAP: Record<SnbtSubtestCode, SnbtTryoutSubtestSpec> = {
  PU: UTBK_SUBTEST_SPECS[0],
  PPU: UTBK_SUBTEST_SPECS[1],
  PBM: UTBK_SUBTEST_SPECS[2],
  PK: UTBK_SUBTEST_SPECS[3],
  LBI: UTBK_SUBTEST_SPECS[4],
  LBE: UTBK_SUBTEST_SPECS[5],
  PM: UTBK_SUBTEST_SPECS[6],
};

/** Active SNBT subtests in official UTBK-SNBT execution order. */
export const ACTIVE_TRYOUT_SUBTESTS: readonly SnbtSubtestCode[] =
  UTBK_SUBTEST_SPECS.map((spec) => spec.code);

export interface TryoutRandomPreset {
  id: "full" | "tps" | "literasi";
  title: string;
  subtitle: string;
  subtests: readonly SnbtSubtestCode[];
  durationMinutes: number;
}

export const TRYOUT_RANDOM_PRESETS: readonly TryoutRandomPreset[] = [
  {
    id: "full",
    title: "Simulasi Resmi SNBT (7 Subtes Terpisah)",
    subtitle:
      "Sesuai urutan & timer resmi UTBK: PU (30m) → PPU (15m) → PBM (25m) → PK (20m) → LBI (42,5m) → LBE (20m) → PM (42,5m).",
    subtests: ["PU", "PPU", "PBM", "PK", "LBI", "LBE", "PM"],
    durationMinutes: 195,
  },
  {
    id: "tps",
    title: "Fokus Tes Potensi Skolastik (4 Subtes Terpisah)",
    subtitle: "PU (30m) → PPU (15m) → PBM (25m) → PK (20m) — total 90 soal.",
    subtests: ["PU", "PPU", "PBM", "PK"],
    durationMinutes: 90,
  },
  {
    id: "literasi",
    title: "Fokus Tes Literasi (3 Subtes Terpisah)",
    subtitle: "LBI (42,5m) → LBE (20m) → PM (42,5m) — total 70 soal.",
    subtests: ["LBI", "LBE", "PM"],
    durationMinutes: 105,
  },
];

export interface SubtestSection<T extends { subtest: SnbtSubtestCode }> {
  subtest: SnbtSubtestCode;
  durationSeconds: number;
  questions: T[];
}

/** Returns true when an option holds real choice text rather than a 4-option placeholder. */
export function hasVisibleOption(optionText: string): boolean {
  const trimmed = optionText.trim();
  return trimmed.length > 0 && trimmed !== "-";
}

/** Extracts option text by option letter from a question object. */
export function getQuestionOptionText(
  question: Pick<
    PracticeQuestion,
    "option_a" | "option_b" | "option_c" | "option_d" | "option_e"
  >,
  letter: OptionLetter,
): string {
  switch (letter) {
    case "A":
      return question.option_a;
    case "B":
      return question.option_b;
    case "C":
      return question.option_c;
    case "D":
      return question.option_d;
    case "E":
      return question.option_e;
  }
}

function getRandomInt(maxExclusive: number): number {
  if (maxExclusive <= 1) return 0;
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return buf[0] % maxExclusive;
  }
  return Math.floor(Math.random() * maxExclusive);
}

/** Returns a new array shuffled via Fisher-Yates without mutating input. */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = getRandomInt(i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

/**
 * Draws official UTBK question counts per selected subtest (e.g. 30 PU, 20 PPU, ...)
 * using round-robin across all topics so every subbab is covered fairly while keeping patterns unique.
 */
export function drawOfficialTryoutQuestions(
  pool: readonly PracticeQuestion[],
  selectedSubtests: readonly SnbtSubtestCode[],
  recentQuestionIds: ReadonlySet<string> = new Set(),
): PracticeQuestion[] {
  const orderedSubtests = ACTIVE_TRYOUT_SUBTESTS.filter((code) =>
    selectedSubtests.includes(code),
  );
  const subtestSet = new Set(orderedSubtests);
  const bySubtestTopic = new Map<SnbtSubtestCode, Map<string, PracticeQuestion[]>>();

  for (const sub of orderedSubtests) {
    bySubtestTopic.set(sub, new Map());
  }

  for (const q of pool) {
    if (!subtestSet.has(q.subtest)) continue;
    const topicMap = bySubtestTopic.get(q.subtest);
    if (!topicMap) continue;
    const bucket = topicMap.get(q.topic) ?? [];
    bucket.push(q);
    topicMap.set(q.topic, bucket);
  }

  const drawnAll: PracticeQuestion[] = [];

  for (const sub of orderedSubtests) {
    const topicMap = bySubtestTopic.get(sub);
    if (!topicMap) continue;

    const targetCount = UTBK_SUBTEST_SPEC_MAP[sub].questionCount;
    const shuffledTopics = shuffleArray(Array.from(topicMap.keys()));

    // Order each topic's questions with unseen items first (randomly shuffled inside unseen/seen)
    const queues = shuffledTopics.map((topic) => {
      const bucket = topicMap.get(topic) ?? [];
      const unseen = shuffleArray(bucket.filter((item) => !recentQuestionIds.has(item.id)));
      const seen = shuffleArray(bucket.filter((item) => recentQuestionIds.has(item.id)));
      return [...unseen, ...seen];
    });

    const pickedForSubtest: PracticeQuestion[] = [];
    while (pickedForSubtest.length < targetCount) {
      let addedInRound = false;
      for (const queue of queues) {
        if (pickedForSubtest.length >= targetCount) break;
        const nextItem = queue.shift();
        if (nextItem) {
          pickedForSubtest.push(nextItem);
          addedInRound = true;
        }
      }
      if (!addedInRound) break;
    }

    drawnAll.push(...shuffleArray(pickedForSubtest));
  }

  return drawnAll;
}

/**
 * Splits a flat tryout question list into ordered, strictly separated per-subtest sections
 * with official UTBK timers (scaling proportionally if a tryout packet uses custom question counts).
 */
export function buildSubtestSections<T extends { subtest: SnbtSubtestCode }>(
  questions: readonly T[],
  fallbackTotalMinutes?: number,
): SubtestSection<T>[] {
  const bySubtest = new Map<SnbtSubtestCode, T[]>();
  for (const q of questions) {
    const list = bySubtest.get(q.subtest) ?? [];
    list.push(q);
    bySubtest.set(q.subtest, list);
  }

  const sections: SubtestSection<T>[] = [];
  const totalCount = questions.length;

  for (const spec of UTBK_SUBTEST_SPECS) {
    const items = bySubtest.get(spec.code);
    if (!items || items.length === 0) continue;

    let durationSeconds = spec.durationSeconds;
    if (
      items.length < spec.questionCount &&
      fallbackTotalMinutes &&
      fallbackTotalMinutes > 0 &&
      totalCount > 0
    ) {
      durationSeconds = Math.max(
        60,
        Math.round((fallbackTotalMinutes * 60 * items.length) / totalCount),
      );
    }

    sections.push({
      subtest: spec.code,
      durationSeconds,
      questions: items,
    });
  }

  return sections;
}

/** Computes total duration in minutes (rounded) for a selected subtest combination. */
export function computeSubtestsDurationMinutes(
  selectedSubtests: readonly SnbtSubtestCode[],
): number {
  const totalSec = ACTIVE_TRYOUT_SUBTESTS.filter((c) =>
    selectedSubtests.includes(c),
  ).reduce((acc, code) => acc + UTBK_SUBTEST_SPEC_MAP[code].durationSeconds, 0);
  return Math.round((totalSec / 60) * 10) / 10;
}

/** Computes official UTBK question quota sum for selected subtests. */
export function computeSubtestsQuestionCount(
  selectedSubtests: readonly SnbtSubtestCode[],
): number {
  return ACTIVE_TRYOUT_SUBTESTS.filter((c) =>
    selectedSubtests.includes(c),
  ).reduce((acc, code) => acc + UTBK_SUBTEST_SPEC_MAP[code].questionCount, 0);
}

/** Formats duration in minutes cleanly in Indonesian (e.g. 42,5 menit / 195 menit). */
export function formatMinutesId(minutes: number): string {
  return `${minutes.toLocaleString("id-ID")} menit`;
}

/** Computes SNBT 200-1000 scaled score matching Supabase `submit_tryout_attempt`. */
export function computeSnbtScore(
  correctCount: number,
  totalQuestions: number,
): number {
  if (totalQuestions <= 0) return 0;
  return Math.round(200 + (correctCount / totalQuestions) * 800);
}

/**
 * Resolves exact active section index and remaining seconds when resuming a persisted draft
 * across page reloads, fast-forwarding any subtests whose time elapsed while offline.
 */
export function resolveRestoredSectionState<T extends { subtest: SnbtSubtestCode }>(
  sections: readonly SubtestSection<T>[],
  savedSectionIndex: number,
  savedSectionStartedAtMs: number,
  savedAccumulatedSeconds: number,
  nowMs: number = Date.now(),
): {
  sectionIndex: number;
  sectionStartedAtMs: number;
  sectionSecondsLeft: number;
  accumulatedElapsedSeconds: number;
  allExpired: boolean;
} {
  let idx = Math.max(0, Math.min(savedSectionIndex, Math.max(0, sections.length - 1)));
  let accumulated = Math.max(0, savedAccumulatedSeconds);
  let elapsedFromSavedStart = Math.max(
    0,
    Math.floor((nowMs - savedSectionStartedAtMs) / 1000),
  );

  while (idx < sections.length) {
    const budget = sections[idx].durationSeconds;
    if (elapsedFromSavedStart < budget) {
      return {
        sectionIndex: idx,
        sectionStartedAtMs: nowMs - elapsedFromSavedStart * 1000,
        sectionSecondsLeft: Math.max(1, budget - elapsedFromSavedStart),
        accumulatedElapsedSeconds: accumulated,
        allExpired: false,
      };
    }
    accumulated += budget;
    elapsedFromSavedStart -= budget;
    idx += 1;
  }

  return {
    sectionIndex: Math.max(0, sections.length - 1),
    sectionStartedAtMs: nowMs,
    sectionSecondsLeft: 0,
    accumulatedElapsedSeconds: accumulated,
    allExpired: true,
  };
}
