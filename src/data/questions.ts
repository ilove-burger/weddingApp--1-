export interface Answer {
  text: string;
  animalId: string;
}

export interface Question {
  id: number;
  question: string;
  answers: Answer[];
}

export const questions: Question[] = [
  {
    id: 1,
    question: '웨딩홀 고를 때 첫 번째 기준은?',
    answers: [
      { text: '예쁜 통창이랑 조명 ✨', animalId: 'swan' },
      { text: '주차 편한 곳 🚗', animalId: 'elephant' },
      { text: '식사가 맛있는 곳 🍽️', animalId: 'bear' },
      { text: '가성비 좋은 곳 💰', animalId: 'fox' }
    ]
  },
  {
    id: 2,
    question: '드레스/턱시도 피팅 횟수는?',
    answers: [
      { text: '10번은 해야 마음이 놓여 👗', animalId: 'swan' },
      { text: '2-3번이면 충분해 ✌️', animalId: 'penguin' },
      { text: '내가 예쁘면/멋있으면 됨 😎', animalId: 'cat' },
      { text: '한 번에 결정! 💨', animalId: 'squirrel' }
    ]
  },
  {
    id: 3,
    question: '결혼 준비 중 가장 설레는 순간은?',
    answers: [
      { text: '청첩장 디자인 고를 때 🎨', animalId: 'butterfly' },
      { text: '패키지 할인받을 때 🏷️', animalId: 'fox' },
      { text: '파트너랑 같이 고를 때 💑', animalId: 'dog' },
      { text: '체크리스트 완료할 때 ✅', animalId: 'elephant' }
    ]
  },
  {
    id: 4,
    question: '갑자기 예산 10% 늘어났다면?',
    answers: [
      { text: '드레스 업그레이드! 👰', animalId: 'swan' },
      { text: '하객 식사 업그레이드 🥩', animalId: 'bear' },
      { text: '이벤트 추가! 🎉', animalId: 'lion' },
      { text: '일단 저축 📦', animalId: 'penguin' }
    ]
  },
  {
    id: 5,
    question: '웨딩 인스타 게시물 빈도는?',
    answers: [
      { text: '매일! 준비 과정 다 올림 📸', animalId: 'rabbit' },
      { text: '주요 순간만 🌟', animalId: 'cat' },
      { text: '결혼식 당일에만 💒', animalId: 'penguin' },
      { text: '친구들 반응 좋을 때만 👍', animalId: 'lion' }
    ]
  },
  {
    id: 6,
    question: '하객들에게 가장 보여주고 싶은 건?',
    answers: [
      { text: '우리 둘의 사랑 스토리 💕', animalId: 'dog' },
      { text: '완벽한 비주얼 ✨', animalId: 'unicorn' },
      { text: '즐거운 시간 🎊', animalId: 'lion' },
      { text: '알뜰하게 준비한 모습 🏆', animalId: 'fox' }
    ]
  },
  {
    id: 7,
    question: '결혼 준비 중 스트레스 받을 때?',
    answers: [
      { text: '달달한 거 먹음 🍰', animalId: 'rabbit' },
      { text: '체크리스트 정리 📝', animalId: 'elephant' },
      { text: '파트너랑 대화 💬', animalId: 'dog' },
      { text: '그냥 잠 😴', animalId: 'penguin' }
    ]
  },
  {
    id: 8,
    question: '청첩장 스타일은?',
    answers: [
      { text: '트렌디한 디자인 🔥', animalId: 'butterfly' },
      { text: '클래식한 정통 📜', animalId: 'swan' },
      { text: '재미있는 웹 청첩장 📱', animalId: 'lion' },
      { text: '심플한 미니멀 ⬜', animalId: 'penguin' }
    ]
  },
  {
    id: 9,
    question: '웨딩카 선택 기준은?',
    answers: [
      { text: '사진 찍을 때 예쁜 차 🚘', animalId: 'swan' },
      { text: '안전하고 편한 차 🛡️', animalId: 'elephant' },
      { text: '있어도 되고 없어도 됨 🤷', animalId: 'penguin' },
      { text: '친구 차 빌리기 🚗', animalId: 'fox' }
    ]
  },
  {
    id: 10,
    question: '결혼식 끝나고 제일 기대되는 건?',
    answers: [
      { text: '신혼여행! ✈️', animalId: 'butterfly' },
      { text: '하객들 반응 보기 👀', animalId: 'lion' },
      { text: '사진 받아보기 📷', animalId: 'swan' },
      { text: '드디어 쉰다! 😮‍💨', animalId: 'elephant' }
    ]
  }
];

export const calculateResult = (answers: string[]): string => {
  const scores: Record<string, number> = {};
  
  answers.forEach(animalId => {
    scores[animalId] = (scores[animalId] || 0) + 1;
  });
  
  // Find the animal with the highest score
  let maxScore = 0;
  let resultAnimal = 'fox'; // default
  
  Object.entries(scores).forEach(([animalId, score]) => {
    if (score > maxScore) {
      maxScore = score;
      resultAnimal = animalId;
    }
  });
  
  return resultAnimal;
};
