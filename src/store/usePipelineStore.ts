import { create } from 'zustand';
import { 
  CarouselData, 
  PipelineStage, 
  QAResult, 
  QAIssue 
} from '@/types/carousel';

interface PipelineState {
  stage: PipelineStage;
  sourceInput: string;
  organizedPoints: string[];
  carouselData: CarouselData | null;
  llmQAResult: QAResult | null;
  codeQAResult: QAResult | null;
  isApproved: boolean;
  
  // Actions
  setStage: (stage: PipelineStage) => void;
  setSourceInput: (input: string) => void;
  setOrganizedPoints: (points: string[]) => void;
  setCarouselData: (data: CarouselData) => void;
  setLLMQAResult: (result: QAResult) => void;
  setCodeQAResult: (result: QAResult) => void;
  setApproved: (approved: boolean) => void;
  reset: () => void;
}

const initialData: CarouselData = {
  title: '',
  template: 'EME',
  slides: []
};

export const usePipelineStore = create<PipelineState>((set) => ({
  stage: 'SOURCE_INPUT',
  sourceInput: '',
  organizedPoints: [],
  carouselData: null,
  llmQAResult: null,
  codeQAResult: null,
  isApproved: false,

  setStage: (stage) => set({ stage }),
  setSourceInput: (sourceInput) => set({ sourceInput }),
  setOrganizedPoints: (organizedPoints) => set({ organizedPoints }),
  setCarouselData: (carouselData) => set({ carouselData }),
  setLLMQAResult: (llmQAResult) => set({ llmQAResult }),
  setCodeQAResult: (codeQAResult) => set({ codeQAResult }),
  setApproved: (isApproved) => set({ isApproved }),
  reset: () => set({
    stage: 'SOURCE_INPUT',
    sourceInput: '',
    organizedPoints: [],
    carouselData: null,
    llmQAResult: null,
    codeQAResult: null,
    isApproved: false
  })
}));
