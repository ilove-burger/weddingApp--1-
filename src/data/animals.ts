export interface AnimalCharacter {
  id: string;
  emoji: string;
  name: string;
  koreanName: string;
  title: string;
  traits: string[];
  strengths: string[];
  weaknesses: string[];
  quote: string;
  recommendedPackage: {
    emoji: string;
    name: string;
    description: string;
  };
  coupon: {
    title: string;
    discount: string;
    description: string;
    validDays: number;
  };
  color: {
    primary: string;
    secondary: string;
    gradient: string;
  };
  rarity: number; // percentage
}

export const animals: AnimalCharacter[] = [
  {
    id: 'unicorn',
    emoji: '🦄',
    name: 'Unicorn',
    koreanName: '유니콘',
    title: '환상 추구형',
    traits: ['동화 같은 결혼식이 꿈', '완벽주의자'],
    strengths: ['디테일 하나하나 신경 씀', '비주얼 감각 탁월'],
    weaknesses: ['예산 초과 위험 ⚠️'],
    quote: '내 결혼식은 영화 속 한 장면처럼!',
    recommendedPackage: {
      emoji: '💎',
      name: '프리미엄 패키지',
      description: '최상의 퀄리티로 완벽한 결혼식을'
    },
    coupon: {
      title: '유니콘 특별 쿠폰',
      discount: '30%',
      description: '부케 업그레이드 30% 할인',
      validDays: 7
    },
    color: {
      primary: '#E879F9',
      secondary: '#F5D0FE',
      gradient: 'linear-gradient(135deg, #E879F9 0%, #F5D0FE 50%, #A78BFA 100%)'
    },
    rarity: 8
  },
  {
    id: 'fox',
    emoji: '🦊',
    name: 'Fox',
    koreanName: '여우',
    title: '전략가형',
    traits: ['꼼꼼하게 비교 분석', '리뷰 정독파'],
    strengths: ['가성비 최고 선택', '후회 없음'],
    weaknesses: ['결정까지 시간 오래 걸림'],
    quote: '이 가격에 이 퀄리티면 대박이지!',
    recommendedPackage: {
      emoji: '💰',
      name: '알뜰 패키지',
      description: '최다 할인, 가성비 끝판왕'
    },
    coupon: {
      title: '여우 특별 쿠폰',
      discount: '10%',
      description: '3개 항목 이상 묶음 시 추가 10% 할인',
      validDays: 7
    },
    color: {
      primary: '#F97316',
      secondary: '#FED7AA',
      gradient: 'linear-gradient(135deg, #F97316 0%, #FDBA74 50%, #FED7AA 100%)'
    },
    rarity: 18
  },
  {
    id: 'bear',
    emoji: '🐻',
    name: 'Bear',
    koreanName: '곰',
    title: '든든함 추구형',
    traits: ['하객 배 부르게', '푸짐함이 최고'],
    strengths: ['인심 후한 결혼식', '하객 만족도 UP'],
    weaknesses: ['식대에 예산 몰빵'],
    quote: '오신 분들 맛있게 드시는 게 최고지!',
    recommendedPackage: {
      emoji: '🍽️',
      name: '식사 중심 패키지',
      description: '프리미엄 식사로 하객 감동'
    },
    coupon: {
      title: '곰 특별 쿠폰',
      discount: '50%',
      description: '간식 뷔페 50% 할인',
      validDays: 7
    },
    color: {
      primary: '#78350F',
      secondary: '#D6C4A8',
      gradient: 'linear-gradient(135deg, #78350F 0%, #A16207 50%, #D6C4A8 100%)'
    },
    rarity: 12
  },
  {
    id: 'swan',
    emoji: '🦢',
    name: 'Swan',
    koreanName: '백조',
    title: '우아함 집착형',
    traits: ['드레스/턱시도가 제일 중요'],
    strengths: ['포토 존 인생샷 보장'],
    weaknesses: ['착용감보다 비주얼 우선'],
    quote: '오늘 하루는 제일 예뻐야 해!',
    recommendedPackage: {
      emoji: '👗',
      name: '비주얼 패키지',
      description: '드레스, 소품 중심 구성'
    },
    coupon: {
      title: '백조 특별 쿠폰',
      discount: '무료',
      description: '웨딩슈즈 + 액세서리 무료',
      validDays: 7
    },
    color: {
      primary: '#F8FAFC',
      secondary: '#E2E8F0',
      gradient: 'linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 50%, #CBD5E1 100%)'
    },
    rarity: 10
  },
  {
    id: 'rabbit',
    emoji: '🐰',
    name: 'Rabbit',
    koreanName: '토끼',
    title: '귀요미형',
    traits: ['아기자기한 소품 러버', '핑크빛 로맨스'],
    strengths: ['감성 넘치는 디테일'],
    weaknesses: ['소품에 돈 다 씀'],
    quote: '화동 아이템이랑 부케 너무 귀여워!',
    recommendedPackage: {
      emoji: '🎀',
      name: '러블리 패키지',
      description: '귀여운 소품 총집합'
    },
    coupon: {
      title: '토끼 특별 쿠폰',
      discount: '40%',
      description: '화동 아이템 + 청첩장 세트 40% 할인',
      validDays: 7
    },
    color: {
      primary: '#F472B6',
      secondary: '#FBCFE8',
      gradient: 'linear-gradient(135deg, #F472B6 0%, #F9A8D4 50%, #FBCFE8 100%)'
    },
    rarity: 9
  },
  {
    id: 'lion',
    emoji: '🦁',
    name: 'Lion',
    koreanName: '사자',
    title: '주목받고 싶은형',
    traits: ['화려한 이벤트', '깜짝 퍼포먼스'],
    strengths: ['손님들이 기억하는 결혼식'],
    weaknesses: ['연출에 과몰입'],
    quote: '오늘의 주인공은 바로 나!',
    recommendedPackage: {
      emoji: '🎪',
      name: '이벤트 패키지',
      description: '축가+사회자+특수연출 포함'
    },
    coupon: {
      title: '사자 특별 쿠폰',
      discount: '무료',
      description: '축가 듀엣곡 무료 추가',
      validDays: 7
    },
    color: {
      primary: '#EAB308',
      secondary: '#FEF08A',
      gradient: 'linear-gradient(135deg, #EAB308 0%, #FACC15 50%, #FEF08A 100%)'
    },
    rarity: 7
  },
  {
    id: 'penguin',
    emoji: '🐧',
    name: 'Penguin',
    koreanName: '펭귄',
    title: '미니멀리스트형',
    traits: ['간소하게', '필수만', '의미 중심'],
    strengths: ['예산 절약 챔피언'],
    weaknesses: ['너무 심플해서 밋밋할 수도'],
    quote: '복잡한 거 싫어, 우리만의 스타일로',
    recommendedPackage: {
      emoji: '⚪',
      name: '베이직 패키지',
      description: '필수 항목만 담은 알찬 구성'
    },
    coupon: {
      title: '펭귄 특별 쿠폰',
      discount: '15%',
      description: '전체 패키지 15% 할인',
      validDays: 7
    },
    color: {
      primary: '#1E293B',
      secondary: '#CBD5E1',
      gradient: 'linear-gradient(135deg, #1E293B 0%, #475569 50%, #94A3B8 100%)'
    },
    rarity: 11
  },
  {
    id: 'butterfly',
    emoji: '🦋',
    name: 'Butterfly',
    koreanName: '나비',
    title: '자유로운 영혼형',
    traits: ['트렌디하게', '남들 안 하는 걸로'],
    strengths: ['개성 넘치는 결혼식'],
    weaknesses: ['부모님과 의견 충돌 가능'],
    quote: '우리만의 색깔이 있어야지!',
    recommendedPackage: {
      emoji: '🎨',
      name: '유니크 패키지',
      description: '야외/독특한 컨셉 특화'
    },
    coupon: {
      title: '나비 특별 쿠폰',
      discount: '무료',
      description: '커스텀 디자인 청첩장 무료',
      validDays: 7
    },
    color: {
      primary: '#8B5CF6',
      secondary: '#DDD6FE',
      gradient: 'linear-gradient(135deg, #8B5CF6 0%, #A78BFA 50%, #DDD6FE 100%)'
    },
    rarity: 6
  },
  {
    id: 'elephant',
    emoji: '🐘',
    name: 'Elephant',
    koreanName: '코끼리',
    title: '신중파형',
    traits: ['계획적', '체크리스트 필수'],
    strengths: ['하나도 안 빠트림', '준비 완벽'],
    weaknesses: ['융통성 부족'],
    quote: '리스트 체크 안 하면 불안해',
    recommendedPackage: {
      emoji: '📋',
      name: '올인원 패키지',
      description: '모든 항목 포함, 걱정 없이'
    },
    coupon: {
      title: '코끼리 특별 쿠폰',
      discount: '무료',
      description: '로드맵 프리미엄 기능 무료 (3개월)',
      validDays: 7
    },
    color: {
      primary: '#6B7280',
      secondary: '#E5E7EB',
      gradient: 'linear-gradient(135deg, #6B7280 0%, #9CA3AF 50%, #E5E7EB 100%)'
    },
    rarity: 14
  },
  {
    id: 'cat',
    emoji: '🐱',
    name: 'Cat',
    koreanName: '고양이',
    title: '마이웨이형',
    traits: ['내 마음이 중요', '트렌드 무시'],
    strengths: ['후회 없는 선택'],
    weaknesses: ['주변 의견 안 들음'],
    quote: '내가 좋으면 됐지 뭐',
    recommendedPackage: {
      emoji: '🎯',
      name: '셀프 커스텀',
      description: '원하는 것만 골라 담기'
    },
    coupon: {
      title: '고양이 특별 쿠폰',
      discount: '무료',
      description: '원하는 항목 1개 무료 추가',
      validDays: 7
    },
    color: {
      primary: '#A855F7',
      secondary: '#E9D5FF',
      gradient: 'linear-gradient(135deg, #A855F7 0%, #C084FC 50%, #E9D5FF 100%)'
    },
    rarity: 8
  },
  {
    id: 'dog',
    emoji: '🐶',
    name: 'Dog',
    koreanName: '강아지',
    title: '다정다감형',
    traits: ['감동 스토리텔링', '눈물 폭탄'],
    strengths: ['따뜻한 분위기'],
    weaknesses: ['감정 과다 투입'],
    quote: '부모님께 감사 영상 꼭 틀어야 해',
    recommendedPackage: {
      emoji: '💕',
      name: '감성 패키지',
      description: '영상+음악+편지 감동 풀코스'
    },
    coupon: {
      title: '강아지 특별 쿠폰',
      discount: '30%',
      description: '부모님 한복 30% 할인',
      validDays: 7
    },
    color: {
      primary: '#F59E0B',
      secondary: '#FDE68A',
      gradient: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 50%, #FDE68A 100%)'
    },
    rarity: 10
  },
  {
    id: 'squirrel',
    emoji: '🐿️',
    name: 'Squirrel',
    koreanName: '다람쥐',
    title: '부지런형',
    traits: ['1년 전부터 준비', '할인 정보 수집가'],
    strengths: ['얼리버드 할인 다 먹음'],
    weaknesses: ['과도한 정보에 피로감'],
    quote: '미리미리 준비하면 돈 아끼지!',
    recommendedPackage: {
      emoji: '⏰',
      name: '얼리버드 패키지',
      description: '미리 예약하고 최대 할인'
    },
    coupon: {
      title: '다람쥐 특별 쿠폰',
      discount: '20%',
      description: '6개월 전 예약 시 20% 할인',
      validDays: 7
    },
    color: {
      primary: '#92400E',
      secondary: '#FDE68A',
      gradient: 'linear-gradient(135deg, #92400E 0%, #B45309 50%, #FDE68A 100%)'
    },
    rarity: 7
  }
];

export const getAnimalById = (id: string): AnimalCharacter | undefined => {
  return animals.find(animal => animal.id === id);
};
