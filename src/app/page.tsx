'use client';

import React, { useEffect, useRef } from 'react';
import { usePipelineStore } from '@/store/usePipelineStore';
import { organizeSource } from '@/pipeline/sourceOrganizer';
import { planContent } from '@/pipeline/contentPlanner';
import { reviewLLMQA } from '@/pipeline/qaReviewer';
import { runCodeQA } from '@/pipeline/codeQA';
import { SlideRenderer } from '@/components/slides/SlideRenderer';
import { AlertCircle, CheckCircle2, Download, RefreshCw, Send } from 'lucide-react';
import { toPng } from 'html-to-image';

export default function CarouselMVP() {
  const { 
    stage, setStage, 
    sourceInput, setSourceInput,
    organizedPoints, setOrganizedPoints,
    carouselData, setCarouselData,
    llmQAResult, setLLMQAResult,
    codeQAResult, setCodeQAResult,
    isApproved, setApproved,
    reset
  } = usePipelineStore();

  const previewRef = useRef<HTMLDivElement>(null);

  // --- Actions ---

  const handleStart = () => {
    if (!sourceInput.trim()) return;
    
    // 1. Source Organizer
    const points = organizeSource(sourceInput);
    setOrganizedPoints(points);
    setStage('ORGANIZING');
    
    // Auto-advance to Planning for Demo
    setTimeout(() => {
      const plan = planContent(points);
      setCarouselData(plan);
      setStage('PLANNING');
    }, 1000);
  };

  const handlePlanConfirm = () => {
    if (!carouselData) return;
    
    // 2. LLM QA Reviewer
    const qa = reviewLLMQA(carouselData);
    setLLMQAResult(qa);
    setStage('LLM_QA');
  };

  const handleApprove = () => {
    setApproved(true);
    setStage('MAKING');
    
    // Auto-advance to Code QA
    setTimeout(() => {
      setStage('CODE_QA');
    }, 1000);
  };

  useEffect(() => {
    if (stage === 'CODE_QA' && previewRef.current && carouselData) {
      const codeQA = runCodeQA(previewRef.current, carouselData);
      setCodeQAResult(codeQA);
      setStage('PREVIEW');
    }
  }, [stage, carouselData]);

  const downloadImages = async () => {
    if (!previewRef.current) return;
    
    const slides = previewRef.current.querySelectorAll('.carousel-slide');
    for (let i = 0; i < slides.length; i++) {
      const dataUrl = await toPng(slides[i] as HTMLElement, { quality: 0.95 });
      const link = document.createElement('a');
      link.download = `slide-${i + 1}.png`;
      link.href = dataUrl;
      link.click();
    }
  };

  // --- Renderers ---

  return (
    <main className="min-h-screen bg-brand-bg text-brand-text p-8 font-pretendard">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-black tracking-tighter">CAROUSEL AI <span className="text-brand-accent">MVP</span></h1>
            <p className="text-brand-subtext font-medium">역할 분리 기반 자동화 파이프라인</p>
          </div>
          <button 
            onClick={reset}
            className="p-2 rounded-full hover:bg-black/5 transition-colors"
          >
            <RefreshCw size={20} />
          </button>
        </header>

        {/* Step Indicator */}
        <div className="flex items-center space-x-4 mb-12 overflow-x-auto pb-4 no-scrollbar">
          {['INPUT', 'PLAN', 'QA', 'APPROVAL', 'RESULT'].map((s, i) => (
            <React.Fragment key={s}>
              <div className={`flex items-center space-x-2 shrink-0 ${
                (i === 0 && stage === 'SOURCE_INPUT') ||
                (i === 1 && (stage === 'ORGANIZING' || stage === 'PLANNING')) ||
                (i === 2 && stage === 'LLM_QA') ||
                (i === 3 && stage === 'USER_APPROVAL') ||
                (i === 4 && (stage === 'MAKING' || stage === 'CODE_QA' || stage === 'PREVIEW'))
                ? 'text-brand-accent' : 'text-brand-subtext opacity-40'
              }`}>
                <span className="text-xs font-bold w-5 h-5 rounded-full border border-current flex items-center justify-center">{i + 1}</span>
                <span className="text-sm font-bold tracking-tight">{s}</span>
              </div>
              {i < 4 && <div className="w-4 h-[1px] bg-black/10 shrink-0" />}
            </React.Fragment>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Side: Controls/Status */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Stage: Source Input */}
            {stage === 'SOURCE_INPUT' && (
              <div className="space-y-4">
                <div className="p-6 bg-white rounded-3xl shadow-sm border border-black/5">
                  <label className="block text-sm font-bold text-brand-subtext mb-3 uppercase tracking-wider">Source Content</label>
                  <textarea 
                    value={sourceInput}
                    onChange={(e) => setSourceInput(e.target.value)}
                    placeholder="여기에 캐러셀로 만들 내용을 입력하세요..."
                    className="w-full h-64 bg-transparent outline-none resize-none text-lg leading-relaxed placeholder:text-black/10"
                  />
                </div>
                <button 
                  onClick={handleStart}
                  disabled={!sourceInput.trim()}
                  className="w-full bg-brand-accent text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center space-x-2 hover:opacity-90 disabled:opacity-30 transition-all shadow-lg shadow-brand-accent/20"
                >
                  <Send size={20} />
                  <span>분석 및 기획 시작</span>
                </button>
              </div>
            )}

            {/* Stage: Organizing / Planning */}
            {(stage === 'ORGANIZING' || stage === 'PLANNING') && (
              <div className="space-y-6">
                <div className="p-6 bg-white rounded-3xl shadow-sm border border-black/5 animate-pulse">
                  <h3 className="text-lg font-bold mb-4">Source Organizing...</h3>
                  <div className="space-y-2">
                    <div className="h-4 bg-brand-bg rounded w-3/4" />
                    <div className="h-4 bg-brand-bg rounded w-1/2" />
                  </div>
                </div>
                {carouselData && (
                  <div className="p-6 bg-white rounded-3xl shadow-sm border border-black/5">
                    <h3 className="text-lg font-bold mb-4">Content Plan Generated</h3>
                    <div className="bg-brand-bg p-4 rounded-xl font-mono text-xs overflow-x-auto max-h-64">
                      <pre>{JSON.stringify(carouselData, null, 2)}</pre>
                    </div>
                    <button 
                      onClick={handlePlanConfirm}
                      className="w-full mt-6 bg-brand-accent text-white py-4 rounded-xl font-bold hover:opacity-90 transition-all"
                    >
                      기획안 검수 요청
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Stage: LLM QA */}
            {stage === 'LLM_QA' && llmQAResult && (
              <div className="space-y-6">
                <div className={`p-6 rounded-3xl border shadow-sm ${llmQAResult.passed ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
                  <h3 className={`text-lg font-bold mb-4 flex items-center space-x-2 ${llmQAResult.passed ? 'text-green-700' : 'text-red-700'}`}>
                    {llmQAResult.passed ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
                    <span>QA Reviewer Result</span>
                  </h3>
                  <ul className="space-y-3">
                    {llmQAResult.issues.map((issue, i) => (
                      <li key={i} className="flex items-start space-x-3 text-sm">
                        <span className={`mt-1 w-1.5 h-1.5 rounded-full shrink-0 ${issue.severity === 'error' ? 'bg-red-500' : 'bg-orange-500'}`} />
                        <span className={issue.severity === 'error' ? 'text-red-900 font-medium' : 'text-orange-900'}>
                          {issue.message}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button 
                  onClick={() => setStage('USER_APPROVAL')}
                  className="w-full bg-brand-text text-white py-4 rounded-xl font-bold hover:opacity-90 transition-all"
                >
                  기획안 확인 및 승인
                </button>
              </div>
            )}

            {/* Stage: User Approval */}
            {stage === 'USER_APPROVAL' && (
              <div className="p-8 bg-white rounded-3xl shadow-sm border border-black/5 text-center space-y-6">
                <h3 className="text-2xl font-bold">최종 승인 게이트</h3>
                <p className="text-brand-subtext">기획안이 확정되었습니다. 이제 렌더링 파이프라인을 실행하시겠습니까?</p>
                <div className="flex space-x-4">
                  <button onClick={() => setStage('SOURCE_INPUT')} className="flex-1 py-4 rounded-xl border border-black/10 font-bold hover:bg-black/5">수정하기</button>
                  <button onClick={handleApprove} className="flex-1 py-4 rounded-xl bg-brand-accent text-white font-bold hover:opacity-90">렌더링 시작</button>
                </div>
              </div>
            )}

            {/* Stage: Preview & Code QA */}
            {stage === 'PREVIEW' && codeQAResult && (
              <div className="space-y-6">
                <div className={`p-6 rounded-3xl border shadow-sm ${codeQAResult.passed ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
                  <h3 className={`text-lg font-bold mb-4 flex items-center space-x-2 ${codeQAResult.passed ? 'text-green-700' : 'text-red-700'}`}>
                    {codeQAResult.passed ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
                    <span>Code QA (Auto) Result</span>
                  </h3>
                  <div className="space-y-4">
                    {codeQAResult.issues.length > 0 ? (
                       <ul className="space-y-2">
                        {codeQAResult.issues.map((issue, i) => (
                          <li key={i} className="text-sm flex items-center space-x-2">
                            <span className="w-1 h-1 bg-current rounded-full" />
                            <span>{issue.message}</span>
                          </li>
                        ))}
                       </ul>
                    ) : (
                      <p className="text-sm text-green-700">모든 기술 검사를 통과했습니다.</p>
                    )}
                  </div>
                </div>
                
                <button 
                  onClick={downloadImages}
                  disabled={!codeQAResult.passed}
                  className="w-full bg-brand-accent text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center space-x-2 hover:opacity-90 disabled:opacity-30 disabled:grayscale transition-all shadow-lg"
                >
                  <Download size={20} />
                  <span>PNG 다운로드</span>
                </button>
                {!codeQAResult.passed && (
                  <p className="text-center text-xs text-red-500 font-medium italic">기술적 오류가 해결되어야 다운로드 가능합니다.</p>
                )}
              </div>
            )}
          </div>

          {/* Right Side: Preview Rendering */}
          <div className="lg:col-span-7 flex flex-col items-center">
            {carouselData ? (
              <div 
                ref={previewRef}
                className="w-full flex flex-col items-center space-y-12"
              >
                {carouselData.slides.map((slide, i) => (
                  <div key={slide.id} className="carousel-slide shadow-2xl rounded-xl overflow-hidden scale-90 lg:scale-100 transition-transform hover:scale-[1.02]">
                    <SlideRenderer 
                      slide={slide} 
                      index={i} 
                      total={carouselData.slides.length} 
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="w-full aspect-[4/5] bg-black/5 rounded-3xl border-2 border-dashed border-black/10 flex flex-col items-center justify-center text-black/20 italic">
                <div className="mb-4 bg-black/5 p-8 rounded-full">
                  <RefreshCw size={48} className="animate-spin-slow" />
                </div>
                <p className="font-bold">입력을 기다리는 중...</p>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <footer className="mt-20 border-t border-black/5 pt-8 text-center text-xs text-brand-subtext font-medium pb-12">
        &copy; 2026 Carousel AI - Pipeline-driven Automation System
      </footer>
    </main>
  );
}
