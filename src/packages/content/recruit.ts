import type { StaticImageData } from 'next/image';
import heroTeam from '~content/images/hero-team.jpg';
import heroVideoPoster from '~content/images/hero-video.jpg';
import heroVideoMobilePoster from '~content/images/hero-video-mobile.jpg';
import reelDdTt from '~content/images/reels/DdTtGQmuaFb.jpg';
import reelDe6 from '~content/images/reels/De6_1cNODaz.jpg';
import reelDSmY from '~content/images/reels/DSmY-TNEU1H.jpg';
import reelDTUy from '~content/images/reels/DTUy3fukeWZ.jpg';
import reelDZiA from '~content/images/reels/DZiAyWbzpF7.jpg';
import reelDZXq from '~content/images/reels/DZXqCu9TTfw.jpg';

// 신입 부원 모집 안내. 모든 페이지 위 띠와 홈 첫 화면에 쓴다.
export const RECRUIT = {
  // 다음 해 입단 모집이라 현역 라인업 시즌과 따로 둔다.
  season: 2027,
  grades: '1~5학년',
  // 띠에 차례로 흐르는 짧은 문구.
  ticker: [
    '야구 처음이어도 괜찮아요',
    '훈련하는 날 언제든 체험',
    '감독님께 바로 연락',
  ],
};

// 첫 화면 사진. 보호자 동의를 받은 사진을 content/images 에 넣고 static import 한다.
// null 이면 사진 자리 표시가 보인다.
// 첫 화면 배경 영상(소리 없음). 단체 체력·타격(김예승·김소헌)·수비 훈련과 포수(김현승) 영상 12곳에서 2초씩 뽑아 화면 전환으로 이은 약 20초.
// 넓은 화면용(1280×548, 약 4.2MB)과 휴대폰용(720×900 세로, 약 3.7MB)을 따로 만들어 화질을 지킨다.
// 영상에 박힌 이름·예능 자막은 잘라 냈다. 훈련 영상이 늘면 다시 만든다.
// public 파일은 basePath 가 자동으로 붙지 않아 직접 붙인다. 서버 컴포넌트(Home)에서 읽어 넘긴다.
export const HERO_VIDEO = {
  src: `${process.env.PAGES_BASE_PATH ?? ''}/videos/hero.mp4`,
  mobileSrc: `${process.env.PAGES_BASE_PATH ?? ''}/videos/hero-mobile.mp4`,
  poster: heroVideoPoster,
  mobilePoster: heroVideoMobilePoster,
};

// 2025 교육감배 준우승 단체사진. 홈 입상 기록 옆에 나온다.
export const HERO_PHOTO: { src: StaticImageData; alt: string } | null = {
  src: heroTeam,
  alt: '2025 서울특별시 교육감배 U12 야구대회 준우승 현수막과 트로피를 들고 운동장에 모인 인헌초 야구부',
};

export const NAVER_BLOG = {
  name: '인헌초 야구부 블로그',
  url: 'https://m.blog.naver.com/inhunbaseball',
  featured: {
    title: '인헌초 야구부의 ‘틈만나면,’ 방송 출연 이야기',
    url: 'https://m.blog.naver.com/inhunbaseball/224165794923',
  },
};

// 인스타그램. reels 의 code 는 릴스 주소(instagram.com/reel/여기/)의 코드,
// thumb 는 표지 이미지(instagram.com/p/코드/media/?size=l 에서 받아 content/images/reels 에 둔다).
// 비어 있으면 짧은 영상 자리 표시가 보인다.
export const INSTAGRAM: {
  url: string;
  reels: { code: string; thumb: StaticImageData }[];
} = {
  url: 'https://www.instagram.com/inhunyagu',
  // 최근 릴스 6개(고정 게시물 제외). 최신이 앞.
  reels: [
    { code: 'De6_1cNODaz', thumb: reelDe6 },
    { code: 'DdTtGQmuaFb', thumb: reelDdTt },
    { code: 'DZiAyWbzpF7', thumb: reelDZiA },
    { code: 'DZXqCu9TTfw', thumb: reelDZXq },
    { code: 'DTUy3fukeWZ', thumb: reelDTUy },
    { code: 'DSmY-TNEU1H', thumb: reelDSmY },
  ],
};

// 카카오톡 채널 상담 주소(예: https://pf.kakao.com/_xxxx/chat). 비어 있으면 '준비 중'으로 보인다.
export const KAKAO_CHANNEL = 'https://pf.kakao.com/_EAAmX/chat';

// 학부모님 후기. 비어 있으면 홈의 후기 구역이 숨겨진다.
// 학부모님께 문구와 학년 표시를 확인받은 뒤 넣는다.
export const TESTIMONIALS: { quote: string; who: string }[] = [
  {
    quote:
      '야구를 한 번도 안 해 본 아이였는데, 이제는 주말만 기다려요. 운동장에서 친구들이 생긴 게 제일 좋아요.',
    who: '3학년 학부모',
  },
  {
    quote:
      '공부랑 같이 할 수 있을지 걱정했는데, 수업 끝나고 훈련하니 생활 리듬이 오히려 잡혔어요.',
    who: '5학년 학부모',
  },
  {
    quote:
      '감독님이 아이 하나하나 기본기부터 봐 주셔서 믿고 보내요. 경기 영상은 온 가족이 같이 봐요.',
    who: '6학년 학부모',
  },
];
