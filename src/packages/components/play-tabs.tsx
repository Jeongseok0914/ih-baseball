import Link from 'next/link';

type Tab = { href: string; label: string };

const PLAY_TABS = [
  { href: '/games', label: '경기' },
  { href: '/schedule', label: '훈련' },
] as const;

const TEAM_TABS = [
  { href: '/team', label: '현역' },
  { href: '/team/alumni', label: '졸업생' },
] as const;

// 메뉴 하나 안의 탭. 첫 탭이 메뉴를 눌렀을 때 가는 페이지다.
function MenuTabs({
  label,
  tabs,
  active,
}: {
  label: string;
  tabs: readonly Tab[];
  active: string;
}) {
  return (
    <nav aria-label={label} className="mt-8 flex gap-2">
      {tabs.map(tab => (
        <Link
          key={tab.href}
          href={tab.href}
          aria-current={tab.href === active ? 'page' : undefined}
          className={`chunky flex min-h-12 flex-1 items-center justify-center font-display text-xl shadow-none sm:flex-none sm:px-10 ${
            tab.href === active ? 'bg-ink text-white' : 'bg-white'
          }`}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}

// '훈련·경기' 메뉴. 경기 탭이 먼저(메뉴를 누르면 /games).
export const PlayTabs = ({
  active,
}: {
  active: (typeof PLAY_TABS)[number]['href'];
}) => <MenuTabs label="훈련·경기" tabs={PLAY_TABS} active={active} />;

// '선수단' 메뉴. 현역 탭이 먼저(메뉴를 누르면 /team).
export const TeamTabs = ({
  active,
}: {
  active: (typeof TEAM_TABS)[number]['href'];
}) => <MenuTabs label="선수단" tabs={TEAM_TABS} active={active} />;
