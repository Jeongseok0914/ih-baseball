import Image, { type StaticImageData } from 'next/image';
import { CharacterFace, type Face } from '~components/team-character';
import { TrainingVideoButton } from '~components/training-video';
import type { TrainingVideo } from '~content/training-videos';
import { JerseyNumber } from '~features/team/ui/JerseyNumber';

type CardProps = {
  number: number;
  name: string;
  badge?: string;
  detail: string;
  comment?: string;
  photo?: StaticImageData;
  // 사진이 없을 때 원 안에 나오는 캐릭터 얼굴.
  face: Face;
  // 지도자 카드는 잔디색으로 구분한다.
  isStaff?: boolean;
  // 훈련 영상이 있으면 카드 맨 아래에 영상 버튼을 붙인다. 여러 개면 개수를 보여 준다.
  videos: TrainingVideo[];
};

export function ProfileCard({
  number,
  name,
  badge,
  detail,
  comment,
  photo,
  face,
  isStaff = false,
  videos,
}: CardProps) {
  return (
    <li
      className={`chunky reveal relative flex flex-col p-4 sm:p-5 ${isStaff ? 'bg-grass text-white' : 'bg-white'}`}
    >
      {/* 오른쪽 위 작은 원. 동의받은 사진이 있으면 사진, 없으면 캐릭터. */}
      <span className="absolute top-3 right-3 size-14 overflow-hidden rounded-full border-[3px] border-ink bg-sun/60 sm:size-16">
        {photo ? (
          <Image
            src={photo}
            alt={`${name} 사진`}
            className="skeleton size-full object-cover"
          />
        ) : (
          <CharacterFace
            face={face}
            label={`${name} 캐릭터`}
            className="size-full"
          />
        )}
      </span>
      <JerseyNumber number={number} name={name} />
      <p className="mt-3 flex flex-wrap items-center gap-2 font-display text-xl sm:text-2xl">
        {name}
        {badge ? (
          <span className="rounded-lg border-2 border-ink bg-sun px-2 py-0.5 text-ink text-sm">
            {badge}
          </span>
        ) : null}
      </p>
      <p
        className={`mt-1 text-sm sm:text-base ${isStaff ? 'text-white/85' : 'text-ink/75'}`}
      >
        {detail}
      </p>
      {comment ? (
        <p className="mt-3 border-current/20 border-t pt-3">“{comment}”</p>
      ) : null}
      {videos.length > 0 ? (
        <div className="mt-auto pt-3">
          <TrainingVideoButton
            videos={videos}
            className="inline-flex min-h-10 w-full items-center justify-center gap-1 rounded-xl bg-stitch px-2 pt-0.5 font-display text-white shadow-[0_3px_0_#7d1a15] active:translate-y-0.5"
          >
            <span aria-hidden="true">▶</span> 훈련 영상
            {videos.length > 1 ? ` ${videos.length}` : ''}
          </TrainingVideoButton>
        </div>
      ) : null}
    </li>
  );
}
