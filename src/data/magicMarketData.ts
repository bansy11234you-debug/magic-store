export interface MagicProduct {
  id: number;
  name: string;
  price: number;
  category: string;
  iconType: 'pen' | 'eraser' | 'necklace' | 'emoji';
  emoji?: string;
  imageSrc: string;
  summary: string;
  shortSummary: string;
  fullDesc: string;
  ingredients: string;
  sideEffect: string;
}

export interface AlchemyIngredient {
  emoji: string;
  name: string;
}

export interface AlchemyRecipe {
  title: string;
  icon: string;
  desc: string;
  side: string;
}

const BASE_URL =
  typeof import.meta.env !== 'undefined' && import.meta.env.BASE_URL
    ? import.meta.env.BASE_URL
    : '/';

export const withBaseUrl = (assetPath: string, baseUrl: string = BASE_URL): string => {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${normalizedBase}${assetPath.replace(/^\/+/, '')}`;
};

export const HEART_PEN_IMAGE = withBaseUrl('src/assets/images/real_heart_pen_1796048928784.jpg');
export const SHOOTING_STAR_ERASER_IMAGE = withBaseUrl('src/assets/images/real_star_eraser_1796048929585.jpg');
export const CLOUD_JELLY_IMAGE = withBaseUrl('src/assets/images/real_cloud_jelly_1796048930802.jpg');
export const ORGEL_NECKLACE_IMAGE = withBaseUrl('src/assets/images/real_orgel_necklace_1796048931872.jpg');
export const SUNLIGHT_MUG_IMAGE = withBaseUrl('src/assets/images/sunlight_mug_cup_1796048481321.jpg');
export const WHISPER_LETTER_IMAGE = withBaseUrl('src/assets/images/real_whisper_letter_1796048932817.jpg');
export const DAWN_MASK_IMAGE = withBaseUrl('src/assets/images/dawn_sleep_mask_1796048482374.jpg');
export const HOURGLASS_IMAGE = withBaseUrl('src/assets/images/real_time_hourglass_1796048932860.jpg');

export const INITIAL_USER_STARS = 100;

export const PRODUCTS: MagicProduct[] = [
  {
    id: 1,
    name: '운명의 하트 볼펜',
    price: 15,
    category: '인연 마법',
    iconType: 'pen',
    imageSrc: HEART_PEN_IMAGE,
    summary: '좋아하는 사람의 이름을 적으면 마법처럼 사랑이 이루어지는 핑크빛 볼펜',
    shortSummary: '이름을 적으면 사랑이 이루어지는 볼펜',
    fullDesc:
      '영롱한 핑크빛 펄이 반짝이는 신비한 볼펜입니다. 하트 캡을 열고 종이에 소중한 사람의 이름을 정성스럽게 적으면 은은한 인연의 붉은 실타래가 움직이기 시작합니다.',
    ingredients: '분홍 별가루 3g, 은하수 버들잎 즙, 설렘 추출물 2방울',
    sideEffect:
      '상대방이 밤잠을 설칠 수 있음 (생각이 너무 많이 나서 잠을 못 이룰 수 있으니 하루 1회 권장)',
  },
  {
    id: 2,
    name: '별똥별 지우개',
    price: 10,
    category: '기억 정화',
    iconType: 'eraser',
    imageSrc: SHOOTING_STAR_ERASER_IMAGE,
    summary: '오늘 하루의 속상한 걱정과 실수를 깔끔하게 지워주는 지우개',
    shortSummary: '오늘의 속상한 실수와 걱정을 지워주는 지우개',
    fullDesc:
      '밤하늘에서 떨어진 부드러운 별똥별 가루를 뭉쳐 만들었습니다. 일기장이나 노트에 적힌 오늘의 흑역사와 우울한 고민을 슥슥 문지르면 거짓말처럼 마음이 가벼워집니다.',
    ingredients: '압축된 별똥별 파편, 망각의 민트 잎, 폭신한 구름 솜',
    sideEffect:
      '저녁 메뉴 기억까지 함께 지워질 수 있음 (너무 세게 지우면 어제 뭘 먹었는지 까먹음)',
  },
  {
    id: 3,
    name: '구름 젤리',
    price: 8,
    category: '기분 전환',
    iconType: 'emoji',
    emoji: '☁️',
    imageSrc: CLOUD_JELLY_IMAGE,
    summary: '마음이 무거울 때 한 입 베어 물면 몽글몽글 기분이 말랑해지는 달콤한 젤리',
    shortSummary: '한 입 베어 물면 기분이 말랑해지는 구름 젤리',
    fullDesc:
      '하늘 가장 높은 곳에 떠 있는 솜사탕 구름의 중심부만 채취하여 굳힌 디저트 소품입니다. 입에 넣는 즉시 사르르 녹아내리며 가슴 속 묵직한 돌덩이를 깃털처럼 만듭니다.',
    ingredients: '초여름 뭉게구름 정수, 무지개 이슬 시럽, 행복한 한숨 한 스푼',
    sideEffect:
      '몸이 공중에 둥둥 뜰 수 있음 (기분이 너무 좋아져 바닥에서 3cm 정도 떠오를 수 있음)',
  },
  {
    id: 4,
    name: '비밀의 오르골 목걸이',
    price: 25,
    category: '기억 보관',
    iconType: 'necklace',
    imageSrc: ORGEL_NECKLACE_IMAGE,
    summary: '소중한 추억을 음악 소리와 함께 영원히 가두어두는 앤틱 골드 목걸이',
    shortSummary: '소중한 추억을 음악과 함께 간직하는 목걸이',
    fullDesc:
      '은은한 골드빛의 작은 하트 목걸이입니다. 간직하고 싶은 순간의 감정을 담아 닫아두면, 펜던트를 열 때마다 그 시절의 따스한 멜로디가 귓가에 울려 퍼집니다.',
    ingredients: '고대 태엽 장치, 세이렌의 자장가 악보, 앤틱 황동',
    sideEffect: '슬픈 기억 보관 시 눈물 방울이 목걸이 틈으로 똑똑 떨어짐',
  },
  {
    id: 5,
    name: '햇살 한 모금 머그컵',
    price: 18,
    category: '에너지 충전',
    iconType: 'emoji',
    emoji: '☕',
    imageSrc: SUNLIGHT_MUG_IMAGE,
    summary: '어떤 음료든 따뜻한 햇살 맛이 나게 해주는 마법 머그잔',
    shortSummary: '어떤 음료든 봄날 햇살 맛이 나는 마법 머그컵',
    fullDesc:
      '노란 햇살 조각을 구워 만든 머그잔입니다. 맹물이나 차가운 음료를 담아도 한 모금 마시면 마치 봄날 창가에서 쬐는 햇살처럼 온몸 구석구석 따스한 온기와 활력을 채워줍니다.',
    ingredients: '봄 햇살 농축액 100%, 해바라기 줄기 유약, 따스한 온기',
    sideEffect:
      '컵을 안 봐주면 물이 서운해서 순식간에 식어버림 (가끔 눈을 맞춰주어야 함)',
  },
  {
    id: 6,
    name: '비밀의 귓속말 편지지',
    price: 12,
    category: '바람 전달',
    iconType: 'emoji',
    emoji: '💌',
    imageSrc: WHISPER_LETTER_IMAGE,
    summary: '편지를 접어 날리면 바람을 타고 마음이 전해지는 신비로운 편지지',
    shortSummary: '바람을 타고 마음을 배달해주는 마법 편지지',
    fullDesc:
      '손을 대면 나비처럼 파닥거리는 가벼운 편지지입니다. 하고 싶은 말을 적어 창밖으로 날려 보내면, 바람 요정이 목적지인 상대방의 책상 위로 정확하게 안착시킵니다.',
    ingredients: '실피드의 깃털 가루, 장미꽃 수액 잉크 흡수지',
    sideEffect:
      '심술궂은 생각을 품고 적으면 비행기가 핑 돌아서 제자리(내 이마)로 콕 돌아옴',
  },
  {
    id: 7,
    name: '새벽빛 수면 안대',
    price: 14,
    category: '수면 힐링',
    iconType: 'emoji',
    emoji: '🌙',
    imageSrc: DAWN_MASK_IMAGE,
    summary: '착용하는 순간 꿈속에서 은하수 여행을 떠나게 해주는 안대',
    shortSummary: '꿈속에서 은하수 여행을 떠나게 해주는 안대',
    fullDesc:
      '칠흑 같은 어둠 대신 은은하고 몽환적인 밤하늘을 선물하는 마법 안대입니다. 뒤척이는 불면증의 밤, 이 안대를 쓰면 은하수를 헤엄치는 유영선에 탑승하게 됩니다.',
    ingredients: '달빛에 잣은 비단실, 라벤더 안개 가루, 샌드맨의 잠모래',
    sideEffect:
      '아침 알람소리를 별똥별 소리로 착각하여 극심한 늦잠을 잘 수 있음',
  },
  {
    id: 8,
    name: '시간 모래시계',
    price: 30,
    category: '시간 조율',
    iconType: 'emoji',
    emoji: '⏳',
    imageSrc: HOURGLASS_IMAGE,
    summary: '집중이 필요한 순간 5분 동안 주변 시간을 느리게 흐르게 함',
    shortSummary: '5분간 주변 세상을 느리게 멈추는 집중 모래시계',
    fullDesc:
      '황금빛 고운 모래가 천천히 낙하하는 유리 모래시계입니다. 모래시계를 뒤집으면 나 자신을 제외한 주변 세상의 시간 축이 5분간 천천히 흘러 깊은 몰입을 도와줍니다.',
    ingredients: '크로노스의 시계탑 모래, 정지된 순간의 바람 결정',
    sideEffect:
      '지나간 시간만큼 급격하게 배가 고파짐 (초콜릿이나 간식 필수 준비)',
  },
];

export const ALCHEMY_INGREDIENTS: AlchemyIngredient[] = [
  { emoji: '🐸', name: '개구리 발가락' },
  { emoji: '🪶', name: '달빛 깃털' },
  { emoji: '🍄', name: '은하수 버섯' },
  { emoji: '⭐', name: '분홍 별가루' },
];

export const ALCHEMY_RECIPES: Record<string, AlchemyRecipe> = {
  '🐸+⭐': {
    title: '짝사랑 시선 강탈 묘약 💖',
    icon: '💖🧪',
    desc: '마시는 순간 좋아하는 사람의 시선이 당신에게 5분간 고정됩니다.',
    side: "가끔 개구리처럼 볼이 뽈록해지며 '개굴' 소리가 남.",
  },
  '🪶+🍄': {
    title: '무중력 깃털 구름차 ☁️',
    icon: '🪶☕',
    desc: '온몸의 근심과 체중이 깃털처럼 가벼워져 둥실 떠오릅니다.',
    side: '30분 동안 발바닥이 바닥에 닿지 않아 벽을 짚고 다녀야 함.',
  },
  '🐸+🪶': {
    title: '높이뛰기 개구리 날개약 🐸',
    icon: '🐸🪽',
    desc: '제자리에서 3미터 이상 가볍게 도약할 수 있습니다.',
    side: '착지할 때마다 병아리 삐약 소리가 남.',
  },
  '⭐+🍄': {
    title: '은하수 꿈길 유영 시럽 🌌',
    icon: '🌌🍯',
    desc: '환상적인 오로라 빛 꿈을 꾸며 깊은 숙면에 빠져듭니다.',
    side: '자는 동안 이마에서 은은한 핑크빛 네온사인이 반짝임.',
  },
  '🐸+🍄': {
    title: '야식 먹어도 안 붓는 물약 🍵',
    icon: '🍵🐸',
    desc: '밤 12시에 라면 2봉지를 먹어도 아침에 턱선이 살아있습니다.',
    side: '대신 아침에 일어나서 파리를 보면 침이 꼴깍 넘어감.',
  },
  '🪶+⭐': {
    title: '바람 타고 날아가는 연애편지 묘약 💌',
    icon: '💌✨',
    desc: '짝사랑 상대에게 말하지 못한 진심을 바람으로 보냅니다.',
    side: '편지가 날아갈 때마다 요들송 멜로디가 울림.',
  },
  '🐸+🐸': {
    title: '끈적끈적 개구리 점액 젤리 🫧',
    icon: '🫧🐸',
    desc: '떨어뜨린 물건을 손대지 않고 척척 붙여서 집어옵니다.',
    side: '손을 씻어도 3시간 동안 온몸에서 딸기맛 개구리 냄새가 남.',
  },
  '🪶+🪶': {
    title: '천사의 날개깃 향수 🪽',
    icon: '🪽🌸',
    desc: '지나가는 곳마다 포근한 천사의 날개 향기가 흩날립니다.',
    side: '길고양이 5마리가 계속 뒤를 졸졸 따라다님.',
  },
  '🍄+🍄': {
    title: '무지개 버섯 웃음 가루 🍄',
    icon: '🍄🌈',
    desc: '지치고 우울할 때 10초 만에 까르르 웃음을 터뜨립니다.',
    side: '웃을 때마다 입에서 작은 무지개 방울이 퐁퐁 나옴.',
  },
  '⭐+⭐': {
    title: '별빛 농축 순수 골드 에센스 🌟',
    icon: '🌟✨',
    desc: '하루 종일 얼굴에서 눈이 부실 정도로 은은한 아우라가 감돕니다.',
    side: '어두운 방에 들어가면 인간 전등 취급을 받음.',
  },
};

export const DEFAULT_ALCHEMY_RECIPE: AlchemyRecipe = {
  title: '알 수 없는 오색 마법약 🧪',
  icon: '🧪✨',
  desc: '신비롭고 정체를 알 수 없는 마녀의 비밀 혼합 물약입니다.',
  side: '하루 종일 콧노래가 절로 흥얼거려짐.',
};

export const FORTUNES: string[] = [
  '오늘 좋아하는 사람에게 연락이 올지도 몰라요! 💖',
  '잊고 있던 달콤한 간식을 가방에서 발견할 운세! 🍬',
  '은하수가 당신의 밤잠을 포근하게 지켜줍니다. 🌙',
  '속상했던 걱정이 별똥별처럼 스르륵 사라집니다. 🌠',
  '따뜻한 차 한 잔이 마법 같은 용기를 줄 거예요! ☕',
];
