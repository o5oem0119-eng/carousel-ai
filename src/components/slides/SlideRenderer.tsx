import React from 'react';
import { CarouselSlide } from '@/types/carousel';
import { SlideContainer } from './SlideContainer';

interface SlideRendererProps {
  slide: CarouselSlide;
  index: number;
  total: number;
}

export const SlideRenderer: React.FC<SlideRendererProps> = ({ slide, index, total }) => {
  const { layout, title, body, items, data, quote } = slide;

  const renderContent = () => {
    switch (layout) {
      case 'headline':
        return (
          <div className="space-y-4">
            <h1 className="text-4xl font-bold leading-tight qa-text-check">{title}</h1>
            {body && <p className="text-xl text-brand-subtext qa-text-check">{body}</p>}
          </div>
        );

      case 'text_block':
        return (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold qa-text-check">{title}</h2>
            {body && <p className="text-lg leading-relaxed qa-text-check">{body}</p>}
          </div>
        );

      case 'list':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold qa-text-check">{title}</h2>
            <ul className="space-y-3">
              {items?.map((item, i) => (
                <li key={i} className="flex items-start space-x-3">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-brand-accent shrink-0" />
                  <span className="text-lg qa-text-check">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        );

      case 'data_metric':
        return (
          <div className="text-center space-y-4">
            <h2 className="text-xl font-bold text-brand-subtext uppercase tracking-wide qa-text-check">{title}</h2>
            <div className="text-7xl font-black text-brand-accent qa-text-check">
              {data?.value}
            </div>
            <div className="text-xl font-medium qa-text-check">{data?.label}</div>
          </div>
        );

      case 'highlight_box':
        return (
          <div className="bg-brand-accent p-8 rounded-2xl text-white space-y-4">
            <h2 className="text-2xl font-bold qa-text-check">{title}</h2>
            {body && <p className="text-lg opacity-90 qa-text-check">{body}</p>}
          </div>
        );

      case 'step_flow':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold qa-text-check">{title}</h2>
            <div className="space-y-4">
              {items?.map((item, i) => (
                <div key={i} className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-brand-accent text-white flex items-center justify-center font-bold text-lg shrink-0">
                    {i + 1}
                  </div>
                  <div className="text-lg font-medium qa-text-check">{item}</div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'quote':
        return (
          <div className="text-center space-y-6 italic">
             <div className="text-5xl text-brand-accent opacity-30 font-serif">"</div>
             <p className="text-2xl font-medium leading-relaxed qa-text-check">{quote?.text || title}</p>
             <div className="text-lg font-bold text-brand-subtext not-italic qa-text-check">
               - {quote?.author || 'Insight'}
             </div>
          </div>
        );

      case 'compare':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center qa-text-check">{title}</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/50 p-4 rounded-xl border border-black/5 space-y-2">
                <h3 className="font-bold text-brand-accent qa-text-check">{slide.compare?.left.title || 'A'}</h3>
                <p className="text-sm text-brand-subtext qa-text-check">{slide.compare?.left.desc || '설명'}</p>
              </div>
              <div className="bg-brand-accent/10 p-4 rounded-xl border border-brand-accent/20 space-y-2">
                <h3 className="font-bold text-brand-accent qa-text-check">{slide.compare?.right.title || 'B'}</h3>
                <p className="text-sm text-brand-subtext qa-text-check">{slide.compare?.right.desc || '설명'}</p>
              </div>
            </div>
          </div>
        );

      case 'card_group':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-bold qa-text-check">{title}</h2>
            <div className="grid grid-cols-1 gap-3">
              {items?.slice(0, 3).map((item, i) => (
                <div key={i} className="bg-white p-4 rounded-xl shadow-sm border border-black/5 flex items-center space-x-3">
                  <div className="w-2 h-2 rounded-full bg-brand-accent" />
                  <span className="text-sm font-medium qa-text-check">{item}</span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'media':
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold qa-text-check">{title}</h2>
            <div className="aspect-video bg-black/5 rounded-2xl flex items-center justify-center border-2 border-dashed border-black/10">
              <span className="text-black/20 font-bold uppercase tracking-widest">[ Media Placeholder ]</span>
            </div>
            {body && <p className="text-sm text-brand-subtext qa-text-check">{body}</p>}
          </div>
        );

      default:
        return (
          <div className="p-4 border-2 border-dashed border-brand-accent/30 rounded-xl">
            <p className="text-center text-brand-subtext">Layout [{layout}] Not Implemented in MVP</p>
            <h2 className="text-xl font-bold mt-2">{title}</h2>
          </div>
        );
    }
  };

  return (
    <SlideContainer slideNumber={index + 1} totalSlides={total}>
      {renderContent()}
    </SlideContainer>
  );
};
