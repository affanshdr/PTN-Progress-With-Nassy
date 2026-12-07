"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { RichFormattedText } from "@/components/frontend/RichFormattedText";
import { formatSecondsAsClock, SNBT_SUBTEST_MAP } from "@/lib/progress-utils";
import type {
  OptionLetter,
  PracticeQuestion,
  SnbtSubtestCode,
} from "@/lib/supabase/types";
import {
  ACTIVE_TRYOUT_SUBTESTS,
  computeSnbtScore,
  drawRandomQuestionsPerSubbab,
  estimateDurationMinutes,
  getQuestionOptionText,
  hasVisibleOption,
  OPTION_LETTERS,
  TRYOUT_RANDOM_PRESETS,
} from "@/lib/tryout-random";

const DRAFT_STORAGE_KEY = "nassy_random_tryout_draft_v1";
const RECENT_IDS_STORAGE_KEY = "nassy_random_tryout_recent_ids_v1";
const HISTORY_STORAGE_KEY = "nassy_random_tryout_history_v1";

interface RandomTryoutDraft {
  questionIds: string[];
  subtests: SnbtSubtestCode[];
  durationMinutes: number;
  answers: Record<string, OptionLetter>;
  flaggedIds: string[];
  startedAtMs: number;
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
 * Interactive randomized per-subbab Tryout simulator backed by the 650-question Tryout pool.
 */
export function RandomTryoutView() {
  const [pool, setPool] = useState<PracticeQuestion[]>([]);
  const [isLoadingPool, setIsLoadingPool] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [selectedSubtests, setSelectedSubtests] = useState<SnbtSubtestCode[]>([
    ...ACTIVE_TRYOUT_SUBTESTS,
  ]);
  const [durationMinutes, setDurationMinutes] = useState(75);
  const [shuffleAcrossSubtests, setShuffleAcrossSubtests] = useState(false);

  const [savedDraft, setSavedDraft] = useState<RandomTryoutDraft | null>(null);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [history, setHistory] = useState<RandomTryoutHistoryEntry[]>([]);

  const [activeQuestions, setActiveQuestions] = useState<PracticeQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, OptionLetter>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [result, setResult] = useState<RandomTryoutResult | null>(null);

  const startedAtRef = useRef<number>(0);
  const activeDurationMinRef = useRef<number>(75);
  const activeSubtestsRef = useRef<SnbtSubtestCode[]>([...ACTIVE_TRYOUT_SUBTESTS]);
  const autoSubmittedRef = useRef(false);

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
          draft && draft.questionIds.length > 0 ? draft : null,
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

  const topicCountBySubtest = useMemo(() => {
    const counts: Partial<Record<SnbtSubtestCode, Set<string>>> = {};
    for (const q of pool) {
      const set = counts[q.subtest] ?? new Set<string>();
      set.add(q.topic);
      counts[q.subtest] = set;
    }
    const resultCounts: Partial<Record<SnbtSubtestCode, number>> = {};
    for (const sub of ACTIVE_TRYOUT_SUBTESTS) {
      resultCounts[sub] = counts[sub]?.size ?? 0;
    }
    return resultCounts;
  }, [pool]);

  const estimatedQuestionCount = useMemo(
    () =>
      selectedSubtests.reduce(
        (acc, code) => acc + (topicCountBySubtest[code] ?? 0),
        0,
      ),
    [selectedSubtests, topicCountBySubtest],
  );

  const persistDraft = useCallback(
    (
      questionList: PracticeQuestion[],
      nextAnswers: Record<string, OptionLetter>,
      nextFlags: string[],
    ) => {
      saveJsonStorage<RandomTryoutDraft>(DRAFT_STORAGE_KEY, {
        questionIds: questionList.map((q) => q.id),
        subtests: activeSubtestsRef.current,
        durationMinutes: activeDurationMinRef.current,
        answers: nextAnswers,
        flaggedIds: nextFlags,
        startedAtMs: startedAtRef.current,
      });
    },
    [],
  );

  const finalizeAttempt = useCallback(() => {
    if (activeQuestions.length === 0) return;

    let correctCount = 0;
    for (const q of activeQuestions) {
      if (answers[q.id] === q.correct_option) {
        correctCount += 1;
      }
    }

    const totalQuestions = activeQuestions.length;
    const score = computeSnbtScore(correctCount, totalQuestions);
    const totalBudgetSec = activeDurationMinRef.current * 60;
    const elapsedSec =
      secondsLeft !== null
        ? Math.max(0, totalBudgetSec - secondsLeft)
        : Math.max(0, Math.floor((Date.now() - startedAtRef.current) / 1000));

    saveJsonStorage(DRAFT_STORAGE_KEY, null);
    setSavedDraft(null);

    const nextRecent = Array.from(
      new Set([...recentIds, ...activeQuestions.map((q) => q.id)]),
    ).slice(-520);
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
      questions: activeQuestions,
      answers,
      durationSeconds: elapsedSec,
      score,
      correctCount,
    });
    setActiveQuestions([]);
    setSecondsLeft(null);
    setShowSubmitConfirm(false);
  }, [activeQuestions, answers, history, recentIds, secondsLeft]);

  // Active exam countdown
  useEffect(() => {
    if (activeQuestions.length === 0 || secondsLeft === null || result) {
      return;
    }

    if (secondsLeft <= 0) {
      if (!autoSubmittedRef.current) {
        autoSubmittedRef.current = true;
        const timerId = window.setTimeout(() => {
          finalizeAttempt();
        }, 0);
        return () => window.clearTimeout(timerId);
      }
      return;
    }

    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => (prev === null ? null : Math.max(0, prev - 1)));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [activeQuestions.length, secondsLeft, result, finalizeAttempt]);

  function startNewRandomTryout(
    subtestsToUse: readonly SnbtSubtestCode[] = selectedSubtests,
    minutesToUse = durationMinutes,
  ) {
    if (pool.length === 0 || subtestsToUse.length === 0) return;

    const drawn = drawRandomQuestionsPerSubbab(
      pool,
      subtestsToUse,
      new Set(recentIds),
      shuffleAcrossSubtests,
    );
    if (drawn.length === 0) return;

    const nowMs = Date.now();
    startedAtRef.current = nowMs;
    activeDurationMinRef.current = minutesToUse;
    activeSubtestsRef.current = [...subtestsToUse];
    autoSubmittedRef.current = false;

    setResult(null);
    setAnswers({});
    setFlaggedIds([]);
    setCurrentIndex(0);
    setActiveQuestions(drawn);
    setSecondsLeft(minutesToUse * 60);
    setShowSubmitConfirm(false);
    setSavedDraft({
      questionIds: drawn.map((q) => q.id),
      subtests: [...subtestsToUse],
      durationMinutes: minutesToUse,
      answers: {},
      flaggedIds: [],
      startedAtMs: nowMs,
    });
    persistDraft(drawn, {}, []);
  }

  function resumeSavedDraft() {
    if (!savedDraft || pool.length === 0) return;
    const byId = new Map(pool.map((q) => [q.id, q]));
    const restored = savedDraft.questionIds
      .map((id) => byId.get(id))
      .filter((item): item is PracticeQuestion => Boolean(item));

    if (restored.length === 0) {
      saveJsonStorage(DRAFT_STORAGE_KEY, null);
      setSavedDraft(null);
      return;
    }

    const elapsedSec = Math.max(
      0,
      Math.floor((Date.now() - savedDraft.startedAtMs) / 1000),
    );
    const remainingSec = Math.max(
      60,
      savedDraft.durationMinutes * 60 - elapsedSec,
    );

    startedAtRef.current = savedDraft.startedAtMs;
    activeDurationMinRef.current = savedDraft.durationMinutes;
    activeSubtestsRef.current = savedDraft.subtests;
    autoSubmittedRef.current = false;

    setResult(null);
    setAnswers(savedDraft.answers);
    setFlaggedIds(savedDraft.flaggedIds);
    setCurrentIndex(0);
    setActiveQuestions(restored);
    setSecondsLeft(remainingSec);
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
    const nextCount = next.reduce(
      (sum, c) => sum + (topicCountBySubtest[c] ?? 0),
      0,
    );
    setDurationMinutes(estimateDurationMinutes(nextCount));
  }

  function applyPreset(
    subtests: readonly SnbtSubtestCode[],
    presetMinutes: number,
  ) {
    setSelectedSubtests([...subtests]);
    setDurationMinutes(presetMinutes);
  }

  if (isLoadingPool) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-white p-10 text-center text-sm text-[var(--muted)]">
        Menyiapkan 770 soal Bank Tryout...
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
        onStartAnother={() => startNewRandomTryout(activeSubtestsRef.current, activeDurationMinRef.current)}
        onBackToSetup={() => setResult(null)}
      />
    );
  }

  if (activeQuestions.length > 0) {
    return (
      <RandomTryoutExamRunner
        questions={activeQuestions}
        answers={answers}
        flaggedIds={flaggedIds}
        currentIndex={currentIndex}
        secondsLeft={secondsLeft ?? 0}
        showSubmitConfirm={showSubmitConfirm}
        onSelectIndex={setCurrentIndex}
        onSelectOption={(questionId, option) => {
          const next = { ...answers, [questionId]: option };
          setAnswers(next);
          persistDraft(activeQuestions, next, flaggedIds);
        }}
        onToggleFlag={(questionId) => {
          const nextFlags = flaggedIds.includes(questionId)
            ? flaggedIds.filter((id) => id !== questionId)
            : [...flaggedIds, questionId];
          setFlaggedIds(nextFlags);
          persistDraft(activeQuestions, answers, nextFlags);
        }}
        onOpenSubmitConfirm={() => setShowSubmitConfirm(true)}
        onCloseSubmitConfirm={() => setShowSubmitConfirm(false)}
        onConfirmSubmit={finalizeAttempt}
      />
    );
  }

  const recentSetCount = new Set(recentIds).size;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/tryout" className="text-xs font-bold text-[var(--blue)]">
            ← Kembali ke Tryout Mingguan
          </Link>
          <h1 className="mt-1 text-2xl font-bold text-[var(--ink)] sm:text-[28px]">
            Tryout Acak Per Sub-Materi
          </h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Setiap sesi memilih <strong>1 soal secara acak dari tiap sub-materi</strong>{" "}
            pada Bank Soal Tryout ({pool.length} soal terpisah dari Latihan Kelas) sehingga
            komposisi dan urutannya selalu berbeda di setiap percobaan.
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
              {Object.keys(savedDraft.answers).length} dari{" "}
              {savedDraft.questionIds.length} soal sudah dijawab. Kamu bisa
              lanjutkan atau mulai pola baru.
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
          const presetQuestionTotal = preset.subtests.reduce(
            (sum, code) => sum + (topicCountBySubtest[code] ?? 0),
            0,
          );

          return (
            <button
              key={preset.id}
              type="button"
              onClick={() =>
                applyPreset(preset.subtests, preset.durationMinutes)
              }
              className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
                isSelected
                  ? "border-[var(--blue)] bg-[var(--blue-soft)]/50 ring-1 ring-[var(--blue)]"
                  : "border-[var(--border)] bg-white hover:border-[#b9ccee]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--blue)]">
                  {presetQuestionTotal} Soal · {preset.durationMinutes} Menit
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

      {/* Custom Subtest & Pattern Config */}
      <div className="rounded-2xl border border-[var(--border)] bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-extrabold text-[var(--navy)]">
              Konfigurasi Subtes &amp; Pola Acak
            </h2>
            <p className="text-xs text-[var(--muted)]">
              Kustomisasi subtes yang diujikan atau gunakan preset di atas.
            </p>
          </div>
          <span className="rounded-lg bg-[#f3f6fb] px-3 py-1.5 text-xs font-bold text-[var(--navy)]">
            {recentSetCount}/{pool.length} soal unik sudah pernah ditarik
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {ACTIVE_TRYOUT_SUBTESTS.map((code) => {
            const active = selectedSubtests.includes(code);
            const topicCount = topicCountBySubtest[code] ?? 0;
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
                    {code}
                  </span>
                  <span className="text-[11px] font-bold text-[var(--muted)]">
                    {topicCount} subbab
                  </span>
                </div>
                <div className="mt-1 truncate text-xs font-bold text-[var(--navy)]">
                  {info?.name}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-col justify-between gap-4 border-t border-[var(--border)] pt-4 sm:flex-row sm:items-center">
          <label className="flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-[var(--ink)]">
            <input
              type="checkbox"
              checked={shuffleAcrossSubtests}
              onChange={(e) => setShuffleAcrossSubtests(e.target.checked)}
              className="h-4 w-4 rounded border-[var(--border)] accent-[var(--blue)]"
            />
            Acak urutan soal lintas subtes (campur semua subbab)
          </label>

          <div className="flex flex-wrap items-center gap-3">
            <div className="text-right text-xs text-[var(--muted)]">
              <strong className="text-sm text-[var(--navy)]">
                {estimatedQuestionCount} Soal
              </strong>{" "}
              · {durationMinutes} menit
            </div>
            <button
              type="button"
              onClick={() =>
                startNewRandomTryout(selectedSubtests, durationMinutes)
              }
              className="cursor-pointer rounded-xl bg-[var(--navy)] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[var(--blue)]"
            >
              Mulai Tryout Acak →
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
                  {item.subtests.join(" · ")}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function RandomTryoutExamRunner({
  questions,
  answers,
  flaggedIds,
  currentIndex,
  secondsLeft,
  showSubmitConfirm,
  onSelectIndex,
  onSelectOption,
  onToggleFlag,
  onOpenSubmitConfirm,
  onCloseSubmitConfirm,
  onConfirmSubmit,
}: {
  questions: PracticeQuestion[];
  answers: Record<string, OptionLetter>;
  flaggedIds: string[];
  currentIndex: number;
  secondsLeft: number;
  showSubmitConfirm: boolean;
  onSelectIndex: (idx: number) => void;
  onSelectOption: (questionId: string, option: OptionLetter) => void;
  onToggleFlag: (questionId: string) => void;
  onOpenSubmitConfirm: () => void;
  onCloseSubmitConfirm: () => void;
  onConfirmSubmit: () => void;
}) {
  const currentQuestion = questions[currentIndex] ?? questions[0];
  const answeredCount = Object.keys(answers).length;
  const progressPct =
    questions.length > 0
      ? Math.round((answeredCount / questions.length) * 100)
      : 0;
  const isFlagged = flaggedIds.includes(currentQuestion.id);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[var(--border)] bg-white p-4 shadow-2xs sm:p-5">
        <div className="flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-[var(--blue)]">
              Tryout Acak Per Sub-Materi
            </div>
            <h1 className="m-0 text-lg font-extrabold text-[var(--navy)]">
              Pola Acak Unik ({questions.length} Subbab Terpilih)
            </h1>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-end">
            <div
              className={`rounded-xl px-3.5 py-2 font-mono text-sm font-extrabold ${
                secondsLeft <= 180
                  ? "bg-[#fef3f2] text-[#b42318]"
                  : "bg-[var(--blue-soft)] text-[var(--navy)]"
              }`}
            >
              ⏱ {formatSecondsAsClock(secondsLeft)}
            </div>
            <button
              type="button"
              onClick={onOpenSubmitConfirm}
              className="flex-1 cursor-pointer rounded-lg bg-[#147a4b] px-4 py-2 text-center text-sm font-extrabold text-white transition hover:-translate-y-0.5 sm:flex-none"
            >
              Selesai &amp; Nilai
            </button>
          </div>
        </div>

        <div className="mt-3.5 border-t border-[var(--border)] pt-3">
          <div className="flex items-center justify-between text-xs font-bold text-[var(--muted)]">
            <span>Progres Pengerjaan Tryout</span>
            <span className="text-[var(--navy)]">
              {answeredCount} / {questions.length} terjawab ({progressPct}%)
            </span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#eef2f6]">
            <div
              className="h-full rounded-full bg-[var(--blue)] transition-all"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_260px]">
        <div className="min-w-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-2xs">
          <div className="p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[var(--blue-soft)] px-3 py-1 text-xs font-extrabold text-[var(--blue)]">
                  {currentQuestion.subtest}
                </span>
                <span className="text-xs font-semibold text-[var(--muted)]">
                  {SNBT_SUBTEST_MAP[currentQuestion.subtest]?.name} · Soal{" "}
                  {currentIndex + 1} dari {questions.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onToggleFlag(currentQuestion.id)}
                className={`cursor-pointer rounded-lg border px-3 py-1 text-xs font-bold ${
                  isFlagged
                    ? "border-[#f39c12] bg-[#fff8e6] text-[#9b6200]"
                    : "border-[var(--border)] bg-white text-[var(--muted)]"
                }`}
              >
                {isFlagged ? "⚑ Ditandai Ragu" : "⚐ Tandai Ragu-ragu"}
              </button>
            </div>

            <RichFormattedText
              text={currentQuestion.question_text}
              className="mt-4 space-y-2.5 text-[15px] leading-relaxed font-medium text-[var(--ink)]"
            />

            <div className="mt-4 space-y-2.5">
              {OPTION_LETTERS.filter(
                (letter) =>
                  letter !== "E" ||
                  hasVisibleOption(
                    getQuestionOptionText(currentQuestion, letter),
                  ),
              ).map((letter) => {
                const chosen = answers[currentQuestion.id] === letter;
                return (
                  <button
                    key={letter}
                    type="button"
                    onClick={() => onSelectOption(currentQuestion.id, letter)}
                    className={`flex w-full cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition ${
                      chosen
                        ? "border-[var(--blue)] bg-[var(--blue-soft)] ring-1 ring-[var(--blue)]"
                        : "border-[var(--border)] bg-white hover:border-[#b8ceee]"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-extrabold ${
                        chosen
                          ? "bg-[var(--blue)] text-white"
                          : "bg-[#f3f6fb] text-[var(--navy)]"
                      }`}
                    >
                      {letter}
                    </span>
                    <RichFormattedText
                      text={getQuestionOptionText(currentQuestion, letter)}
                      className="min-w-0 flex-1 text-sm leading-relaxed text-[var(--ink)]"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[#fafbfe] px-4 py-3 sm:px-6">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => onSelectIndex(Math.max(0, currentIndex - 1))}
              className="cursor-pointer rounded-lg border border-[var(--border)] bg-white px-4 py-2 text-xs font-bold text-[var(--ink)] disabled:cursor-not-allowed disabled:opacity-45"
            >
              ← Sebelumnya
            </button>
            <div className="text-xs font-bold text-[var(--muted)]">
              Soal {currentIndex + 1} / {questions.length}
            </div>
            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  onSelectIndex(Math.min(questions.length - 1, currentIndex + 1))
                }
                className="cursor-pointer rounded-lg bg-[var(--blue)] px-4 py-2 text-xs font-bold text-white"
              >
                Selanjutnya →
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenSubmitConfirm}
                className="cursor-pointer rounded-lg bg-[#147a4b] px-4 py-2 text-xs font-extrabold text-white"
              >
                Selesai &amp; Kumpulkan →
              </button>
            )}
          </div>
        </div>

        {/* Question Grid Navigator */}
        <aside className="h-fit rounded-2xl border border-[var(--border)] bg-white p-4 shadow-2xs">
          <div className="text-xs font-extrabold text-[var(--navy)]">
            Navigasi Nomor ({answeredCount}/{questions.length})
          </div>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAns = Boolean(answers[q.id]);
              const isFlag = flaggedIds.includes(q.id);

              let btnClass =
                "border-[var(--border)] bg-[#f8fafd] text-[var(--muted)]";
              if (isAns) {
                btnClass = "border-[var(--blue)] bg-[var(--blue)] text-white";
              }
              if (isFlag) {
                btnClass = "border-[#f39c12] bg-[#fff4d9] text-[#9b6200]";
              }
              if (isCurrent) {
                btnClass += " ring-2 ring-[var(--navy)] ring-offset-1";
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => onSelectIndex(idx)}
                  className={`cursor-pointer rounded-lg border py-2 text-xs font-extrabold transition ${btnClass}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </aside>
      </div>

      {showSubmitConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-white p-6 shadow-xl">
            <h2 className="text-lg font-extrabold text-[var(--navy)]">
              Selesaikan Tryout Acak?
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Kamu telah menjawab <strong>{answeredCount}</strong> dari{" "}
              <strong>{questions.length}</strong> soal
              {flaggedIds.length > 0
                ? ` (${flaggedIds.length} ditandai ragu-ragu)`
                : ""}
              . Setelah dikumpulkan, pembahasan dan sub-materi tiap soal akan
              langsung dibuka.
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={onCloseSubmitConfirm}
                className="cursor-pointer rounded-lg border border-[var(--border)] bg-white px-4 py-2 text-xs font-bold text-[var(--ink)]"
              >
                Lanjut Mengerjakan
              </button>
              <button
                type="button"
                onClick={onConfirmSubmit}
                className="cursor-pointer rounded-lg bg-[#147a4b] px-4 py-2 text-xs font-extrabold text-white"
              >
                Ya, Nilai Sekarang
              </button>
            </div>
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
            Hasil &amp; Pembahasan Tryout Acak
          </h1>
        </div>

        <button
          type="button"
          onClick={onStartAnother}
          className="cursor-pointer rounded-xl bg-[var(--navy)] px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-[var(--blue)]"
        >
          Acak Pola Baru Sekarang →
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
            {missedTopics.length} subbab perlu diulang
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
          <div className="text-xs text-[var(--muted)]">Waktu Pakai</div>
          <div className="mt-1 text-2xl font-extrabold text-[var(--ink)] sm:text-3xl">
            {formatSecondsAsClock(result.durationSeconds)}
          </div>
          <div className="text-[11px] text-[var(--muted)]">Durasi selesai</div>
        </div>
      </div>

      {/* Subtest Breakdown */}
      <div className="rounded-2xl border border-[var(--border)] bg-white p-5">
        <h2 className="text-base font-bold text-[var(--ink)]">
          Analisis Per Subtes
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
              Sub-Materi Yang Perlu Dipelajari Ulang ({missedTopics.length}{" "}
              Subbab)
            </h2>
            <Link
              href="/bank-soal"
              className="text-xs font-bold text-[var(--blue)] hover:underline"
            >
              Latihan Ulang di Bank Soal →
            </Link>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {missedTopics.map((q) => (
              <span
                key={q.id}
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
