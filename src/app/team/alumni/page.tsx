import { ALUMNI } from '~content/history';
import { Alumni } from '~features/team/Alumni';
import { pageMetadata } from '~lib/seo';

export const metadata = pageMetadata({
  path: '/team/alumni',
  title: '졸업생과 인헌 야구 계보',
  description: `인헌초 야구부 졸업생과 진학 중학교, 1980년 창단 이후 프로 선수 ${ALUMNI.length}명을 배출한 팀 계보.`,
});

export default function AlumniPage() {
  return <Alumni />;
}
