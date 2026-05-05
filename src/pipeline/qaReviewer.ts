import { CarouselData, QAResult, QAIssue } from '@/types/carousel';

/**
 * [ROLE] QA Reviewer (LLM QA)
 * 역할: 기획안(카피/흐름/구조) 검수, 문제 리스트 반환
 * 금지: 직접 수정 금지, HTML 검수 금지, 디자인 수정 금지
 */
export const reviewLLMQA = (data: CarouselData): QAResult => {
  const issues: QAIssue[] = [];
  
  // 1. Hook 검수
  if (!data.slides.some(s => s.role === 'hook')) {
    issues.push({
      type: 'hook',
      severity: 'error',
      message: 'Hook 슬라이드가 누락되었습니다.'
    });
  }

  // 2. CTA 검수
  if (!data.slides.some(s => s.role === 'cta')) {
    issues.push({
      type: 'cta',
      severity: 'error',
      message: 'CTA 슬라이드가 누락되었습니다.'
    });
  }

  // 3. 한 슬라이드 = 한 메시지 (간접 체크: 제목/본문 길이)
  data.slides.forEach((slide, index) => {
    if (slide.title.length > 50) {
      issues.push({
        slideIndex: index,
        type: 'message',
        severity: 'warning',
        message: `슬라이드 ${index + 1}: 제목이 너무 깁니다. 핵심 메시지 하나에 집중하세요.`
      });
    }
  });

  return {
    passed: issues.filter(i => i.severity === 'error').length === 0,
    issues
  };
};
