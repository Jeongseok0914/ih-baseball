import { PageHero } from '~components/page-hero';
import { TeamTabs } from '~components/play-tabs';
import { GRADUATES } from '~content/players';
import { Heritage } from '~features/team/ui/Heritage';
import { ProfileCard } from '~features/team/ui/ProfileCard';

export function Alumni() {
  return (
    <main>
      <PageHero title="졸업생">
        인헌 운동장에서 함께 뛰고 졸업한 선배들이에요. 1980년 창단부터 이어 온
        선배들 이야기도 여기 모았어요.
      </PageHero>

      <div className="mx-auto max-w-5xl px-4">
        <TeamTabs active="/team/alumni" />

        {GRADUATES.map(({ year, players }) => (
          <section
            key={year}
            aria-labelledby={`graduates-${year}`}
            className="mt-12"
          >
            <h2 id={`graduates-${year}`} className="font-display text-3xl">
              {year} 졸업
              <span className="ml-2 text-ink/60 text-xl">
                {players.length}명
              </span>
            </h2>
            <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {players.map((player, index) => (
                <ProfileCard
                  key={player.number}
                  number={player.number}
                  name={player.name}
                  detail={
                    player.school
                      ? `${player.school} 진학`
                      : '진학 학교 준비 중'
                  }
                  comment={player.comment}
                  photo={player.photo}
                  face={{ kind: 'kid', grade: player.grade, seed: index }}
                  videos={[]}
                />
              ))}
            </ul>
          </section>
        ))}

        <Heritage />
      </div>
    </main>
  );
}
