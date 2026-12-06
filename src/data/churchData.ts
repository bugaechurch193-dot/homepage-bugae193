export type ServiceCategory = 'sunday' | 'weekday' | 'nextgen';

export interface WorshipService {
  id: string;
  name: string;
  day: string;
  time: string;
  place: string;
  category: ServiceCategory;
}

export interface ChurchNotice {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  body: string;
}

export interface ChurchConfig {
  churchName: string;
  denomination: string;
  motto: string;
  heroDescription: string;
  pastorName: string;
  pastorRole: string;
  pastorGreeting: string[];
  scriptureVerse: string;
  scriptureRef: string;
  addressRoad: string;
  addressJibun: string;
  phone: string;
  email: string;
  youtubeUrl: string;
  latestSermonTitle: string;
  latestSermonScripture: string;
  latestSermonDate: string;
  parkingInfo: string;
  transitSubway: string;
  transitBus: string;
  heroImageUrl: string;
  pastorImageUrl: string;
  sermonImageUrl: string;
  formUrl: string;
  formLabel: string;
  daumCafeUrl: string;
  services: WorshipService[];
  notices: ChurchNotice[];
}

export const DEFAULT_HERO_IMAGE = '/assets/aistudio/bugae_church_exterior_straight.jpg';
export const DEFAULT_LECTERN_IMAGE = '/assets/aistudio/2_90ed2bbf.jpg';
export const DEFAULT_SERMON_IMAGE = '/assets/aistudio/____81592d92.jpg';

export const DEFAULT_CHURCH_CONFIG: ChurchConfig = {
  churchName: '부개제일교회',
  denomination: '기독교대한성결교회',
  motto: '말씀 위에 서고,\n사랑으로 이웃을 섬기는 공동체',
  heroDescription:
    '인천 부평구 수변로 193에 자리한 부개제일교회는 예배의 감격과 다음 세대의 소망, 그리고 지역 사회를 향한 따뜻한 섬김을 이어갑니다.',
  pastorName: '박성일',
  pastorRole: '담임목사',
  pastorGreeting: [
    '부개제일교회 홈페이지를 찾아주신 모든 분들을 주님의 이름으로 환영하고 축복합니다. 교회는 건물이 아니라 하나님의 은혜를 사모하며 모인 사람들의 따뜻한 공동체입니다.',
    '우리 교회는 매주 선포되는 살아 있는 말씀 위에 굳게 서서, 다음 세대가 믿음의 뿌리를 내리고 이웃에게 그리스도의 평안을 전하는 건강한 교회를 지향합니다. 삶의 쉼과 소망이 필요할 때 언제든 편안한 마음으로 찾아오시기 바랍니다.',
  ],
  scriptureVerse: '여호와는 나의 목자시니 내게 부족함이 없으리로다',
  scriptureRef: '시편 23편 1절',
  addressRoad: '인천광역시 부평구 수변로 193',
  addressJibun: '인천광역시 부평구 부개3동 499-4',
  phone: '032-362-0884',
  email: 'bugaechurch193@gmail.com',
  youtubeUrl: 'https://www.youtube.com/results?search_query=%EB%B6%80%EA%B0%9C%EC%A0%9C%EC%9D%BC%EA%B5%90%ED%9A%8C',
  latestSermonTitle: '은혜의 자리에 머무는 성도의 복',
  latestSermonScripture: '시편 23:1-6',
  latestSermonDate: '주일 설교',
  parkingInfo: '교회 앞 주차 공간 및 인근 공영주차장 이용 가능 (주일 안내 위원 안내)',
  transitSubway: '지하철 1호선 부개역 2번 출구 / 7호선 굴포천역 인근',
  transitBus: '수변로 · 부개주공 방면 시내버스 하차 후 도보 이동',
  heroImageUrl: DEFAULT_HERO_IMAGE,
  pastorImageUrl: DEFAULT_LECTERN_IMAGE,
  sermonImageUrl: DEFAULT_SERMON_IMAGE,
  formUrl: 'https://forms.gle/TXrteJwh9dbbwABg6',
  formLabel: '신앙상담 신청',
  daumCafeUrl: 'https://cafe.daum.net/BugaeJeilChurch',
  services: [
    {
      id: 'sun-1',
      name: '주일 1부 예배',
      day: '주일',
      time: '09:30',
      place: '본당',
      category: 'sunday',
    },
    {
      id: 'sun-2',
      name: '주일 2부 예배',
      day: '주일',
      time: '11:00',
      place: '본당',
      category: 'sunday',
    },
    {
      id: 'sun-3',
      name: '주일 오후 찬양예배',
      day: '주일',
      time: '14:00',
      place: '본당',
      category: 'sunday',
    },
    {
      id: 'wed',
      name: '수요 말씀예배',
      day: '수요일',
      time: '19:30',
      place: '본당',
      category: 'weekday',
    },
    {
      id: 'fri',
      name: '금요 기도회',
      day: '금요일',
      time: '20:30',
      place: '본당',
      category: 'weekday',
    },
    {
      id: 'dawn',
      name: '새벽기도회',
      day: '월–토',
      time: '05:30',
      place: '예배실',
      category: 'weekday',
    },
    {
      id: 'kids',
      name: '유초등부 · 중고등부',
      day: '주일',
      time: '09:30',
      place: '교육관',
      category: 'nextgen',
    },
    {
      id: 'youth',
      name: '청년부 예배',
      day: '주일',
      time: '13:30',
      place: '교육관',
      category: 'nextgen',
    },
  ],
  notices: [
    {
      id: 'notice-1',
      title: '처음 오신 분들을 위한 새가족 안내',
      date: '상시 안내',
      category: '새가족',
      summary: '예배 후 안내석에서 교역자와 인사를 나누시고 교회 안내 자료를 받으실 수 있습니다.',
      body: '부개제일교회를 처음 방문해 주신 분들을 진심으로 환영합니다. 주일예배 15분 전 오시면 안내 위원이 좌석과 예배 순서를 친절히 안내해 드립니다. 예배 후 담임목사 및 새가족부와의 짧은 만남을 통해 교회에 편안히 정착하실 수 있도록 돕고 있습니다.',
    },
    {
      id: 'notice-2',
      title: '주일 설교 영상 및 온라인 예배 시청 안내',
      date: '매주 주일',
      category: '말씀영상',
      summary: '부득이하게 현장 예배 참석이 어려운 성도님을 위해 유튜브 채널로 예배 말씀을 나눕니다.',
      body: '질병, 출장, 거리상의 이유로 주일 현장 예배에 함께하지 못하시는 성도님들과 가족들을 위해 공식 유튜브 채널을 통해 주일 말씀 영상을 제공하고 있습니다. 홈페이지 상단 및 예배 안내 영역의 "유튜브 말씀 보기" 버튼을 통해 바로 이동하실 수 있습니다.',
    },
    {
      id: 'notice-3',
      title: '가정 심방 및 중보기도 신청 안내',
      date: '주중 상시',
      category: '기도나눔',
      summary: '가정과 일터의 기도 제목, 심방 요청을 전화 또는 온라인 문의로 남겨주시면 함께 기도합니다.',
      body: '개인이나 가정에 기도가 필요할 때, 혹은 교역자의 심방을 원하실 때 교회 사무실(032-362-0884)로 연락주시거나 하단의 방문·기도 신청을 이용해 주세요. 담임목사와 성도들이 한마음으로 중보하며 동행하겠습니다.',
    },
  ],
};

export interface BlueprintRecommendation {
  step: string;
  title: string;
  purpose: string;
  essentialItems: string;
}

export const CHURCH_BLUEPRINT_GUIDE: BlueprintRecommendation[] = [
  {
    step: '01',
    title: '첫 화면 핵심 요약 (Hero + 안내 리본)',
    purpose: '처음 방문한 이웃이 5초 안에 교회 이름, 위치, 주일 예배 시간을 파악하도록 돕습니다.',
    essentialItems: '교회 본당 또는 외관 사진, 교회 비전 한 줄, 주일 예배 시간, 담임목사, 주소·전화번호 요약띠',
  },
  {
    step: '02',
    title: '교회 소개 및 담임목사 인사',
    purpose: '교단의 신뢰감과 교회가 추구하는 신앙 방향을 과장 없이 따뜻하게 전달합니다.',
    essentialItems: '소속 교단(기독교대한성결교회), 담임목사 성함 및 인사말, 핵심 성경 말씀과 3대 사역 가치',
  },
  {
    step: '03',
    title: '예배 시간표 및 말씀 영상 연결',
    purpose: '방문 전 가장 많이 검색하는 예배 일정과 최근 설교 영상을 한눈에 제공합니다.',
    essentialItems: '주일·주중·다음세대 구분 탭, 정확한 시간과 장소 표, 유튜브 말씀 채널 바로가기, 간단한 공지 2~3건',
  },
  {
    step: '04',
    title: '오시는 길 및 새가족 방문 문의',
    purpose: '복잡한 회원가입 없이도 교회 위치를 찾고 방문이나 기도를 요청할 수 있게 합니다.',
    essentialItems: '도로명/지번 주소 복사, 네이버·카카오맵 연동, 지하철·버스·주차 안내, 초간편 방문/기도 신청 창',
  },
];
