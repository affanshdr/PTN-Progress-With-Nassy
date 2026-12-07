"use client";

import { useState } from "react";
import { RichFormattedText } from "@/components/frontend/RichFormattedText";
import { formatSecondsAsClock, SNBT_SUBTEST_MAP } from "@/lib/progress-utils";
import type { OptionLetter, PracticeQuestion } from "@/lib/supabase/types";
import {
  getQuestionOptionText,
  hasVisibleOption,
  OPTION_LETTERS,
  UTBK_SUBTEST_SPEC_MAP,
  type SubtestSection,
} from "@/lib/tryout-random";

export type ExamQuestionBase = Pick<
  PracticeQuestion,
  | "id"
  | "subtest"
  | "question_text"
  | "option_a"
  | "option_b"
  | "option_c"
  | "option_d"
  | "option_e"
>;

interface SeparatedSubtestExamRunnerProps<T extends ExamQuestionBase> {
  headerBadge: string;
  title: string;
  sections: readonly SubtestSection<T>[];
  sectionIndex: number;
  activeIndexInSection: number;
  sectionSecondsLeft: number;
  answers: Record<string, OptionLetter>;
  flaggedIds: string[];
  isSubmitting?: boolean;
  finalSubmitLabel?: string;
  finalConfirmDescription?: string;
  onSelectIndexInSection: (idx: number) => void;
  onSelectOption: (questionId: string, option: OptionLetter) => void;
  onToggleFlag: (questionId: string) => void;
  onAdvanceOrSubmit: () => void;
}

/**
 * Shared UTBK-SNBT CBT exam runner enforcing strict subtest separation:
 * each subtest runs with its own dedicated timer and locks once finished.
 */
export function SeparatedSubtestExamRunner<T extends ExamQuestionBase>({
  headerBadge,
  title,
  sections,
  sectionIndex,
  activeIndexInSection,
  sectionSecondsLeft,
  answers,
  flaggedIds,
  isSubmitting = false,
  finalSubmitLabel = "Kumpulkan Tryout",
  finalConfirmDescription,
  onSelectIndexInSection,
  onSelectOption,
  onToggleFlag,
  onAdvanceOrSubmit,
}: SeparatedSubtestExamRunnerProps<T>) {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showMobileNavSheet, setShowMobileNavSheet] = useState(false);

  const activeSection = sections[sectionIndex] ?? sections[0];
  if (!activeSection || activeSection.questions.length === 0) return null;

  const sectionQuestions = activeSection.questions;
  const safeIdx = Math.min(
    Math.max(0, activeIndexInSection),
    sectionQuestions.length - 1,
  );
  const currentQuestion = sectionQuestions[safeIdx];
  const nextSection =
    sectionIndex < sections.length - 1 ? sections[sectionIndex + 1] : null;
  const isLastSection = !nextSection;

  const sectionAnsweredCount = sectionQuestions.filter((q) =>
    Boolean(answers[q.id]),
  ).length;
  const sectionFlaggedCount = sectionQuestions.filter((q) =>
    flaggedIds.includes(q.id),
  ).length;
  const sectionProgressPct = Math.round(
    (sectionAnsweredCount / sectionQuestions.length) * 100,
  );

  const totalQuestions = sections.reduce(
    (acc, sec) => acc + sec.questions.length,
    0,
  );
  const totalAnsweredCount = sections.reduce(
    (acc, sec) =>
      acc + sec.questions.filter((q) => Boolean(answers[q.id])).length,
    0,
  );

  const subtestInfo = SNBT_SUBTEST_MAP[activeSection.subtest];
  const isFlagged = flaggedIds.includes(currentQuestion.id);

  function handleConfirmAdvance() {
    setShowConfirmModal(false);
    onAdvanceOrSubmit();
  }

  function renderNavigatorGrid(closeOnPick = false) {
    return (
      <>
        <div className="grid grid-cols-5 gap-2 sm:grid-cols-6 lg:grid-cols-5">
          {sectionQuestions.map((q, idx) => {
            const isCurrent = idx === safeIdx;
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
                onClick={() => {
                  onSelectIndexInSection(idx);
                  if (closeOnPick) setShowMobileNavSheet(false);
                }}
                className={`min-h-11 cursor-pointer rounded-lg border text-xs font-extrabold transition ${btnClass}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[var(--muted)] lg:block lg:space-y-1">
          <div>■ Biru: Sudah dijawab</div>
          <div>■ Kuning: Ditandai ragu-ragu</div>
          <div>□ Putih: Belum dijawab</div>
        </div>
      </>
    );
  }

  return (
    <div className="space-y-3.5 sm:space-y-4">
      {/* Exam Title + Single-Row Scrollable Subtest Timeline on Mobile */}
      <div className="rounded-2xl border border-[var(--border)] bg-white p-3.5 shadow-2xs sm:p-5">
        <div className="min-w-0">
          <div className="text-xs font-extrabold text-[var(--blue)]">
            {headerBadge} · Subtes {sectionIndex + 1}/{sections.length}:{" "}
            {subtestInfo?.name} ({activeSection.subtest})
          </div>
          <h1 className="m-0 mt-0.5 break-words text-base font-extrabold text-[var(--navy)] sm:text-lg">
            {title}
          </h1>
        </div>

        {/* Locked/Active/Upcoming Subtest Timeline Strip (horizontal scroll on mobile) */}
        <div className="-mx-1 mt-3 flex flex-nowrap items-center gap-2 overflow-x-auto border-t border-[var(--border)] px-1 pt-3 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden">
          {sections.map((sec, idx) => {
            const isPast = idx < sectionIndex;
            const isActive = idx === sectionIndex;
            const spec = UTBK_SUBTEST_SPEC_MAP[sec.subtest];
            return (
              <div
                key={sec.subtest}
                className={`flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-bold ${
                  isActive
                    ? "border-[var(--blue)] bg-[var(--blue-soft)] text-[var(--navy)] ring-1 ring-[var(--blue)]"
                    : isPast
                      ? "border-[#bfe7cf] bg-[#f2fbf6] text-[#147a4b]"
                      : "border-[var(--border)] bg-[#f8fafc] text-[var(--muted)]"
                }`}
              >
                <span>{isPast ? "✓" : isActive ? "●" : "🔒"}</span>
                <span>{sec.subtest}</span>
                <span className="opacity-75">
                  ({sec.questions.length} ·{" "}
                  {sec.durationSeconds === spec.durationSeconds
                    ? spec.durationLabel
                    : `${Math.round(sec.durationSeconds / 60)}m`}
                  )
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Sticky Live Timer + Progress + Mobile Question Drawer Trigger */}
      <div className="sticky top-[68px] z-20 rounded-2xl border border-[var(--border)] bg-white/95 p-3 shadow-[0_6px_20px_rgba(23,50,77,0.06)] backdrop-blur-md sm:top-[78px] sm:px-4 sm:py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div
              title={`Sisa waktu subtes ${activeSection.subtest}`}
              className={`inline-flex min-h-10 items-center rounded-xl px-3 py-1.5 font-mono text-xs font-extrabold sm:px-3.5 sm:text-sm ${
                sectionSecondsLeft <= 180
                  ? "bg-[#fef3f2] text-[#b42318]"
                  : "bg-[var(--blue-soft)] text-[var(--navy)]"
              }`}
            >
              ⏱ {activeSection.subtest}: {formatSecondsAsClock(sectionSecondsLeft)}
            </div>

            <button
              type="button"
              onClick={() => setShowMobileNavSheet(true)}
              className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[#f8fafd] px-3 py-1.5 text-xs font-extrabold text-[var(--navy)] transition hover:border-[var(--blue)] lg:hidden"
            >
              <span>Nomor</span>
              <span className="rounded-md bg-white px-1.5 py-0.5 text-[11px] text-[var(--blue)] tabular-nums">
                {sectionAnsweredCount}/{sectionQuestions.length}
              </span>
            </button>
          </div>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => setShowConfirmModal(true)}
            className="min-h-10 cursor-pointer rounded-xl bg-[#147a4b] px-3.5 py-1.5 text-center text-xs font-extrabold text-white transition hover:bg-[#10663e] disabled:opacity-60 sm:px-4 sm:text-sm"
          >
            {isLastSection ? (
              "Selesai & Kumpulkan"
            ) : (
              <>
                <span className="sm:hidden">
                  Lanjut {nextSection.subtest} →
                </span>
                <span className="hidden sm:inline">
                  Selesai {activeSection.subtest} → Lanjut {nextSection.subtest}
                </span>
              </>
            )}
          </button>
        </div>

        {/* Active Subtest Linear Progress */}
        <div className="mt-2.5">
          <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[var(--muted)] sm:text-xs">
            <span className="truncate">
              Subtes {activeSection.subtest} (dikunci setelah pindah bagian)
            </span>
            <span className="shrink-0 text-[var(--navy)] tabular-nums">
              {sectionAnsweredCount}/{sectionQuestions.length} ({sectionProgressPct}%)
            </span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#eef2f6]">
            <div
              className="h-full rounded-full bg-[var(--blue)] transition-all"
              style={{ width: `${sectionProgressPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[1fr_260px]">
        {/* Question Card */}
        <div className="min-w-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-2xs">
          <div className="p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5">
              <div className="flex min-w-0 items-center gap-2">
                <span className="shrink-0 rounded-full bg-[var(--blue-soft)] px-3 py-1 text-xs font-extrabold text-[var(--blue)]">
                  {activeSection.subtest}
                </span>
                <span className="truncate text-xs font-semibold text-[var(--muted)]">
                  Soal {safeIdx + 1} dari {sectionQuestions.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onToggleFlag(currentQuestion.id)}
                className={`min-h-10 cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                  isFlagged
                    ? "border-[#f39c12] bg-[#fff8e6] text-[#9b6200]"
                    : "border-[var(--border)] bg-white text-[var(--muted)] hover:border-[#cbd5e1]"
                }`}
              >
                {isFlagged ? "⚑ Ditandai Ragu" : "⚐ Tandai Ragu-ragu"}
              </button>
            </div>

            <RichFormattedText
              as="div"
              text={currentQuestion.question_text}
              className="mt-4 space-y-2.5 text-[15px] leading-relaxed font-medium text-[var(--ink)]"
            />

            <div className="mt-5 grid gap-2.5">
              {OPTION_LETTERS.filter(
                (letter) =>
                  letter !== "E" ||
                  hasVisibleOption(getQuestionOptionText(currentQuestion, letter)),
              ).map((letter) => {
                const chosen = answers[currentQuestion.id] === letter;
                return (
                  <button
                    key={letter}
                    type="button"
                    onClick={() => onSelectOption(currentQuestion.id, letter)}
                    className={`flex min-h-12 w-full cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition ${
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

          <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] bg-[#fafbfe] px-3.5 py-3 sm:px-6">
            <button
              type="button"
              disabled={safeIdx === 0}
              onClick={() => onSelectIndexInSection(Math.max(0, safeIdx - 1))}
              className="min-h-11 cursor-pointer rounded-xl border border-[var(--border)] bg-white px-3.5 py-2 text-xs font-bold text-[var(--ink)] disabled:cursor-not-allowed disabled:opacity-45 sm:px-4"
            >
              ‹ <span className="hidden xs:inline sm:inline">Sebelumnya</span>
              <span className="sm:hidden">Sblm</span>
            </button>

            <button
              type="button"
              onClick={() => setShowMobileNavSheet(true)}
              className="min-h-11 cursor-pointer rounded-xl border border-[var(--border)] bg-white px-3 py-2 text-xs font-extrabold text-[var(--navy)] tabular-nums lg:hidden"
            >
              {safeIdx + 1} / {sectionQuestions.length} ▾
            </button>
            <div className="hidden text-xs font-bold text-[var(--muted)] tabular-nums lg:block">
              {activeSection.subtest} · Soal {safeIdx + 1} /{" "}
              {sectionQuestions.length}
            </div>

            {safeIdx < sectionQuestions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  onSelectIndexInSection(
                    Math.min(sectionQuestions.length - 1, safeIdx + 1),
                  )
                }
                className="min-h-11 cursor-pointer rounded-xl bg-[var(--blue)] px-3.5 py-2 text-xs font-bold text-white sm:px-4"
              >
                <span className="hidden sm:inline">Berikutnya</span>
                <span className="sm:hidden">Lanjut</span> ›
              </button>
            ) : (
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => setShowConfirmModal(true)}
                className="min-h-11 cursor-pointer rounded-xl bg-[#147a4b] px-3.5 py-2 text-xs font-extrabold text-white disabled:opacity-60 sm:px-4"
              >
                {isLastSection
                  ? "Kumpulkan →"
                  : `Ke ${nextSection.subtest} →`}
              </button>
            )}
          </div>
        </div>

        {/* Desktop Sticky Per-Subtest Question Navigator */}
        <aside className="hidden h-fit rounded-2xl border border-[var(--border)] bg-white p-4 shadow-2xs lg:sticky lg:top-[176px] lg:block">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-extrabold text-[var(--navy)]">
              Navigasi {activeSection.subtest} ({sectionAnsweredCount}/
              {sectionQuestions.length})
            </span>
          </div>
          {renderNavigatorGrid(false)}
        </aside>
      </div>

      {/* Mobile Bottom-Sheet Question Navigator Drawer */}
      {showMobileNavSheet && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Daftar nomor soal ${activeSection.subtest}`}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-[1px] lg:hidden"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setShowMobileNavSheet(false);
            }
          }}
        >
          <div className="max-h-[82dvh] w-full overflow-y-auto rounded-t-2xl border-t border-[var(--border)] bg-white p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl">
            <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-[#dce4ef]" />
            <div className="mb-3.5 flex items-center justify-between gap-2">
              <div>
                <div className="text-sm font-extrabold text-[var(--navy)]">
                  Navigasi Soal {activeSection.subtest}
                </div>
                <div className="text-xs text-[var(--muted)]">
                  {sectionAnsweredCount} dari {sectionQuestions.length} soal
                  terjawab
                </div>
              </div>
              <button
                type="button"
                aria-label="Tutup daftar nomor soal"
                onClick={() => setShowMobileNavSheet(false)}
                className="grid h-11 w-11 cursor-pointer place-items-center rounded-xl border border-[var(--border)] bg-white text-base font-bold text-[var(--muted)]"
              >
                ✕
              </button>
            </div>
            {renderNavigatorGrid(true)}
          </div>
        </div>
      )}

      {/* Advance Subtest / Final Submit Confirmation Modal */}
      {showConfirmModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget && !isSubmitting) {
              setShowConfirmModal(false);
            }
          }}
        >
          <div className="max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-2xl border border-[var(--border)] bg-white p-5 shadow-xl sm:p-6">
            <h2 className="text-lg font-extrabold text-[var(--navy)]">
              {isLastSection
                ? "Kumpulkan Jawaban Tryout?"
                : `Kunci ${activeSection.subtest} & Lanjut ke ${nextSection.subtest}?`}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              {isLastSection ? (
                finalConfirmDescription ?? (
                  <>
                    Kamu telah menjawab <strong>{totalAnsweredCount}</strong>{" "}
                    dari <strong>{totalQuestions}</strong> soal di seluruh
                    subtes. Setelah dikumpulkan, skor dan pembahasan langsung
                    ditampilkan.
                  </>
                )
              ) : (
                <>
                  Kamu telah menjawab <strong>{sectionAnsweredCount}</strong>{" "}
                  dari <strong>{sectionQuestions.length}</strong> soal pada{" "}
                  <strong>
                    {subtestInfo?.name} ({activeSection.subtest})
                  </strong>
                  {sectionFlaggedCount > 0
                    ? ` (${sectionFlaggedCount} ditandai ragu)`
                    : ""}
                  . Setelah berpindah, jawaban <strong>{activeSection.subtest}</strong>{" "}
                  <strong>dikunci permanen</strong> dan timer untuk{" "}
                  <strong>
                    {SNBT_SUBTEST_MAP[nextSection.subtest]?.name} (
                    {nextSection.subtest})
                  </strong>{" "}
                  akan langsung berjalan.
                </>
              )}
            </p>
            <div className="mt-5 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => setShowConfirmModal(false)}
                className="min-h-11 w-full cursor-pointer rounded-xl border border-[var(--border)] bg-white px-4 py-2.5 text-xs font-bold text-[var(--ink)] sm:w-auto"
              >
                Lanjut Mengerjakan
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleConfirmAdvance}
                className="min-h-11 w-full cursor-pointer rounded-xl bg-[#147a4b] px-4 py-2.5 text-xs font-extrabold text-white disabled:opacity-60 sm:w-auto"
              >
                {isSubmitting
                  ? "Mengumpulkan..."
                  : isLastSection
                    ? finalSubmitLabel
                    : `Ya, Kunci & Lanjut ke ${nextSection.subtest}`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
