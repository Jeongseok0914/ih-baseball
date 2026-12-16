import { PageHero } from '~components/page-hero';
import { TeamTabs } from '~components/play-tabs';
import { PLAYERS, ROSTER_SEASON } from '~content/players';
import { COACH, STAFF } from '~content/site';
import { TRAINING_VIDEOS, videoPlayer } from '~content/training-videos';
import { ProfileCard } from '~features/team/ui/ProfileCard';

const GRADES = [6, 5, 4, 3, 2, 1] as const;

export function Team() {
  return (
    <main>
      <PageHero title={`${ROSTER_SEASON} 현역 라인업`}>
        {COACH.name} {COACH.title}님과 함께 운동장을 뛰는 친구들입니다. 모두
        투수도 함께 해요.
      </PageHero>

      <div className="mx-auto max-w-5xl px-4">
        <TeamTabs active="/team" />
        {PLAYERS.length === 0 ? (
          <p className="chunky mt-12 bg-white p-6 text-ink/70 shadow-none">
            선수 소개를 준비하고 있습니다.
          </p>
        ) : (
          GRADES.map(grade => {
            const players = PLAYERS.filter(p => p.grade === grade);
            if (players.length === 0) return null;

            return (
              <section
                key={grade}
                aria-labelledby={`grade-${grade}`}
                className="mt-12"
              >
                <h2 id={`grade-${grade}`} className="font-display text-3xl">
                  {grade}학년
                </h2>
                <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                  {players.map(player => (
                    <ProfileCard
                      key={player.number}
                      number={player.number}
                      name={player.name}
                      badge={player.role}
                      detail={[...player.positions, player.hand]
                        .filter(Boolean)
                        .join(' · ')}
                      comment={player.comment}
                      photo={player.photo}
                      face={{
                        kind: 'kid',
                        grade: player.grade,
                        seed: PLAYERS.indexOf(player),
                      }}
                      videos={TRAINING_VIDEOS.filter(
                        v =>
                          v.player === player.number &&
                          videoPlayer(v)?.name === player.name
                      )}
                    />
                  ))}
                </ul>
              </section>
            );
          })
        )}

        {/* 지도자는 선수들 아래에 둔다. */}
        <section aria-labelledby="staff-title" className="mt-14">
          <h2 id="staff-title" className="font-display text-3xl">
            지도자
          </h2>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {STAFF.map(staff => (
              <ProfileCard
                key={staff.number}
                number={staff.number}
                name={staff.name}
                detail={staff.title}
                isStaff
                videos={[]}
                face={{
                  kind: staff.number === COACH.number ? 'headCoach' : 'coach',
                }}
              />
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
