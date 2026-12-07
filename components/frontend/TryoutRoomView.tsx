"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  formatSecondsAsClock,
  SNBT_SUBTEST_MAP,
  SNBT_SUBTESTS,
} from "@/lib/progress-utils";
import { getSupabaseClient, isSupabaseBrowserConfigured } from "@/lib/supabase/client";
import { getErrorMessage, isMissingSchemaError } from "@/lib/supabase/errors";
import type {
  OptionLetter,
  TryoutAttempt,
  TryoutCatalogItem,
  TryoutQuestionClient,
  TryoutReviewItem,
} from "@/lib/supabase/types";
import { useNassy } from "@/components/frontend/NassyProvider";
import { RichFormattedText } from "@/components/frontend/RichFormattedText";
import { SeparatedSubtestExamRunner } from "@/components/frontend/SeparatedSubtestExamRunner";
import {
  buildSubtestSections,
  hasVisibleOption,
  resolveRestoredSectionState,
} from "@/lib/tryout-random";

const OPTION_KEYS: readonly OptionLetter[] = ["A", "B", "C", "D", "E"];

function getOptionText(
  q: TryoutQuestionClient | TryoutReviewItem,
  letter: OptionLetter,
): string {
  switch (letter) {
    case "A":
      return q.option_a;
    case "B":
      return q.option_b;
    case "C":
      return q.option_c;
    case "D":
      return q.option_d;
    case "E":
      return q.option_e;
  }
}

interface DraftPayload {
  answers: Record<string, OptionLetter>;
  flaggedIds: string[];
  sectionIndex: number;
  sectionStartedAtMs: number;
  accumulatedElapsedSeconds: number;
}

export function TryoutRoomView({ tryoutId }: { tryoutId: string }) {
  const { currentUser, markSchemaNeedsMigration, showToast } = useNassy();

  const [tryout, setTryout] = useState<TryoutCatalogItem | null>(null);
  const [questions, setQuestions] = useState<TryoutQuestionClient[]>([]);
  const [attempt, setAttempt] = useState<TryoutAttempt | null>(null);
  const [reviewItems, setReviewItems] = useState<TryoutReviewItem[]>([]);

  const [answers, setAnswers] = useState<Record<string, OptionLetter>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [sectionIndex, setSectionIndex] = useState(0);
  const [activeIndexInSection, setActiveIndexInSection] = useState(0);
  const [sectionSecondsLeft, setSectionSecondsLeft] = useState<number | null>(
    null,
  );
  const [reviewFilter, setReviewFilter] = useState<"ALL" | "WRONG">("ALL");

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const sectionStartedAtMsRef = useRef<number>(0);
  const accumulatedSecondsRef = useRef<number>(0);
  const sectionTimeoutFiredRef = useRef(false);

  const draftKey = currentUser
    ? `nassy_tryout_draft_v2_${currentUser.id}_${tryoutId}`
    : null;

  useEffect(() => {
    let active = true;

    async function fetchRoom() {
      if (!currentUser || !isSupabaseBrowserConfigured()) {
        if (active) setIsLoading(false);
        return;
      }

      try {
        const supabase = getSupabaseClient();
        const { data: catalogData, error: catalogError } = await supabase.rpc(
          "get_tryout_catalog",
        );
        if (!active) return;
        if (catalogError) throw catalogError;

        const foundTryout =
          ((catalogData as TryoutCatalogItem[]) ?? []).find(
            (item) => item.id === tryoutId,
          ) ?? null;

        if (!foundTryout) {
          setErrorMessage("Paket tryout tidak ditemukan.");
          return;
        }
        setTryout(foundTryout);

        const { data: attemptData, error: attemptError } = await supabase
          .from("tryout_attempts")
          .select("*")
          .eq("tryout_id", tryoutId)
          .eq("user_id", currentUser.id)
          .maybeSingle();

        if (!active) return;
        if (attemptError) throw attemptError;

        if (attemptData) {
          const existingAttempt = attemptData as TryoutAttempt;
          setAttempt(existingAttempt);

          const { data: reviewData, error: reviewError } = await supabase.rpc(
            "get_tryout_review",
            { p_tryout_id: tryoutId },
          );
          if (!active) return;
          if (reviewError) throw reviewError;
          setReviewItems((reviewData as TryoutReviewItem[]) ?? []);
          return;
        }

        if (!foundTryout.is_registered) {
          setErrorMessage(
            "Kamu belum terdaftar pada Tryout ini. Buka tryout terlebih dahulu dari katalog.",
          );
          return;
        }

        const { data: qData, error: qError } = await supabase.rpc(
          "get_tryout_questions",
          { p_tryout_id: tryoutId },
        );
        if (!active) return;
        if (qError) throw qError;

        const loadedQuestions = (qData as TryoutQuestionClient[]) ?? [];
        const builtSections = buildSubtestSections(
          loadedQuestions,
          foundTryout.duration_minutes,
        );
        const orderedQuestions = builtSections.flatMap((sec) => sec.questions);
        setQuestions(orderedQuestions);

        let initialAnswers: Record<string, OptionLetter> = {};
        let initialFlags: string[] = [];
        let savedSectionIdx = 0;
        let savedSectionStartedAtMs = Date.now();
        let savedAccumulatedSeconds = 0;

        if (typeof window !== "undefined" && draftKey) {
          try {
            const rawDraft = window.localStorage.getItem(draftKey);
            if (rawDraft) {
              const parsed = JSON.parse(rawDraft) as Partial<DraftPayload>;
              if (parsed.answers) initialAnswers = parsed.answers;
              if (Array.isArray(parsed.flaggedIds)) {
                initialFlags = parsed.flaggedIds;
              }
              if (typeof parsed.sectionIndex === "number") {
                savedSectionIdx = parsed.sectionIndex;
              }
              if (typeof parsed.sectionStartedAtMs === "number") {
                savedSectionStartedAtMs = parsed.sectionStartedAtMs;
              }
              if (typeof parsed.accumulatedElapsedSeconds === "number") {
                savedAccumulatedSeconds = parsed.accumulatedElapsedSeconds;
              }
            }
          } catch {
            // Ignore malformed draft in localStorage.
          }
        }

        const resolved = resolveRestoredSectionState(
          builtSections,
          savedSectionIdx,
          savedSectionStartedAtMs,
          savedAccumulatedSeconds,
        );
        const lastSecBudget =
          builtSections[resolved.sectionIndex]?.durationSeconds ?? 0;

        sectionStartedAtMsRef.current = resolved.sectionStartedAtMs;
        accumulatedSecondsRef.current = resolved.allExpired
          ? Math.max(0, resolved.accumulatedElapsedSeconds - lastSecBudget)
          : resolved.accumulatedElapsedSeconds;
        sectionTimeoutFiredRef.current = false;

        setAnswers(initialAnswers);
        setFlaggedIds(initialFlags);
        setSectionIndex(resolved.sectionIndex);
        setActiveIndexInSection(0);
        setSectionSecondsLeft(
          resolved.allExpired ? 0 : resolved.sectionSecondsLeft,
        );
        setErrorMessage(null);
      } catch (error) {
        if (!active) return;
        if (isMissingSchemaError(error)) {
          markSchemaNeedsMigration();
          setErrorMessage(
            "Skema Tryout belum dijalankan di Supabase. Jalankan migrasi SQL terlebih dahulu.",
          );
        } else {
          setErrorMessage(
            getErrorMessage(error, "Gagal memuat ruang Tryout."),
          );
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void fetchRoom();

    return () => {
      active = false;
    };
  }, [currentUser, draftKey, markSchemaNeedsMigration, tryoutId]);

  const sections = useMemo(
    () => buildSubtestSections(questions, tryout?.duration_minutes),
    [questions, tryout?.duration_minutes],
  );

  const persistDraft = useCallback(
    (
      nextAnswers: Record<string, OptionLetter>,
      nextFlags: string[],
      nextSectionIdx: number,
    ) => {
      if (typeof window === "undefined" || !draftKey) return;
      try {
        const payload: DraftPayload = {
          answers: nextAnswers,
          flaggedIds: nextFlags,
          sectionIndex: nextSectionIdx,
          sectionStartedAtMs: sectionStartedAtMsRef.current,
          accumulatedElapsedSeconds: accumulatedSecondsRef.current,
        };
        window.localStorage.setItem(draftKey, JSON.stringify(payload));
      } catch {
        // Ignore storage quota issues.
      }
    },
    [draftKey],
  );

  const handleSubmitAttempt = useCallback(
    async (totalElapsedSeconds: number) => {
      if (!tryout || isSubmitting) return;
      setIsSubmitting(true);

      try {
        const supabase = getSupabaseClient();
        const maxPossibleSeconds = Math.max(
          tryout.duration_minutes * 60,
          sections.reduce((sum, sec) => sum + sec.durationSeconds, 0),
        );
        const boundedDuration = Math.min(
          maxPossibleSeconds,
          Math.max(1, Math.round(totalElapsedSeconds)),
        );

        const { data: submitted, error: submitError } = await supabase.rpc(
          "submit_tryout_attempt",
          {
            p_tryout_id: tryoutId,
            p_answers: answers,
            p_duration_seconds: boundedDuration,
          },
        );
        if (submitError) throw submitError;

        if (typeof window !== "undefined" && draftKey) {
          window.localStorage.removeItem(draftKey);
        }

        const finalAttempt = submitted as TryoutAttempt;
        setAttempt(finalAttempt);

        const { data: reviewData, error: reviewError } = await supabase.rpc(
          "get_tryout_review",
          { p_tryout_id: tryoutId },
        );
        if (reviewError) throw reviewError;
        setReviewItems((reviewData as TryoutReviewItem[]) ?? []);
        showToast(`Tryout selesai! Skor SNBT kamu: ${finalAttempt.score}`);
      } catch (error) {
        sectionTimeoutFiredRef.current = false;
        showToast(getErrorMessage(error, "Gagal mengumpulkan jawaban Tryout."));
      } finally {
        setIsSubmitting(false);
      }
    },
    [answers, draftKey, isSubmitting, sections, showToast, tryout, tryoutId],
  );

  const handleAdvanceOrSubmit = useCallback(
    (timedOut = false) => {
      const currSec = sections[sectionIndex];
      if (!currSec) return;

      const spentInCurr = timedOut
        ? currSec.durationSeconds
        : Math.min(
            currSec.durationSeconds,
            Math.max(
              1,
              Math.floor((Date.now() - sectionStartedAtMsRef.current) / 1000),
            ),
          );
      const nextAccumulated = accumulatedSecondsRef.current + spentInCurr;

      if (sectionIndex < sections.length - 1) {
        const nextIdx = sectionIndex + 1;
        const nextSec = sections[nextIdx];
        accumulatedSecondsRef.current = nextAccumulated;
        sectionStartedAtMsRef.current = Date.now();
        sectionTimeoutFiredRef.current = false;

        setSectionIndex(nextIdx);
        setActiveIndexInSection(0);
        setSectionSecondsLeft(nextSec.durationSeconds);
        persistDraft(answers, flaggedIds, nextIdx);
        showToast(
          timedOut
            ? `Waktu ${currSec.subtest} habis — otomatis lanjut ke ${nextSec.subtest}.`
            : `Subtes ${currSec.subtest} dikunci. Lanjut ke ${nextSec.subtest}!`,
        );
        return;
      }

      void handleSubmitAttempt(nextAccumulated);
    },
    [
      answers,
      flaggedIds,
      handleSubmitAttempt,
      persistDraft,
      sectionIndex,
      sections,
      showToast,
    ],
  );

  // Per-subtest countdown timer while exam is active
  useEffect(() => {
    if (attempt || sections.length === 0 || sectionSecondsLeft === null) {
      return;
    }

    if (sectionSecondsLeft <= 0) {
      if (!sectionTimeoutFiredRef.current) {
        sectionTimeoutFiredRef.current = true;
        const timeoutId = window.setTimeout(() => {
          handleAdvanceOrSubmit(true);
        }, 0);
        return () => window.clearTimeout(timeoutId);
      }
      return;
    }

    const interval = window.setInterval(() => {
      setSectionSecondsLeft((prev) =>
        prev === null ? null : Math.max(0, prev - 1),
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [attempt, handleAdvanceOrSubmit, sectionSecondsLeft, sections.length]);

  const filteredReview = useMemo(() => {
    if (reviewFilter === "WRONG") {
      return reviewItems.filter(
        (item) => item.selected_option !== item.correct_option,
      );
    }
    return reviewItems;
  }, [reviewFilter, reviewItems]);

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-white p-8 text-center text-sm text-[var(--muted)]">
        Menyiapkan ruang Tryout...
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-white p-6">
        <div className="rounded-xl border border-[#ffd4d4] bg-[#fff1f1] p-4 text-sm text-[#a52b36]">
          {errorMessage}
        </div>
        <Link
          href="/tryout"
          className="mt-4 inline-block rounded-[10px] bg-[var(--navy)] px-4 py-2.5 text-sm font-bold text-white"
        >
          ← Kembali ke Daftar Tryout
        </Link>
      </div>
    );
  }

  // Review & Score Screen after Submit
  if (attempt && tryout) {
    const accuracy =
      attempt.total_questions > 0
        ? Math.round((attempt.correct_count / attempt.total_questions) * 100)
        : 0;

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link
              href="/tryout"
              className="text-xs font-bold text-[var(--blue)]"
            >
              ← Kembali ke Daftar Tryout
            </Link>
            <h1 className="mt-1 text-2xl font-bold text-[var(--ink)] sm:text-[28px]">
              Hasil &amp; Pembahasan: Tryout Mingguan #{tryout.week_number}
            </h1>
          </div>
          <Link
            href={`/peringkat?tryout=${tryout.id}`}
            className="rounded-[10px] bg-[var(--navy)] px-4 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5"
          >
            🏆 Lihat Leaderboard Tryout →
          </Link>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-2 gap-3 sm:gap-3.5 lg:grid-cols-4">
          <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-white p-4 sm:p-4.5">
            <div className="text-xs text-[var(--muted)]">Skor SNBT</div>
            <div className="mt-1 text-2xl font-extrabold text-[var(--blue)] sm:text-3xl">
              {attempt.score}
            </div>
            <div className="text-[11px] text-[var(--muted)]">Skala 200–1000</div>
          </div>
          <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-white p-4 sm:p-4.5">
            <div className="text-xs text-[var(--muted)]">Jawaban Benar</div>
            <div className="mt-1 text-2xl font-extrabold text-[#147a4b] sm:text-3xl">
              {attempt.correct_count}/{attempt.total_questions}
            </div>
            <div className="text-[11px] text-[var(--muted)]">Soal terjawab</div>
          </div>
          <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-white p-4 sm:p-4.5">
            <div className="text-xs text-[var(--muted)]">Akurasi</div>
            <div className="mt-1 text-2xl font-extrabold text-[var(--ink)] sm:text-3xl">
              {accuracy}%
            </div>
            <div className="text-[11px] text-[var(--muted)]">Ketepatan</div>
          </div>
          <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-white p-4 sm:p-4.5">
            <div className="text-xs text-[var(--muted)]">Waktu Pakai</div>
            <div className="mt-1 text-2xl font-extrabold text-[var(--ink)] sm:text-3xl">
              {formatSecondsAsClock(attempt.duration_seconds)}
            </div>
            <div className="text-[11px] text-[var(--muted)]">Durasi selesai</div>
          </div>
        </div>

        {/* Subtest Breakdown */}
        <div className="rounded-2xl border border-[var(--border)] bg-white p-5">
          <h2 className="text-base font-bold text-[var(--ink)]">
            Analisis Per Subtes
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SNBT_SUBTESTS.map((sub) => {
              const stat = attempt.subtest_breakdown?.[sub.code];
              if (!stat) return null;
              const pct =
                stat.total > 0
                  ? Math.round((stat.correct / stat.total) * 100)
                  : 0;
              return (
                <div
                  key={sub.code}
                  className="rounded-xl border border-[var(--border)] p-3.5"
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[var(--blue)]">{sub.code}</span>
                    <span>
                      {stat.correct}/{stat.total} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-[var(--muted)]">
                    {sub.name}
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#eef2f6]">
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

        {/* Full Explanation List */}
        <div className="rounded-2xl border border-[var(--border)] bg-white p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-[var(--ink)]">
              Pembahasan Soal ({filteredReview.length})
            </h2>
            <div className="inline-flex rounded-xl border border-[var(--border)] p-1">
              <button
                type="button"
                onClick={() => setReviewFilter("ALL")}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold ${
                  reviewFilter === "ALL"
                    ? "bg-[var(--navy)] text-white"
                    : "text-[var(--muted)]"
                }`}
              >
                Semua ({reviewItems.length})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter("WRONG")}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold ${
                  reviewFilter === "WRONG"
                    ? "bg-[var(--navy)] text-white"
                    : "text-[var(--muted)]"
                }`}
              >
                Salah / Kosong (
                {
                  reviewItems.filter(
                    (i) => i.selected_option !== i.correct_option,
                  ).length
                }
                )
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {filteredReview.map((item) => {
              const isCorrect = item.selected_option === item.correct_option;
              return (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[var(--border)] p-4.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-[var(--blue-soft)] px-2.5 py-1 text-xs font-extrabold text-[var(--blue)]">
                        No. {item.question_order} · {item.subtest}
                      </span>
                      <span className="text-xs text-[var(--muted)]">
                        {SNBT_SUBTEST_MAP[item.subtest]?.name}
                      </span>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                        isCorrect
                          ? "bg-[#ecfdf3] text-[#147a4b]"
                          : "bg-[#fef3f2] text-[#b42318]"
                      }`}
                    >
                      {isCorrect
                        ? "✓ Benar"
                        : item.selected_option
                          ? `✕ Jawabanmu: ${item.selected_option} (Kunci: ${item.correct_option})`
                          : `Kosong (Kunci: ${item.correct_option})`}
                    </span>
                  </div>

                  <RichFormattedText
                    as="p"
                    text={item.question_text}
                    className="mt-3 text-sm leading-relaxed font-medium text-[var(--ink)]"
                  />

                  <div className="mt-3 grid gap-1.5 text-xs">
                    {OPTION_KEYS.filter(
                      (letter) =>
                        letter !== "E" ||
                        hasVisibleOption(getOptionText(item, letter)),
                    ).map((letter) => {
                      const isKey = letter === item.correct_option;
                      const isPicked = letter === item.selected_option;
                      return (
                        <div
                          key={letter}
                          className={`rounded-lg border px-3 py-2 ${
                            isKey
                              ? "border-[#147a4b] bg-[#ecfdf3] font-bold text-[#115e3b]"
                              : isPicked
                                ? "border-[#d92d20] bg-[#fef3f2] text-[#912018]"
                                : "border-[var(--border)] bg-[#fafbfd] text-[var(--ink)]"
                          }`}
                        >
                          <b>{letter}.</b>{" "}
                          <RichFormattedText text={getOptionText(item, letter)} />
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-3 rounded-xl bg-[#f8fafc] p-3.5 text-xs leading-relaxed text-[var(--ink)]">
                    <b className="text-[var(--navy)]">Pembahasan:</b>{" "}
                    <RichFormattedText text={item.explanation} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Active Exam Runner (Separated Per Subtest — Official UTBK Format)
  if (!tryout || sections.length === 0) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-white p-8 text-center text-sm text-[var(--muted)]">
        Belum ada soal pada paket Tryout ini.
      </div>
    );
  }

  return (
    <SeparatedSubtestExamRunner
      headerBadge="Tryout Mingguan"
      title={`Tryout Mingguan #${tryout.week_number}`}
      sections={sections}
      sectionIndex={sectionIndex}
      activeIndexInSection={activeIndexInSection}
      sectionSecondsLeft={sectionSecondsLeft ?? 0}
      answers={answers}
      flaggedIds={flaggedIds}
      isSubmitting={isSubmitting}
      finalSubmitLabel="Ya, Kumpulkan Sekarang"
      finalConfirmDescription="Setelah semua subtes dikumpulkan, skor SNBT 200–1000 langsung dihitung dan masuk ke Leaderboard."
      onSelectIndexInSection={setActiveIndexInSection}
      onSelectOption={(questionId, option) => {
        const nextAnswers = { ...answers, [questionId]: option };
        setAnswers(nextAnswers);
        persistDraft(nextAnswers, flaggedIds, sectionIndex);
      }}
      onToggleFlag={(questionId) => {
        const nextFlags = flaggedIds.includes(questionId)
          ? flaggedIds.filter((id) => id !== questionId)
          : [...flaggedIds, questionId];
        setFlaggedIds(nextFlags);
        persistDraft(answers, nextFlags, sectionIndex);
      }}
      onAdvanceOrSubmit={() => handleAdvanceOrSubmit(false)}
    />
  );
}
