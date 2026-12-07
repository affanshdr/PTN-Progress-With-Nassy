"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNassy } from "@/components/frontend/NassyProvider";
import { RichFormattedText } from "@/components/frontend/RichFormattedText";
import { SeparatedSubtestExamRunner } from "@/components/frontend/SeparatedSubtestExamRunner";
import { formatSecondsAsClock, SNBT_SUBTEST_MAP } from "@/lib/progress-utils";
import type {
  OptionLetter,
  PracticeQuestion,
  SnbtSubtestCode,
} from "@/lib/supabase/types";
import {
  ACTIVE_TRYOUT_SUBTESTS,
  buildSubtestSections,
  computeSnbtScore,
  computeSubtestsDurationMinutes,
  computeSubtestsQuestionCount,
  drawOfficialTryoutQuestions,
  formatMinutesId,
  getQuestionOptionText,
  hasVisibleOption,
  OPTION_LETTERS,
  resolveRestoredSectionState,
  TRYOUT_RANDOM_PRESETS,
  UTBK_SUBTEST_SPEC_MAP,
  type SubtestSection,
} from "@/lib/tryout-random";

const DRAFT_STORAGE_KEY = "nassy_random_tryout_draft_v2";
const RECENT_IDS_STORAGE_KEY = "nassy_random_tryout_recent_ids_v1";
const HISTORY_STORAGE_KEY = "nassy_random_tryout_history_v1";

interface RandomTryoutDraft {
  questionIds: string[];
  subtests: SnbtSubtestCode[];
  answers: Record<string, OptionLetter>;
  flaggedIds: string[];
  sectionIndex: number;
  sectionStartedAtMs: number;
  accumulatedElapsedSeconds: number;
}

interface RandomTryoutResult {
  questions: PracticeQuestion[];
  answers: Record<string, OptionLetter>;
  durationSeconds: number;
  score: number;
  correctCount: number;
}

interface RandomTryoutHistoryEntry {
  finishedAt: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  subtests: SnbtSubtestCode[];
}

function loadJsonStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveJsonStorage<T>(key: string, value: T | null): void {
  if (typeof window === "undefined") return;
  try {
    if (value === null) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, JSON.stringify(value));
    }
  } catch {
    // Ignore storage quota errors cleanly
  }
}

/**
 * Randomized UTBK-SNBT Tryout simulator backed by the 900-question Tryout pool.
 * Subtests execute strictly in sequence with isolated timers and permanent lock on advance.
 */
export function RandomTryoutView() {
  const { showToast } = useNassy();

  const [pool, setPool] = useState<PracticeQuestion[]>([]);
  const [isLoadingPool, setIsLoadingPool] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [selectedSubtests, setSelectedSubtests] = useState<SnbtSubtestCode[]>([
    ...ACTIVE_TRYOUT_SUBTESTS,
  ]);
  const [savedDraft, setSavedDraft] = useState<RandomTryoutDraft | null>(null);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [history, setHistory] = useState<RandomTryoutHistoryEntry[]>([]);

  const [activeSections, setActiveSections] = useState<
    SubtestSection<PracticeQuestion>[]
  >([]);
  const [sectionIndex, setSectionIndex] = useState(0);
  const [activeIndexInSection, setActiveIndexInSection] = useState(0);
  const [sectionSecondsLeft, setSectionSecondsLeft] = useState<number | null>(
    null,
  );
  const [answers, setAnswers] = useState<Record<string, OptionLetter>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [result, setResult] = useState<RandomTryoutResult | null>(null);

  const sectionStartedAtRef = useRef<number>(0);
  const accumulatedSecondsRef = useRef<number>(0);
  const activeSubtestsRef = useRef<SnbtSubtestCode[]>([
    ...ACTIVE_TRYOUT_SUBTESTS,
  ]);
  const sectionTimeoutFiredRef = useRef(false);

  useEffect(() => {
    let active = true;

    async function loadPoolAndLocalState() {
      try {
        const res = await fetch("/data/bank-tryout-gdrive.json");
        if (!res.ok) {
          throw new Error("Gagal memuat bank soal Tryout.");
        }
        const loaded = (await res.json()) as PracticeQuestion[];
        if (!active) return;

        const draft = loadJsonStorage<RandomTryoutDraft | null>(
          DRAFT_STORAGE_KEY,
          null,
        );
        const recent = loadJsonStorage<string[]>(RECENT_IDS_STORAGE_KEY, []);
        const prevHistory = loadJsonStorage<RandomTryoutHistoryEntry[]>(
          HISTORY_STORAGE_KEY,
          [],
        );

        setPool(loaded);
        setSavedDraft(
          draft && Array.isArray(draft.questionIds) && draft.questionIds.length > 0
            ? draft
            : null,
        );
        setRecentIds(Array.isArray(recent) ? recent : []);
        setHistory(Array.isArray(prevHistory) ? prevHistory : []);
        setLoadError(null);
      } catch (err) {
        if (!active) return;
        setLoadError(
          err instanceof Error ? err.message : "Gagal memuat data soal Tryout.",
        );
      } finally {
        if (active) setIsLoadingPool(false);
      }
    }

    void loadPoolAndLocalState();
    return () => {
      active = false;
    };
  }, []);

  const persistDraft = useCallback(
    (
      sections: readonly SubtestSection<PracticeQuestion>[],
      nextSectionIdx: number,
      nextAnswers: Record<string, OptionLetter>,
      nextFlags: string[],
    ) => {
      const ids = sections.flatMap((s) => s.questions.map((q) => q.id));
      saveJsonStorage<RandomTryoutDraft>(DRAFT_STORAGE_KEY, {
        questionIds: ids,
        subtests: activeSubtestsRef.current,
        answers: nextAnswers,
        flaggedIds: nextFlags,
        sectionIndex: nextSectionIdx,
        sectionStartedAtMs: sectionStartedAtRef.current,
        accumulatedElapsedSeconds: accumulatedSecondsRef.current,
      });
    },
    [],
  );

  const finalizeAttempt = useCallback(
    (
      sections: readonly SubtestSection<PracticeQuestion>[],
      finalAnswers: Record<string, OptionLetter>,
      totalElapsedSeconds: number,
    ) => {
      const flatQuestions = sections.flatMap((sec) => sec.questions);
      if (flatQuestions.length === 0) return;

      let correctCount = 0;
      for (const q of flatQuestions) {
        if (finalAnswers[q.id] === q.correct_option) {
          correctCount += 1;
        }
      }

      const totalQuestions = flatQuestions.length;
      const score = computeSnbtScore(correctCount, totalQuestions);

      saveJsonStorage(DRAFT_STORAGE_KEY, null);
      setSavedDraft(null);

      const nextRecent = Array.from(
        new Set([...recentIds, ...flatQuestions.map((q) => q.id)]),
      ).slice(-650);
      setRecentIds(nextRecent);
      saveJsonStorage(RECENT_IDS_STORAGE_KEY, nextRecent);

      const entry: RandomTryoutHistoryEntry = {
        finishedAt: new Date().toISOString(),
        score,
        correctCount,
        totalQuestions,
        subtests: [...activeSubtestsRef.current],
      };
      const nextHistory = [entry, ...history].slice(0, 8);
      setHistory(nextHistory);
      saveJsonStorage(HISTORY_STORAGE_KEY, nextHistory);

      setResult({
        questions: flatQuestions,
        answers: finalAnswers,
        durationSeconds: Math.max(1, totalElapsedSeconds),
        score,
        correctCount,
      });
      setActiveSections([]);
      setSectionSecondsLeft(null);
      showToast(`Tryout selesai! Skor SNBT kamu: ${score}`);
    },
    [history, recentIds, showToast],
  );

  const advanceOrFinalize = useCallback(
    (timedOut = false) => {
      const currSec = activeSections[sectionIndex];
      if (!currSec) return;

      const spentInCurr = timedOut
        ? currSec.durationSeconds
        : Math.min(
            currSec.durationSeconds,
            Math.max(
              1,
              Math.floor((Date.now() - sectionStartedAtRef.current) / 1000),
            ),
          );
      const nextAccumulated = accumulatedSecondsRef.current + spentInCurr;
      accumulatedSecondsRef.current = nextAccumulated;

      if (sectionIndex < activeSections.length - 1) {
        const nextIdx = sectionIndex + 1;
        const nextSection = activeSections[nextIdx];
        sectionStartedAtRef.current = Date.now();
        sectionTimeoutFiredRef.current = false;

        setSectionIndex(nextIdx);
        setActiveIndexInSection(0);
        setSectionSecondsLeft(nextSection.durationSeconds);
        persistDraft(activeSections, nextIdx, answers, flaggedIds);
        showToast(
          timedOut
            ? `Waktu ${currSec.subtest} habis — masuk ke ${nextSection.subtest}.`
            : `Subtes ${currSec.subtest} dikunci. Lanjut ke ${nextSection.subtest}!`,
        );
        return;
      }

      finalizeAttempt(activeSections, answers, nextAccumulated);
    },
    [
      activeSections,
      answers,
      finalizeAttempt,
      flaggedIds,
      persistDraft,
      sectionIndex,
      showToast,
    ],
  );

  // Per-subtest countdown timer
  useEffect(() => {
    if (
      activeSections.length === 0 ||
      sectionSecondsLeft === null ||
      result !== null
    ) {
      return;
    }

    if (sectionSecondsLeft <= 0) {
      if (!sectionTimeoutFiredRef.current) {
        sectionTimeoutFiredRef.current = true;
        const timerId = window.setTimeout(() => {
          advanceOrFinalize(true);
        }, 0);
        return () => window.clearTimeout(timerId);
      }
      return;
    }

    const interval = window.setInterval(() => {
      setSectionSecondsLeft((prev) =>
        prev === null ? null : Math.max(0, prev - 1),
      );
    }, 1000);
    return () => window.clearInterval(interval);
  }, [activeSections.length, advanceOrFinalize, result, sectionSecondsLeft]);

  function startNewRandomTryout(
    subtestsToUse: readonly SnbtSubtestCode[] = selectedSubtests,
  ) {
    if (pool.length === 0 || subtestsToUse.length === 0) return;

    const drawn = drawOfficialTryoutQuestions(
      pool,
      subtestsToUse,
      new Set(recentIds),
    );
    const sections = buildSubtestSections(drawn);
    if (sections.length === 0) return;

    const nowMs = Date.now();
    sectionStartedAtRef.current = nowMs;
    accumulatedSecondsRef.current = 0;
    activeSubtestsRef.current = sections.map((s) => s.subtest);
    sectionTimeoutFiredRef.current = false;

    setResult(null);
    setAnswers({});
    setFlaggedIds([]);
    setActiveSections(sections);
    setSectionIndex(0);
    setActiveIndexInSection(0);
    setSectionSecondsLeft(sections[0].durationSeconds);
    persistDraft(sections, 0, {}, []);
  }

  function resumeSavedDraft() {
    if (!savedDraft || pool.length === 0) return;
    const byId = new Map(pool.map((q) => [q.id, q]));
    const restored = savedDraft.questionIds
      .map((id) => byId.get(id))
      .filter((item): item is PracticeQuestion => Boolean(item));

    const sections = buildSubtestSections(restored);
    if (sections.length === 0) {
      saveJsonStorage(DRAFT_STORAGE_KEY, null);
      setSavedDraft(null);
      return;
    }

    activeSubtestsRef.current = sections.map((s) => s.subtest);
    const resolved = resolveRestoredSectionState(
      sections,
      savedDraft.sectionIndex ?? 0,
      savedDraft.sectionStartedAtMs ?? Date.now(),
      savedDraft.accumulatedElapsedSeconds ?? 0,
    );

    if (resolved.allExpired) {
      finalizeAttempt(
        sections,
        savedDraft.answers ?? {},
        resolved.accumulatedElapsedSeconds,
      );
      return;
    }

    sectionStartedAtRef.current = resolved.sectionStartedAtMs;
    accumulatedSecondsRef.current = resolved.accumulatedElapsedSeconds;
    sectionTimeoutFiredRef.current = false;

    setResult(null);
    setAnswers(savedDraft.answers ?? {});
    setFlaggedIds(savedDraft.flaggedIds ?? []);
    setActiveSections(sections);
    setSectionIndex(resolved.sectionIndex);
    setActiveIndexInSection(0);
    setSectionSecondsLeft(resolved.sectionSecondsLeft);
  }

  function toggleSubtestSelection(code: SnbtSubtestCode) {
    const exists = selectedSubtests.includes(code);
    if (exists && selectedSubtests.length === 1) return;

    const next = exists
      ? selectedSubtests.filter((s) => s !== code)
      : ACTIVE_TRYOUT_SUBTESTS.filter(
          (s) => s === code || selectedSubtests.includes(s),
        );
    setSelectedSubtests(next);
  }

  if (isLoadingPool) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-white p-10 text-center text-sm text-[var(--muted)]">
        Menyiapkan 900 soal Bank Tryout...
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-[#ffd4d4] bg-[#fff1f1] p-6 text-sm text-[#a52b36]">
          {loadError}
        </div>
        <Link
          href="/tryout"
          className="inline-block rounded-lg border border-[var(--border)] bg-white px-4 py-2 text-xs font-bold text-[var(--navy)]"
        >
          ← Kembali ke Tryout Mingguan
        </Link>
      </div>
    );
  }

  if (result) {
    return (
      <RandomTryoutResultReview
        result={result}
        onStartAnother={() => startNewRandomTryout(activeSubtestsRef.current)}
        onBackToSetup={() => setResult(null)}
      />
    );
  }

  if (activeSections.length > 0) {
    return (
      <SeparatedSubtestExamRunner
        headerBadge="Tryout Acak Resmi SNBT"
        title={`Simulasi Terpisah Per Subtes (${activeSections.length} Bagian)`}
        sections={activeSections}
        sectionIndex={sectionIndex}
        activeIndexInSection={activeIndexInSection}
        sectionSecondsLeft={sectionSecondsLeft ?? 0}
        answers={answers}
        flaggedIds={flaggedIds}
        finalSubmitLabel="Ya, Kumpulkan & Nilai"
        onSelectIndexInSection={setActiveIndexInSection}
        onSelectOption={(questionId, option) => {
          const next = { ...answers, [questionId]: option };
          setAnswers(next);
          persistDraft(activeSections, sectionIndex, next, flaggedIds);
        }}
        onToggleFlag={(questionId) => {
          const nextFlags = flaggedIds.includes(questionId)
            ? flaggedIds.filter((id) => id !== questionId)
            : [...flaggedIds, questionId];
          setFlaggedIds(nextFlags);
          persistDraft(activeSections, sectionIndex, answers, nextFlags);
        }}
        onAdvanceOrSubmit={() => advanceOrFinalize(false)}
      />
    );
  }

  const orderedSelected = ACTIVE_TRYOUT_SUBTESTS.filter((c) =>
    selectedSubtests.includes(c),
  );
  const estimatedQuestionCount = computeSubtestsQuestionCount(orderedSelected);
  const estimatedDurationMin = computeSubtestsDurationMinutes(orderedSelected);
  const recentSetCount = new Set(recentIds).size;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/tryout" className="text-xs font-bold text-[var(--blue)]">
            ← Kembali ke Tryout Mingguan
          </Link>
          <h1 className="mt-1 text-2xl font-bold text-[var(--ink)] sm:text-[28px]">
            Tryout Acak Resmi SNBT (Dipisah Per Subtes)
          </h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Mengikuti format UTBK-SNBT sesungguhnya: setiap subtes dikerjakan{" "}
            <strong>terpisah berurutan dengan timer masing-masing</strong> (tidak
            digabung), dan soal ditarik acak dari {pool.length} bank soal Tryout.
          </p>
        </div>
      </div>

      {savedDraft && (
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#bfd4ff] bg-[var(--blue-soft)] p-4 sm:flex-row sm:items-center">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wide text-[var(--blue)]">
              Sesi Belum Selesai Ditemukan
            </div>
            <p className="mt-0.5 text-sm font-semibold text-[var(--navy)]">
              {Object.keys(savedDraft.answers ?? {}).length} dari{" "}
              {savedDraft.questionIds.length} soal sudah dijawab. Kamu bisa
              lanjutkan atau mulai paket acak baru.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                saveJsonStorage(DRAFT_STORAGE_KEY, null);
                setSavedDraft(null);
              }}
              className="cursor-pointer rounded-lg border border-[var(--border)] bg-white px-3.5 py-2 text-xs font-bold text-[var(--muted)]"
            >
              Buang Draf
            </button>
            <button
              type="button"
              onClick={resumeSavedDraft}
              className="cursor-pointer rounded-lg bg-[var(--navy)] px-4 py-2 text-xs font-extrabold text-white transition hover:bg-[var(--blue)]"
            >
              Lanjutkan Sesi →
            </button>
          </div>
        </div>
      )}

      {/* Mode Presets */}
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
        {TRYOUT_RANDOM_PRESETS.map((preset) => {
          const isSelected =
            selectedSubtests.length === preset.subtests.length &&
            preset.subtests.every((s) => selectedSubtests.includes(s));
          const presetQuestionTotal = computeSubtestsQuestionCount(
            preset.subtests,
          );

          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => setSelectedSubtests([...preset.subtests])}
              className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
                isSelected
                  ? "border-[var(--blue)] bg-[var(--blue-soft)]/50 ring-1 ring-[var(--blue)]"
                  : "border-[var(--border)] bg-white hover:border-[#b9ccee]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--blue)]">
                  {presetQuestionTotal} Soal · {formatMinutesId(preset.durationMinutes)}
                </span>
                {isSelected && (
                  <span className="text-xs font-extrabold text-[var(--blue)]">
                    Terpilih ✓
                  </span>
                )}
              </div>
              <div className="mt-2.5 text-sm font-extrabold text-[var(--navy)]">
                {preset.title}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                {preset.subtitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Subtest Sequence, Quota & Timer Breakdown */}
      <div className="rounded-2xl border border-[var(--border)] bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-extrabold text-[var(--navy)]">
              Rincian Subtes &amp; Timer Terpisah (SNBT Resmi)
            </h2>
            <p className="text-xs text-[var(--muted)]">
              Klik subtes untuk memilih fokus tertentu, atau gunakan preset penuh
              di atas. Setiap subtes terkunci otomatis setelah dikumpulkan / waktu
              habis.
            </p>
          </div>
          <span className="rounded-lg bg-[#f3f6fb] px-3 py-1.5 text-xs font-bold text-[var(--navy)]">
            {recentSetCount}/{pool.length} soal unik sudah pernah ditarik
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {ACTIVE_TRYOUT_SUBTESTS.map((code, seqIdx) => {
            const active = selectedSubtests.includes(code);
            const spec = UTBK_SUBTEST_SPEC_MAP[code];
            const info = SNBT_SUBTEST_MAP[code];
            return (
              <button
                key={code}
                type="button"
                onClick={() => toggleSubtestSelection(code)}
                className={`cursor-pointer rounded-xl border p-3 text-left transition ${
                  active
                    ? "border-[var(--blue)] bg-[var(--blue-soft)]/50"
                    : "border-[var(--border)] bg-[#fafbfe] opacity-65 hover:opacity-100"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[var(--blue)]">
                    {seqIdx + 1}. {code} ({spec.group})
                  </span>
                  <span className="text-[11px] font-bold text-[var(--navy)]">
                    {spec.questionCount} soal · {spec.durationLabel}
                  </span>
                </div>
                <div className="mt-1 truncate text-xs font-bold text-[var(--ink)]">
                  {info?.name}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-col justify-between gap-3 border-t border-[var(--border)] pt-4 sm:flex-row sm:items-center">
          <div className="text-xs text-[var(--muted)]">
            Urutan pengerjaan:{" "}
            <strong className="text-[var(--navy)]">
              {orderedSelected.join(" → ")}
            </strong>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="text-right text-xs text-[var(--muted)]">
              <strong className="text-sm text-[var(--navy)]">
                {estimatedQuestionCount} Soal
              </strong>{" "}
              · Total {formatMinutesId(estimatedDurationMin)}
            </div>
            <button
              type="button"
              onClick={() => startNewRandomTryout(orderedSelected)}
              className="cursor-pointer rounded-xl bg-[var(--navy)] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[var(--blue)]"
            >
              Mulai Tryout Terpisah →
            </button>
          </div>
        </div>
      </div>

      {/* Recent Random Attempts History */}
      {history.length > 0 && (
        <div className="rounded-2xl border border-[var(--border)] bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold text-[var(--navy)]">
              Riwayat Tryout Acak Terakhir
            </h2>
            <button
              type="button"
              onClick={() => {
                saveJsonStorage(RECENT_IDS_STORAGE_KEY, null);
                setRecentIds([]);
              }}
              className="cursor-pointer text-xs font-bold text-[var(--blue)] hover:underline"
            >
              Reset Riwayat Soal Unik
            </button>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {history.slice(0, 4).map((item, idx) => (
              <div
                key={`${item.finishedAt}-${idx}`}
                className="rounded-xl border border-[var(--border)] bg-[#fafbfe] p-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-extrabold text-[var(--blue)]">
                    {item.score}
                  </span>
                  <span className="text-[11px] font-bold text-[var(--muted)]">
                    {item.correctCount}/{item.totalQuestions} benar
                  </span>
                </div>
                <div className="mt-1 truncate text-[11px] font-semibold text-[var(--navy)]">
                  {item.subtests.join(" → ")}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function RandomTryoutResultReview({
  result,
  onStartAnother,
  onBackToSetup,
}: {
  result: RandomTryoutResult;
  onStartAnother: () => void;
  onBackToSetup: () => void;
}) {
  const [filterMode, setFilterMode] = useState<"ALL" | "WRONG" | "CORRECT">(
    "ALL",
  );

  const totalQuestions = result.questions.length;
  const accuracy =
    totalQuestions > 0
      ? Math.round((result.correctCount / totalQuestions) * 100)
      : 0;

  const subtestStats = useMemo(() => {
    const map = new Map<SnbtSubtestCode, { correct: number; total: number }>();
    for (const q of result.questions) {
      const curr = map.get(q.subtest) ?? { correct: 0, total: 0 };
      curr.total += 1;
      if (result.answers[q.id] === q.correct_option) {
        curr.correct += 1;
      }
      map.set(q.subtest, curr);
    }
    return map;
  }, [result]);

  const missedTopics = useMemo(
    () =>
      result.questions.filter(
        (q) => result.answers[q.id] !== q.correct_option,
      ),
    [result],
  );

  const filteredQuestions = useMemo(() => {
    return result.questions.filter((q) => {
      const isRight = result.answers[q.id] === q.correct_option;
      if (filterMode === "WRONG") return !isRight;
      if (filterMode === "CORRECT") return isRight;
      return true;
    });
  }, [filterMode, result]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={onBackToSetup}
            className="cursor-pointer text-xs font-bold text-[var(--blue)] hover:underline"
          >
            ← Atur Paket / Kembali ke Konfigurasi
          </button>
          <h1 className="mt-1 text-2xl font-bold text-[var(--ink)] sm:text-[28px]">
            Hasil &amp; Pembahasan Tryout SNBT
          </h1>
        </div>

        <button
          type="button"
          onClick={onStartAnother}
          className="cursor-pointer rounded-xl bg-[var(--navy)] px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-[var(--blue)]"
        >
          Acak Paket Baru Sekarang →
        </button>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-2xl border border-[var(--border)] bg-white p-4">
          <div className="text-xs text-[var(--muted)]">Skor SNBT</div>
          <div className="mt-1 text-2xl font-extrabold text-[var(--blue)] sm:text-3xl">
            {result.score}
          </div>
          <div className="text-[11px] text-[var(--muted)]">Skala 200–1000</div>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-white p-4">
          <div className="text-xs text-[var(--muted)]">Jawaban Benar</div>
          <div className="mt-1 text-2xl font-extrabold text-[#147a4b] sm:text-3xl">
            {result.correctCount}/{totalQuestions}
          </div>
          <div className="text-[11px] text-[var(--muted)]">
            {missedTopics.length} soal perlu evaluasi
          </div>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-white p-4">
          <div className="text-xs text-[var(--muted)]">Akurasi</div>
          <div className="mt-1 text-2xl font-extrabold text-[var(--ink)] sm:text-3xl">
            {accuracy}%
          </div>
          <div className="text-[11px] text-[var(--muted)]">Ketepatan</div>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-white p-4">
          <div className="text-xs text-[var(--muted)]">Total Waktu Pakai</div>
          <div className="mt-1 text-2xl font-extrabold text-[var(--ink)] sm:text-3xl">
            {formatSecondsAsClock(result.durationSeconds)}
          </div>
          <div className="text-[11px] text-[var(--muted)]">Akumulasi subtes</div>
        </div>
      </div>

      {/* Subtest Breakdown */}
      <div className="rounded-2xl border border-[var(--border)] bg-white p-5">
        <h2 className="text-base font-bold text-[var(--ink)]">
          Analisis Per Subtes
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ACTIVE_TRYOUT_SUBTESTS.map((code) => {
            const stat = subtestStats.get(code);
            if (!stat) return null;
            const pct =
              stat.total > 0
                ? Math.round((stat.correct / stat.total) * 100)
                : 0;
            return (
              <div
                key={code}
                className="rounded-xl border border-[var(--border)] bg-[#fafbfe] p-3.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[var(--blue)]">
                    {code}
                  </span>
                  <span className="text-xs font-extrabold text-[var(--navy)]">
                    {stat.correct}/{stat.total} ({pct}%)
                  </span>
                </div>
                <div className="mt-1 truncate text-xs font-semibold text-[var(--ink)]">
                  {SNBT_SUBTEST_MAP[code]?.name}
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#e6edf7]">
                  <div
                    className="h-full rounded-full bg-[var(--blue)]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Missed Subbab Quick Diagnostic */}
      {missedTopics.length > 0 && (
        <div className="rounded-2xl border border-[#f5d5a7] bg-[#fffaf0] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold text-[#8a5200]">
              Sub-Materi Yang Perlu Dipelajari Ulang ({missedTopics.length} Soal)
            </h2>
            <Link
              href="/bank-soal"
              className="text-xs font-bold text-[var(--blue)] hover:underline"
            >
              Latihan Ulang di Bank Soal →
            </Link>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {Array.from(
              new Map(
                missedTopics.map((q) => [`${q.subtest}|${q.topic}`, q]),
              ).values(),
            ).map((q) => (
              <span
                key={`${q.subtest}-${q.topic}`}
                className="rounded-lg border border-[#efd9b0] bg-white px-2.5 py-1 text-xs font-semibold text-[var(--navy)]"
              >
                <strong className="text-[var(--blue)]">{q.subtest}</strong> ·{" "}
                {q.topic}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Filter & Explanations */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-[var(--ink)]">
            Pembahasan Lengkap ({filteredQuestions.length})
          </h2>
          <div className="flex gap-2">
            {(
              [
                { key: "ALL", label: `Semua (${totalQuestions})` },
                { key: "WRONG", label: `Salah/Kosong (${missedTopics.length})` },
                {
                  key: "CORRECT",
                  label: `Benar (${result.correctCount})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilterMode(tab.key)}
                className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                  filterMode === tab.key
                    ? "border-[var(--blue)] bg-[var(--blue-soft)] text-[var(--blue)]"
                    : "border-[var(--border)] bg-white text-[var(--muted)]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredQuestions.map((item) => {
          const globalIndex =
            result.questions.findIndex((q) => q.id === item.id) + 1;
          const userAnswer = result.answers[item.id];
          const isCorrect = userAnswer === item.correct_option;

          return (
            <article
              key={item.id}
              className="rounded-2xl border border-[var(--border)] bg-white p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[var(--blue-soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--blue)]">
                    #{globalIndex} · {item.subtest}
                  </span>
                  <span className="rounded-full bg-[#f3f6fb] px-2.5 py-0.5 text-xs font-semibold text-[var(--navy)]">
                    {item.topic}
                  </span>
                  <span className="rounded-full border border-[var(--border)] px-2 py-0.5 text-[11px] font-bold text-[var(--muted)]">
                    {item.difficulty}
                  </span>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    isCorrect
                      ? "bg-[#e7f8ee] text-[#147a4b]"
                      : "bg-[#fff1f1] text-[#a52b36]"
                  }`}
                >
                  {isCorrect
                    ? "✓ Benar"
                    : userAnswer
                      ? `✕ Jawabanmu ${userAnswer} · Kunci ${item.correct_option}`
                      : `✕ Kosong · Kunci ${item.correct_option}`}
                </span>
              </div>

              <RichFormattedText
                as="div"
                text={item.question_text}
                className="mt-3 space-y-2 text-sm leading-relaxed font-medium text-[var(--ink)]"
              />

              <div className="mt-3 space-y-1.5 text-sm">
                {OPTION_LETTERS.filter(
                  (letter) =>
                    letter !== "E" ||
                    hasVisibleOption(getQuestionOptionText(item, letter)),
                ).map((letter) => {
                  const optText = getQuestionOptionText(item, letter);
                  const isKey = item.correct_option === letter;
                  const isUserPick = userAnswer === letter;

                  return (
                    <div
                      key={letter}
                      className={`flex items-start gap-2.5 rounded-xl border px-3 py-2 ${
                        isKey
                          ? "border-[#bfe7cf] bg-[#f4fbf7]"
                          : isUserPick
                            ? "border-[#ffd4d4] bg-[#fff5f5]"
                            : "border-[#edf1f7] bg-[#fafbfe]"
                      }`}
                    >
                      <span className="mt-0.5 text-xs font-extrabold text-[var(--navy)]">
                        {letter}.
                      </span>
                      <RichFormattedText
                        text={optText}
                        className="min-w-0 flex-1 text-sm text-[var(--ink)]"
                      />
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 rounded-xl border border-[var(--border)] bg-[#fafbfe] p-3.5 text-xs leading-relaxed text-[var(--muted)]">
                <strong className="text-[var(--navy)]">Pembahasan:</strong>
                <RichFormattedText
                  text={item.explanation}
                  className="mt-1 space-y-1.5 text-xs leading-relaxed text-[var(--muted)]"
                />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
