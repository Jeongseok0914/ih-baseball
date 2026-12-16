'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { News } from '~content/news';
import {
  isRecent,
  isUpcoming,
  latestNews,
  newsDate,
} from '~features/home/live';
import { outcome } from '~lib/outcome';
import { seoulToday } from '~lib/today';

// 대회 배지: 시작 전이면 "D-5", 시작일이면 "오늘!", 여러 날 대회가 열리는 중이면 "진행 중"
const dDayLabel = (today: string, date: string) => {
  const days = Math.round((Date.parse(date) - Date.parse(today)) / 86_400_000);
  if (days > 0) return `D-${days}`;
  return days === 0 ? '오늘!' : '진행 중';
};

const NEWS_KIND = {
  event: { label: '지난 대회', style: 'bg-ink/10 text-ink' },
} as const;
const UPCOMING_STYLE = 'bg-sun text-ink';

const CARD =
  'chunky flex h-full flex-col bg-white p-4 shadow-none transition-transform hover:-translate-y-0.5';

// "인헌초 일정": 다가오는 대회(D-day)와 지난 경기 결과를 가로로 넘겨 본다.
// 다가오는 대회가 가까운 순으로 먼저 나오고, 끝난 지 14일 안의 지난 대회·결과가 최신순으로 이어진다(모두 4개까지).
// 보여 줄 것이 없으면 제목까지 통째로 숨긴다.
export function WeekRail({ news }: { news: News[] }) {
  const [today, setToday] = useState<string>();
  useEffect(() => setToday(seoulToday().date), []);
  const upcoming = today
    ? news
        .filter(n => isUpcoming(n, today))
        .sort(
          // 날짜가 정해진 대회가 먼저, 날짜 미정(tentative)은 뒤로.
          (a, b) =>
            Number(a.kind === 'event' && !!a.tentative) -
              Number(b.kind === 'event' && !!b.tentative) ||
            a.date.localeCompare(b.date)
        )
    : [];
  // 오늘 날짜를 알기 전(정적 HTML)에는 아무것도 띄우지 않는다.
  const items = today
    ? [
        ...upcoming,
        ...latestNews(
          news.filter(n => !upcoming.includes(n) && isRecent(n, today)),
          news.length
        ),
      ].slice(0, 4)
    : [];

  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="week-title"
      className="mx-auto max-w-5xl px-4 pt-10"
    >
      <h2 id="week-title" className="font-display text-3xl">
        인헌초 일정
      </h2>
      <ul className="-mx-4 mt-4 flex snap-x scroll-px-4 gap-3 sm:scroll-px-0 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
        {items.map(item => {
          // 경기 결과는 승·패 띠, 다가오는 대회는 D-day, 지난 대회는 "지난 대회".
          const badge =
            item.kind === 'result'
              ? outcome(item.us, item.them)
              : upcoming.includes(item) && today
                ? {
                    label: item.tentative
                      ? '예정'
                      : dDayLabel(today, item.date),
                    style: UPCOMING_STYLE,
                  }
                : NEWS_KIND.event;
          const body = (
            <>
              <span className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-lg px-2 py-0.5 font-display text-sm ${badge.style}`}
                >
                  {badge.label}
                </span>
                <span className="text-ink/60 text-sm">{newsDate(item)}</span>
              </span>
              <span className="mt-2 font-display text-lg leading-snug">
                {item.title}
              </span>
              {item.kind === 'result' ? (
                <span className="mt-1 font-display text-ink/70 tabular-nums">
                  {item.opponent}전 · 인헌 {item.us} : {item.them}
                </span>
              ) : null}
            </>
          );
          return (
            <li
              key={`${item.date}-${item.title}`}
              className="w-[70%] shrink-0 snap-start sm:w-auto"
            >
              {item.href ? (
                <Link href={item.href} className={CARD}>
                  {body}
                </Link>
              ) : (
                <div className={CARD}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
