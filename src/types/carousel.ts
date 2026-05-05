export type SlideRole = 'hook' | 'intro' | 'content' | 'insight' | 'cta';

export type CardLayout =
  | 'headline'
  | 'text_block'
  | 'list'
  | 'compare'
  | 'card_group'
  | 'step_flow'
  | 'highlight_box'
  | 'data_metric'
  | 'quote'
  | 'media';

export interface SlideMedia {
  type: 'none' | 'image' | 'gif';
  url?: string;
  style: 'none' | 'single' | 'collage' | 'full';
}

export interface CarouselSlide {
  id: string;
  role: SlideRole;
  layout: CardLayout;
  title: string;
  body?: string;
  items?: string[];
  compare?: {
    left: { title: string; desc: string };
    right: { title: string; desc: string };
  };
  media?: SlideMedia;
  data?: { value: string; label: string };
  quote?: { text: string; author: string };
}

export interface CarouselData {
  title: string;
  template: string;
  slides: CarouselSlide[];
}

export interface QAIssue {
  slideIndex?: number;
  type: 'hook' | 'flow' | 'message' | 'cta' | 'tone' | 'overflow' | 'layout' | 'media' | 'branding';
  severity: 'error' | 'warning';
  message: string;
}

export interface QAResult {
  passed: boolean;
  issues: QAIssue[];
}

export type PipelineStage =
  | 'SOURCE_INPUT'
  | 'ORGANIZING'
  | 'PLANNING'
  | 'LLM_QA'
  | 'USER_APPROVAL'
  | 'MAKING'
  | 'CODE_QA'
  | 'PREVIEW';
