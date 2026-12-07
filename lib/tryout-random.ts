import type {
  OptionLetter,
  PracticeQuestion,
  SnbtSubtestCode,
} from "@/lib/supabase/types";

export const OPTION_LETTERS: readonly OptionLetter[] = ["A", "B", "C", "D", "E"];

/** Active SNBT subtests available in the 770-question Tryout pool. */
export const ACTIVE_TRYOUT_SUBTESTS: readonly SnbtSubtestCode[] = [
  "PK",
  "PU",
  "PPU",
  "PBM",
  "LBI",
  "LBE",
];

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
    title: "Simulasi Lengkap (6 Subtes Aktif)",
    subtitle: "PK, PU, PPU, PBM, LBI, dan LBE — 1 soal acak per sub-materi.",
    subtests: ["PK", "PU", "PPU", "PBM", "LBI", "LBE"],
    durationMinutes: 90,
  },
  {
    id: "tps",
    title: "Fokus TPS & Kuantitatif",
    subtitle: "PK, PU, PPU, dan PBM — melatih kuantitatif, logika, dan bahasa.",
    subtests: ["PK", "PU", "PPU", "PBM"],
    durationMinutes: 60,
  },
  {
    id: "literasi",
    title: "Fokus Literasi Bahasa",
    subtitle: "LBI dan LBE — kecepatan baca dan analisis wacana.",
    subtests: ["LBI", "LBE"],
    durationMinutes: 40,
  },
];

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
 * Draws exactly 1 random question per `(subtest, topic)` subbab from the pool,
 * prioritizing questions outside `recentQuestionIds` before repeating.
 */
export function drawRandomQuestionsPerSubbab(
  pool: readonly PracticeQuestion[],
  selectedSubtests: readonly SnbtSubtestCode[],
  recentQuestionIds: ReadonlySet<string> = new Set(),
  shuffleAcrossSubtests = false,
): PracticeQuestion[] {
  const subtestSet = new Set(selectedSubtests);
  const bySubtestTopic = new Map<SnbtSubtestCode, Map<string, PracticeQuestion[]>>();

  for (const sub of selectedSubtests) {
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

  const pickedBySubtest: PracticeQuestion[] = [];

  for (const sub of selectedSubtests) {
    const topicMap = bySubtestTopic.get(sub);
    if (!topicMap) continue;

    const pickedForSubtest: PracticeQuestion[] = [];
    for (const bucket of topicMap.values()) {
      const unseen = bucket.filter((item) => !recentQuestionIds.has(item.id));
      const candidates = unseen.length > 0 ? unseen : bucket;
      const chosen = candidates[getRandomInt(candidates.length)];
      if (chosen) pickedForSubtest.push(chosen);
    }

    // Shuffle topic order inside each subtest so exam sequence always varies
    pickedBySubtest.push(...shuffleArray(pickedForSubtest));
  }

  return shuffleAcrossSubtests
    ? shuffleArray(pickedBySubtest)
    : pickedBySubtest;
}

/** Computes SNBT 200-1000 scaled score matching Supabase `submit_tryout_attempt`. */
export function computeSnbtScore(
  correctCount: number,
  totalQuestions: number,
): number {
  if (totalQuestions <= 0) return 0;
  return Math.round(200 + (correctCount / totalQuestions) * 800);
}

/** Computes recommended duration (minutes) proportional to subtest topic count. */
export function estimateDurationMinutes(questionCount: number): number {
  if (questionCount <= 0) return 15;
  return Math.max(15, Math.ceil((questionCount * 1.15) / 5) * 5);
}
