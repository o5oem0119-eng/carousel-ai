/**
 * [ROLE] Source Organizer
 * 역할: 사용자 입력 정리, 핵심 메시지 추출, 핵심 포인트 분해
 * 금지: 슬라이드 구조 설계 금지, 카피 작성 금지, 디자인 판단 금지
 */
export const organizeSource = (input: string): string[] => {
  // 실제 LLM 연동 대신 로직 기반 분리 (MVP용 mock)
  if (!input) return [];
  
  // 문장 단위 분리 및 정제
  const points = input
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 10) // 너무 짧은 문장 제외
    .slice(0, 10); // 최대 10개 포인트 추출
    
  return points.length > 0 ? points : [input];
};
