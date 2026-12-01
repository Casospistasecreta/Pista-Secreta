import { BadgeCheck, Ban, Heart, MessageCircle, Repeat2, UserRound } from "lucide-react";
import { useDevice } from "../state/DeviceProvider";
import { AppShell } from "../components/AppShell";
import { Avatar } from "../components/Media";
import { EvidenceToggle } from "../components/EvidenceToggle";
import type { PixiePost } from "../types";
import { useLanguage, useT } from "@/i18n/LanguageProvider";
import type { ResolvedLocalized } from "@/i18n/types";

const ACCENT = "#d6c2ff";

function useProfile() {
  const { caseData } = useDevice();
  const t = useT();
  const people = caseData.pixie?.people ?? [];
  return (handle: string) => (
    people.find((person) => person.handle === handle) ?? {
      handle,
      displayName: handle.replace(/^@/, ""),
      bio: t("pixie.profileMissing"),
      avatarSeed: handle,
      posts: 0,
      followers: 0,
      following: 0,
    }
  );
}

function PostRow({ post, detail = false }: { post: ResolvedLocalized<PixiePost>; detail?: boolean }) {
  const { open } = useDevice();
  const { lang } = useLanguage();
  const profileOf = useProfile();
  const t = useT();
  const who = profileOf(post.author);
  return (
    <article className="border-b border-[var(--inv-line)] px-4 py-4">
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => open({ app: "pixie", view: "profile", id: post.author })}
          aria-label={t("pixie.openProfile", { handle: post.author })}
        >
          <Avatar name={who.displayName} seed={who.avatarSeed} src={who.avatarSrc} size={40} ring />
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-[13px]">
            <span className="truncate font-medium">{who.displayName}</span>
            {post.official && <BadgeCheck size={13} style={{ color: ACCENT }} aria-label={t("pixie.officialAccount")} />}
            <span className="truncate text-[var(--inv-dim)]">{post.author}</span>
          </div>
          <p className="inv-mono text-[10px] text-[var(--inv-dim-2)]">{post.at}</p>
          {post.recovered && (
            <p className="inv-mono mt-2 inline-flex items-center gap-1.5 rounded-full border border-dashed px-2.5 py-1 text-[10px] uppercase tracking-[.12em] text-[var(--inv-danger)]">
              <Ban size={11} /> {t("pixie.deletedRecovered")}
            </p>
          )}
          <button
            type="button"
            className="mt-1.5 block w-full text-left"
            onClick={() => !detail && open({ app: "pixie", view: "post", id: post.id })}
          >
            <p className="whitespace-pre-line text-[14px] leading-relaxed">{post.text}</p>
          </button>
          {post.media?.src && (
            <img
              src={post.media.src}
              alt={post.media.caption ?? t("pixie.postImageAlt")}
              loading="lazy"
              className="mt-3 max-h-[420px] w-full rounded-2xl border object-cover"
            />
          )}
          <div className="mt-3 flex items-center gap-6 text-[var(--inv-dim)]">
            <span className="inline-flex items-center gap-1.5 text-[12px]">
              <MessageCircle size={15} />{post.commentsDisabled ? "—" : post.comments.length}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[12px]"><Repeat2 size={16} /></span>
            <span className="inline-flex items-center gap-1.5 text-[12px]">
              <Heart size={15} />{(post.likes ?? 0).toLocaleString(lang)}
            </span>
          </div>
          <div className="pt-3">
            <EvidenceToggle
              compact
              accent={ACCENT}
              item={{
                id: `pixie:${post.id}`,
                appId: "pixie",
                title: post.text.slice(0, 60),
                subtitle: `O Pixie · ${post.author} · ${post.at}`,
                target: { app: "pixie", view: "post", id: post.id },
              }}
            />
          </div>
        </div>
      </div>
    </article>
  );
}

export function PixieApp() {
  const { caseData, current, open, labelFor } = useDevice();
  const { lang } = useLanguage();
  const t = useT();
  const pixie = caseData.pixie;
  const profileOf = useProfile();
  if (!pixie) return null;
  const title = <span className="inv-display text-[20px]">{labelFor("pixie", t("app.pixie"))}</span>;

  if (current?.view === "post") {
    const post = pixie.posts.find((entry) => entry.id === current.id);
    if (post) {
      return (
        <AppShell accent={ACCENT} title={t("pixie.publication")} subtitle={post.at} padded={false}>
          <PostRow post={post} detail />
          <div className="px-4 py-4">
            <p className="inv-mono pb-3 text-[10px] uppercase text-[var(--inv-dim-2)]">{t("pixie.replies")}</p>
            {post.commentsDisabled && <p className="text-[13px] text-[var(--inv-dim)]">{t("pixie.commentsDisabled")}</p>}
            {!post.commentsDisabled && post.comments.length === 0 && <p className="text-[13px] text-[var(--inv-dim)]">{t("pixie.noReplies")}</p>}
            {post.comments.map((comment) => {
              const who = profileOf(comment.author);
              return (
                <div key={comment.id} className="flex gap-3 border-b border-[var(--inv-line)] py-3">
                  <Avatar name={who.displayName} seed={who.avatarSeed} src={who.avatarSrc} size={30} />
                  <div className="min-w-0 flex-1">
                    <button type="button" onClick={() => open({ app: "pixie", view: "profile", id: comment.author })} className="text-[12px]" style={{ color: ACCENT }}>
                      {comment.author}
                    </button>
                    <p className="text-[13px]">{comment.text}</p>
                    <span className="inv-mono text-[10px] text-[var(--inv-dim-2)]">{comment.at}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </AppShell>
      );
    }
  }

  if (current?.view === "profile" && current.id) {
    const who = profileOf(current.id);
    const ownPosts = pixie.posts.filter((post) => post.author === who.handle);
    const stats = [
      [t("pixie.posts"), who.posts],
      [t("pixie.followers"), who.followers],
      [t("pixie.following"), who.following],
    ] as const;
    return (
      <AppShell accent={ACCENT} title={who.handle} padded={false}>
        <div className="px-4 py-5">
          <div className="flex items-center gap-5">
            <Avatar name={who.displayName} seed={who.avatarSeed} src={who.avatarSrc} size={72} ring />
            <div className="flex flex-1 justify-around text-center">
              {stats.map(([label, value]) => (
                <div key={label}>
                  <p>{Number(value).toLocaleString(lang)}</p>
                  <p className="inv-mono text-[9px] uppercase text-[var(--inv-dim-2)]">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="pt-4 text-[14px]">{who.displayName}</p>
          <p className="text-[13px] text-[var(--inv-dim)]">{who.bio}</p>
        </div>
        {ownPosts.length === 0
          ? <div className="flex flex-col items-center gap-2 px-6 py-10 text-center"><UserRound size={22} className="text-[var(--inv-dim-2)]" /><p className="text-[13px] text-[var(--inv-dim)]">{t("pixie.noPosts")}</p></div>
          : ownPosts.map((post) => <PostRow key={post.id} post={post} />)}
      </AppShell>
    );
  }

  return (
    <AppShell accent={ACCENT} title={title} subtitle={t("pixie.feedSubtitle")} padded={false} headerBackground="linear-gradient(180deg,rgba(214,194,255,.14),transparent)">
      {pixie.posts.map((post) => <PostRow key={post.id} post={post} />)}
    </AppShell>
  );
}
