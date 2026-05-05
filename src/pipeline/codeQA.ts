import { CarouselData, QAResult, QAIssue } from '@/types/carousel';

/**
 * [ROLE] Code QA (자동 검수)
 * 역할: 렌더링 결과 기술적 검수, 오류 리스트 반환
 * 금지: 콘텐츠 수정 금지, 구조 변경 금지, 카피 평가 금지
 */
export const runCodeQA = (container: HTMLElement | null, data: CarouselData): QAResult => {
  const issues: QAIssue[] = [];
  
  if (!container) return { passed: false, issues: [{ type: 'overflow', severity: 'error', message: '컨테이너를 찾을 수 없습니다.' }] };

  // 1. 텍스트 Overflow 체크 (DOM 기반)
  const textElements = container.querySelectorAll('.qa-text-check');
  textElements.forEach((el, idx) => {
    if (el.scrollHeight > el.clientHeight) {
      issues.push({
        type: 'overflow',
        severity: 'error',
        message: `텍스트 넘침이 감지되었습니다 (요소 #${idx + 1}).`
      });
    }
  });

  // 2. 제목/본문 길이 감지 (로직 기반)
  data.slides.forEach((slide, index) => {
    if (slide.title.length > 30) {
       issues.push({
        slideIndex: index,
        type: 'overflow',
        severity: 'warning',
        message: `슬라이드 ${index + 1}: 제목이 30자를 초과하여 레이아웃이 깨질 수 있습니다.`
      });
    }
  });

  // 3. 이미지/GIF 개수 체크
  const mediaSlides = data.slides.filter(s => s.layout === 'media');
  if (mediaSlides.length > data.slides.length * 0.3) {
    issues.push({
      type: 'media',
      severity: 'warning',
      message: '이미지 슬라이드 비율이 30%를 초과합니다.'
    });
  }

  return {
    passed: issues.filter(i => i.severity === 'error').length === 0,
    issues
  };
};
