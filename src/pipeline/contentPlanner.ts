import { CarouselData, CarouselSlide, CardLayout, SlideRole } from '@/types/carousel';

/**
 * [ROLE] Content Planner
 * 역할: 콘텐츠 구조 템플릿 선택, 슬라이드 수 결정, 슬라이드 역할 정의, carousel JSON 생성
 * 금지: HTML 생성 금지, 디자인 시스템 결정 금지, 렌더링 금지
 */
export const planContent = (points: string[]): CarouselData => {
  const slides: CarouselSlide[] = [];
  
  // 1. Hook (Headline)
  slides.push({
    id: 'slide-1',
    role: 'hook',
    layout: 'headline',
    title: '새로운 통찰을 얻는 방법',
    body: '당신의 비즈니스를 바꾸는 5가지 핵심 전략'
  });

  // 2. Content (Step Flow - Mandatory inclusion from the group)
  slides.push({
    id: 'slide-2',
    role: 'content',
    layout: 'step_flow',
    title: '성장의 3단계 프로세스',
    items: ['기반 구축', '시장 검증', '스케일업']
  });

  // 3. Content (List)
  slides.push({
    id: 'slide-3',
    role: 'content',
    layout: 'list',
    title: '주요 핵심 포인트',
    items: points.slice(0, 3)
  });

  // 4. Content (Data Metric - Mandatory)
  slides.push({
    id: 'slide-4',
    role: 'content',
    layout: 'data_metric',
    title: '기대 효과',
    data: { value: '150%', label: '효율성 증대' }
  });

  // 5. Insight (Highlight Box)
  slides.push({
    id: 'slide-5',
    role: 'insight',
    layout: 'highlight_box',
    title: '가장 중요한 것은 실행입니다',
    body: '완벽한 계획보다 빠른 실행이 더 큰 가치를 만듭니다.'
  });

  // 6. CTA (Headline)
  slides.push({
    id: 'slide-6',
    role: 'cta',
    layout: 'headline',
    title: '지금 바로 시작하세요',
    body: '프로필 링크를 확인해주세요!'
  });

  return {
    title: 'MVP 캐러셀 기획안',
    template: 'EME',
    slides
  };
};
