import { ACHIEVEMENTS } from '~content/history';

// 입상 기록 목록. 홈(사진 옆 요약)과 훈련·경기 > 경기 탭(대회 기록)이 같이 쓴다.
export function AwardList({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex flex-col gap-2 sm:gap-3 ${className}`}>
      {ACHIEVEMENTS.map(item => (
        <li
          key={item.title}
          className="chunky reveal flex items-center gap-3 bg-sun px-4 py-2.5 shadow-none"
        >
          <span className="font-display text-2xl text-dirt tabular-nums">
            {item.year}
          </span>
          <span className="font-display text-lg leading-snug">
            {item.title}
          </span>
        </li>
      ))}
    </ul>
  );
}
