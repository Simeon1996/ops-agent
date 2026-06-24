"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useAsk } from "@/lib/useAsk";
import { useAppStore } from "@/lib/store";
import { HelixMark } from "@/components/HelixLogo";
import { Badge } from "@/components/ui/Badge";
import { ThinkingState } from "./ThinkingState";
import { AnswerStream } from "./AnswerStream";
import { SourcesRail } from "./SourcesRail";
import { FollowUps } from "./FollowUps";
import { Feedback } from "./Feedback";

export function Conversation({ id }: { id: string }) {
  useAsk(id);
  const convo = useAppStore((s) => s.conversations.find((c) => c.id === id));

  if (!convo) {
    return (
      <div className="mx-auto max-w-md px-6 py-24 text-center">
        <h1 className="text-lg font-semibold text-ink">This conversation has reset</h1>
        <p className="mt-2 text-[14px] text-muted">
          Helix demo sessions live in memory, so refreshing clears them. Ask
          something new to start again.
        </p>
        <Link
          href="/"
          className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-ink px-3.5 py-2 text-[13px] font-medium text-white transition-colors hover:bg-ink/90"
        >
          <ArrowLeft size={15} /> Back to Ask
        </Link>
      </div>
    );
  }

  const thinking = convo.status === "thinking" && convo.answer.length === 0;
  const streaming = convo.status === "streaming";
  const done = convo.status === "done";

  return (
    <div className="mx-auto max-w-5xl px-6 py-8 lg:px-10">
      <Link
        href="/"
        className="mb-5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft size={14} /> Ask
      </Link>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <main className="min-w-0">
          <div className="flex items-center gap-2">
            {convo.category && (
              <Badge variant="accent" mono>
                {convo.category}
              </Badge>
            )}
          </div>
          <h1 className="mt-2.5 text-[24px] font-semibold leading-tight tracking-[-0.02em] text-ink">
            {convo.query}
          </h1>

          <div className="mt-6 flex items-center gap-2 border-b border-border pb-3">
            <HelixMark size={20} />
            <span className="text-[12.5px] font-medium text-ink-soft">
              Helix answer
            </span>
            {(streaming || thinking) && (
              <span className="font-mono text-[11px] text-faint">· generating…</span>
            )}
          </div>

          <div className="mt-5">
            {thinking ? (
              <ThinkingState sources={convo.sources} />
            ) : (
              <AnswerStream
                markdown={convo.answer}
                citations={convo.citations}
                streaming={streaming}
              />
            )}
          </div>

          {done && (
            <>
              <div className="mt-7 border-t border-border pt-5">
                <Feedback conversationId={id} answerText={convo.answer} />
              </div>
              {convo.followups.length > 0 && (
                <div className="mt-7">
                  <FollowUps items={convo.followups} />
                </div>
              )}
            </>
          )}
        </main>

        <aside className="lg:sticky lg:top-20 lg:self-start">
          <SourcesRail citations={convo.citations} loading={!done && convo.citations.length === 0} />
        </aside>
      </div>
    </div>
  );
}
