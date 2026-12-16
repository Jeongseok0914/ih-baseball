import type { StaticImageData } from 'next/image';

export type Player = {
  number: number;
  name: string;
  grade: 1 | 2 | 3 | 4 | 5 | 6;
  positions: string[];
  role?: '주장' | '부주장';
  hand?: `${'우' | '좌'}투${'우' | '좌' | '양'}타`;
  comment?: string;
  // 보호자 동의를 받은 사진만 넣는다. 없으면 카드 오른쪽 위 원에 학년별 캐릭터 얼굴이 나온다.
  photo?: StaticImageData;
};

export const ROSTER_SEASON = 2027;

// 보호자 동의를 받은 선수만 넣는다. 동의가 철회되면 바로 지운다.
// 학년 안에서는 이 배열 순서(입단 순서)대로 화면에 나온다.
export const ROSTER_2026: Player[] = [
  {
    number: 33,
    name: '이승하',
    grade: 6,
    positions: ['포수'],
    role: '주장',
    hand: '우투우타',
  },
  {
    number: 22,
    name: '박보영',
    grade: 6,
    positions: ['포수'],
    role: '부주장',
    hand: '우투우타',
  },
  {
    number: 31,
    name: '강병준',
    grade: 6,
    positions: ['내야수'],
    hand: '우투좌타',
  },
  {
    number: 21,
    name: '이준희',
    grade: 6,
    positions: ['외야수'],
    hand: '우투우타',
  },
  {
    number: 6,
    name: '김민호',
    grade: 6,
    positions: ['내야수'],
    hand: '우투우타',
  },
  {
    number: 17,
    name: '오민준',
    grade: 6,
    positions: ['외야수'],
    hand: '우투좌타',
  },
  {
    number: 10,
    name: '이한이',
    grade: 5,
    positions: ['내야수'],
    hand: '우투우타',
  },
  {
    number: 18,
    name: '김현승',
    grade: 5,
    positions: ['포수'],
    hand: '우투우타',
  },
  {
    number: 13,
    name: '장시원',
    grade: 5,
    positions: ['외야수'],
    hand: '우투우타',
  },
  {
    number: 5,
    name: '김태윤',
    grade: 5,
    positions: ['내야수'],
    hand: '우투우타',
  },
  {
    number: 36,
    name: '조유근',
    grade: 5,
    positions: ['내야수'],
    hand: '우투양타',
  },
  {
    number: 3,
    name: '김승연',
    grade: 5,
    positions: ['외야수'],
    hand: '좌투좌타',
  },
  {
    number: 16,
    name: '정재원',
    grade: 5,
    positions: ['포수'],
    hand: '우투우타',
  },
  {
    number: 9,
    name: '연지성',
    grade: 4,
    positions: ['외야수'],
    hand: '우투우타',
  },
  {
    number: 23,
    name: '변주하',
    grade: 4,
    positions: ['내야수'],
    hand: '우투우타',
  },
  {
    number: 11,
    name: '김민준',
    grade: 4,
    positions: ['외야수'],
    hand: '우투우타',
  },
  {
    number: 1,
    name: '김예승',
    grade: 2,
    positions: ['외야수'],
    hand: '우투양타',
  },
  {
    number: 7,
    name: '김소헌',
    grade: 2,
    positions: ['외야수'],
    hand: '좌투좌타',
  },
];

const NEXT_GRADE = { 1: 2, 2: 3, 3: 4, 4: 5, 5: 6 } as const;
const LEADERS: Partial<Record<number, Player['role']>> = {
  10: '주장',
  18: '부주장',
};

export const PLAYERS: Player[] = ROSTER_2026.flatMap(player => {
  if (player.grade === 6) return [];
  return [
    {
      ...player,
      grade: NEXT_GRADE[player.grade],
      role: LEADERS[player.number],
    },
  ];
});

// 2026 졸업생 진학 중학교. 등번호: 학교 이름(예: 33: '이수중'). 비어 있으면 "진학 학교 준비 중".
const SCHOOLS_2026: Partial<Record<number, string>> = {
  33: '영남중',
  22: '동도중',
  31: '영동중',
  21: '영동중',
  6: '영동중',
  17: '영동중',
};

// 졸업생. 해마다 그해 6학년을 한 줄 더한다(최근 졸업이 먼저).
// 주장·부주장은 현역 때 역할이라 졸업생에는 싣지 않는다.
export const GRADUATES: {
  year: number;
  players: (Omit<Player, 'role'> & { school?: string })[];
}[] = [
  {
    year: 2026,
    players: ROSTER_2026.filter(player => player.grade === 6).map(
      ({ role: _role, ...player }) => ({
        ...player,
        school: SCHOOLS_2026[player.number],
      })
    ),
  },
];
