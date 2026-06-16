export type SurveyStep = "intro" | "role" | "dept" | "survey" | "chat";

export interface SurveyAnswers {
  q1: string[]; // 담당 업무 (중복선택)
  q2: string;   // 반복 데이터 입력 빈도
  q3: string[]; // 주요 사용 행정시스템 (중복선택)
  q4: string;   // 가장 시간 걸리는 업무 단계
  q5: string;   // 인수인계/매뉴얼화 수준
  q6: string;   // AI 도입 우려 요소
  q7: string;   // 심층인터뷰 응할 의향
}

export interface ChatMessage {
  sender: "ai" | "user";
  text: string;
  time?: string;
}

export interface CandidateResult {
  title: string;
  illustrationPrompt: string;
  bottleneck: string;
  benefit: string;
  category: string;
}

export interface SurveyState {
  step: SurveyStep;
  role: string;
  domain: string;
  department: string;
  userName: string;
  surveyAnswers: SurveyAnswers;
  chatHistory: ChatMessage[];
  discoveredCandidate: CandidateResult | null;
}
