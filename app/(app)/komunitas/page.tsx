"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { formatDateTimeId, SNBT_SUBTESTS } from "@/lib/progress-utils";
import { getSupabaseClient, isSupabaseBrowserConfigured } from "@/lib/supabase/client";
import { getErrorMessage, isMissingSchemaError } from "@/lib/supabase/errors";
import type { CommunityPost, CommunityTopic, Profile } from "@/lib/supabase/types";
import { useNassy } from "@/components/frontend/NassyProvider";
import {
  AvatarBadge,
  WorkspaceHeroBanner,
} from "@/components/frontend/SkilvulUi";

const TOPIC_OPTIONS: readonly CommunityTopic[] = [
  "Umum",
  ...SNBT_SUBTESTS.map((sub) => sub.code),
];

export default function KomunitasPage() {
  const { currentUser, allUsers, showToast } = useNassy();

  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [topicFilter, setTopicFilter] = useState<"ALL" | CommunityTopic>("ALL");
  const [newTopic, setNewTopic] = useState<CommunityTopic>("Umum");
  const [newContent, setNewContent] = useState("");
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmittingPost, setIsSubmittingPost] = useState(false);
  const [submittingReplyFor, setSubmittingReplyFor] = useState<string | null>(
    null,
  );
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [needsCommunityMigration, setNeedsCommunityMigration] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const profileMap = useMemo(() => {
    const map = new Map<string, Profile>();
    for (const user of allUsers) {
      map.set(user.id, user);
    }
    if (currentUser) {
      map.set(currentUser.id, currentUser);
    }
    return map;
  }, [allUsers, currentUser]);

  useEffect(() => {
    let active = true;

    async function loadPosts() {
      if (!currentUser || !isSupabaseBrowserConfigured()) {
        if (active) setIsLoading(false);
        return;
      }

      try {
        const supabase = getSupabaseClient();
        const { data, error } = await supabase
          .from("community_posts")
          .select("id, user_id, parent_id, topic, content, created_at")
          .order("created_at", { ascending: false })
          .limit(250);

        if (!active) return;
        if (error) throw error;
        setPosts((data as CommunityPost[]) ?? []);
        setNeedsCommunityMigration(false);
        setErrorMessage(null);
      } catch (error) {
        if (!active) return;
        if (isMissingSchemaError(error)) {
          setNeedsCommunityMigration(true);
          setErrorMessage(null);
        } else {
          setErrorMessage(getErrorMessage(error, "Gagal memuat diskusi."));
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void loadPosts();

    return () => {
      active = false;
    };
  }, [currentUser]);

  const { topLevelPosts, repliesByParent } = useMemo(() => {
    const parents: CommunityPost[] = [];
    const replyMap = new Map<string, CommunityPost[]>();

    for (const post of posts) {
      if (!post.parent_id) {
        parents.push(post);
      } else {
        const list = replyMap.get(post.parent_id) ?? [];
        list.push(post);
        replyMap.set(post.parent_id, list);
      }
    }

    // Sort replies oldest -> newest so conversation reads naturally top to bottom
    for (const list of replyMap.values()) {
      list.sort(
        (a, b) =>
          new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
      );
    }

    const filteredParents =
      topicFilter === "ALL"
        ? parents
        : parents.filter((post) => post.topic === topicFilter);

    return {
      topLevelPosts: filteredParents,
      repliesByParent: replyMap,
    };
  }, [posts, topicFilter]);

  async function handleCreatePost(event: FormEvent) {
    event.preventDefault();
    if (!currentUser) return;
    const trimmed = newContent.trim();
    if (!trimmed) {
      showToast("Tulis pesan diskusi terlebih dahulu.");
      return;
    }

    setIsSubmittingPost(true);
    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase
        .from("community_posts")
        .insert({
          user_id: currentUser.id,
          parent_id: null,
          topic: newTopic,
          content: trimmed,
        })
        .select("id, user_id, parent_id, topic, content, created_at")
        .single();

      if (error) throw error;
      if (data) {
        setPosts((prev) => [data as CommunityPost, ...prev]);
      }
      setNewContent("");
      showToast("Diskusi berhasil dikirim.");
    } catch (error) {
      if (isMissingSchemaError(error)) {
        setNeedsCommunityMigration(true);
      }
      showToast(getErrorMessage(error, "Gagal mengirim diskusi."));
    } finally {
      setIsSubmittingPost(false);
    }
  }

  async function handleCreateReply(
    event: FormEvent,
    parentPost: CommunityPost,
  ) {
    event.preventDefault();
    if (!currentUser) return;
    const trimmed = (replyDrafts[parentPost.id] ?? "").trim();
    if (!trimmed) return;

    setSubmittingReplyFor(parentPost.id);
    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase
        .from("community_posts")
        .insert({
          user_id: currentUser.id,
          parent_id: parentPost.id,
          topic: parentPost.topic,
          content: trimmed,
        })
        .select("id, user_id, parent_id, topic, content, created_at")
        .single();

      if (error) throw error;
      if (data) {
        setPosts((prev) => [data as CommunityPost, ...prev]);
      }
      setReplyDrafts((prev) => ({ ...prev, [parentPost.id]: "" }));
    } catch (error) {
      showToast(getErrorMessage(error, "Gagal mengirim komentar."));
    } finally {
      setSubmittingReplyFor(null);
    }
  }

  async function handleDeletePost(postId: string) {
    if (!currentUser) return;
    setDeletingId(postId);
    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase
        .from("community_posts")
        .delete()
        .eq("id", postId)
        .eq("user_id", currentUser.id);

      if (error) throw error;
      setPosts((prev) =>
        prev.filter((item) => item.id !== postId && item.parent_id !== postId),
      );
      showToast("Komentar dihapus.");
    } catch (error) {
      showToast(getErrorMessage(error, "Gagal menghapus komentar."));
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="space-y-5">
      <WorkspaceHeroBanner title="Komunitas & Diskusi" />

      {needsCommunityMigration ? (
        <div className="rounded-2xl border border-[#f7d894] bg-[#fffbeb] p-4.5 text-sm text-[#8a5300]">
          <div className="font-bold">
            ⚠ Tabel Diskusi Komunitas Belum Dibuat di Supabase
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[#925c09] sm:text-sm">
            Jalankan file SQL{" "}
            <code className="rounded bg-white/80 px-1.5 py-0.5 font-mono text-xs">
              supabase/migrations/20261208_community_discussions.sql
            </code>{" "}
            di <b>Supabase Dashboard → SQL Editor</b>, lalu muat ulang halaman.
          </p>
        </div>
      ) : null}

      {/* Composer */}
      <form
        onSubmit={handleCreatePost}
        className="rounded-2xl border border-[var(--border)] bg-white p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="community-post-input"
            className="text-sm font-extrabold text-[var(--navy)]"
          >
            Tulis Diskusi atau Pertanyaan
          </label>
          <select
            aria-label="Pilih topik diskusi"
            value={newTopic}
            onChange={(event) =>
              setNewTopic(event.target.value as CommunityTopic)
            }
            className="rounded-lg border border-[#dce4ef] bg-[#f8fafd] px-3 py-1.5 text-xs font-bold text-[var(--ink)] outline-none focus:border-[var(--blue)]"
          >
            {TOPIC_OPTIONS.map((topic) => (
              <option key={topic} value={topic}>
                Topik: {topic}
              </option>
            ))}
          </select>
        </div>

        <textarea
          id="community-post-input"
          rows={3}
          maxLength={2000}
          value={newContent}
          onChange={(event) => setNewContent(event.target.value)}
          placeholder="Tanya soal yang bikin bingung, bahas strategi SNBT, atau tulis komentar..."
          className="mt-3 w-full resize-y rounded-xl border border-[#dce4ef] bg-[#f8fafd] p-3 text-sm text-[var(--ink)] outline-none transition focus:border-[var(--blue)] focus:bg-white"
        />

        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="text-xs text-[var(--muted)]">
            {newContent.trim().length}/2000
          </span>
          <button
            type="submit"
            disabled={isSubmittingPost || !newContent.trim()}
            className="cursor-pointer rounded-lg bg-[var(--navy)] px-4 py-2 text-xs font-bold text-white transition hover:bg-[var(--blue)] disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
          >
            {isSubmittingPost ? "Mengirim..." : "Kirim Diskusi"}
          </button>
        </div>
      </form>

      {/* Topic Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {(["ALL", ...TOPIC_OPTIONS] as const).map((topic) => {
          const active = topicFilter === topic;
          return (
            <button
              key={topic}
              type="button"
              onClick={() => setTopicFilter(topic)}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                active
                  ? "border-[var(--navy)] bg-[var(--navy)] text-white"
                  : "border-[var(--border)] bg-white text-[var(--muted)] hover:border-[var(--blue)] hover:text-[var(--navy)]"
              }`}
            >
              {topic === "ALL" ? "Semua" : topic}
            </button>
          );
        })}
      </div>

      {/* Discussions Feed */}
      {isLoading ? (
        <div className="rounded-2xl border border-[var(--border)] bg-white p-8 text-center text-sm text-[var(--muted)]">
          Memuat diskusi...
        </div>
      ) : errorMessage ? (
        <div className="rounded-2xl border border-[#ffd4d4] bg-[#fff1f1] p-5 text-sm text-[#a52b36]">
          {errorMessage}
        </div>
      ) : topLevelPosts.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] bg-white p-8 text-center text-sm text-[var(--muted)]">
          Belum ada diskusi pada topik ini. Jadilah yang pertama berkomentar!
        </div>
      ) : (
        <div className="space-y-4">
          {topLevelPosts.map((post) => {
            const author = profileMap.get(post.user_id);
            const authorName = author?.name ?? "Peserta Nassy";
            const isMine = currentUser?.id === post.user_id;
            const replies = repliesByParent.get(post.id) ?? [];
            const replyDraft = replyDrafts[post.id] ?? "";

            return (
              <article
                key={post.id}
                className="rounded-2xl border border-[var(--border)] bg-white p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <AvatarBadge
                      name={authorName}
                      size="sm"
                      highlight={isMine}
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="truncate text-sm font-extrabold text-[var(--ink)]">
                          {authorName}
                        </span>
                        {isMine ? (
                          <span className="rounded-full bg-[var(--blue-soft)] px-2 py-0.5 text-[10px] font-extrabold text-[var(--blue)]">
                            Kamu
                          </span>
                        ) : null}
                        <span className="rounded-md bg-[#f1f5f9] px-2 py-0.5 text-[10px] font-bold text-[var(--navy)]">
                          {post.topic}
                        </span>
                      </div>
                      <div className="text-[11px] text-[var(--muted)]">
                        {formatDateTimeId(post.created_at)}
                      </div>
                    </div>
                  </div>

                  {isMine ? (
                    <button
                      type="button"
                      disabled={deletingId === post.id}
                      onClick={() => void handleDeletePost(post.id)}
                      className="cursor-pointer text-xs font-semibold text-[var(--muted)] transition hover:text-[#d92d20] disabled:opacity-50"
                    >
                      Hapus
                    </button>
                  ) : null}
                </div>

                <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[var(--ink)]">
                  {post.content}
                </p>

                {/* Replies / Comments */}
                <div className="mt-4 space-y-2.5 border-t border-[#eef2f7] pt-3.5">
                  {replies.map((reply) => {
                    const replyAuthor = profileMap.get(reply.user_id);
                    const replyAuthorName =
                      replyAuthor?.name ?? "Peserta Nassy";
                    const isMyReply = currentUser?.id === reply.user_id;

                    return (
                      <div
                        key={reply.id}
                        className="flex items-start justify-between gap-3 rounded-xl bg-[#f8fafc] px-3.5 py-2.5"
                      >
                        <div className="flex min-w-0 items-start gap-2.5">
                          <AvatarBadge
                            name={replyAuthorName}
                            size="sm"
                            highlight={isMyReply}
                          />
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-xs font-extrabold text-[var(--ink)]">
                                {replyAuthorName}
                              </span>
                              <span className="text-[11px] text-[var(--muted)]">
                                · {formatDateTimeId(reply.created_at)}
                              </span>
                            </div>
                            <p className="mt-0.5 whitespace-pre-wrap text-xs leading-relaxed text-[#344054] sm:text-sm">
                              {reply.content}
                            </p>
                          </div>
                        </div>

                        {isMyReply ? (
                          <button
                            type="button"
                            disabled={deletingId === reply.id}
                            onClick={() => void handleDeletePost(reply.id)}
                            className="shrink-0 cursor-pointer text-[11px] font-semibold text-[var(--muted)] transition hover:text-[#d92d20] disabled:opacity-50"
                          >
                            Hapus
                          </button>
                        ) : null}
                      </div>
                    );
                  })}

                  <form
                    onSubmit={(event) => void handleCreateReply(event, post)}
                    className="flex items-center gap-2 pt-1"
                  >
                    <input
                      type="text"
                      maxLength={2000}
                      value={replyDraft}
                      onChange={(event) =>
                        setReplyDrafts((prev) => ({
                          ...prev,
                          [post.id]: event.target.value,
                        }))
                      }
                      placeholder="Tulis komentar..."
                      className="min-h-10 flex-1 rounded-lg border border-[#dce4ef] bg-[#f8fafd] px-3 py-2 text-xs text-[var(--ink)] outline-none transition focus:border-[var(--blue)] focus:bg-white sm:text-sm"
                    />
                    <button
                      type="submit"
                      disabled={
                        submittingReplyFor === post.id || !replyDraft.trim()
                      }
                      className="min-h-10 shrink-0 cursor-pointer rounded-lg border border-[var(--border)] bg-white px-3.5 py-2 text-xs font-bold text-[var(--navy)] transition hover:border-[var(--blue)] hover:text-[var(--blue)] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {submittingReplyFor === post.id ? "..." : "Balas"}
                    </button>
                  </form>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
