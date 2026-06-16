export interface SurveyQuestion {
  id: string;
  question: string;
  type: "checkbox" | "radio";
  options: { label: string; value: string }[];
  description?: string;
}

export const deptData: Record<string, string[]> = {
  budget: ["기획예산실", "총무과", "재무과", "홍보소통과"],
  civil: ["민원과", "복지과", "가족행복과", "보건소"],
  agro: ["농업기술센터", "경제투자과", "관광문화과", "유통정책과"],
  safety: ["안전건설과", "환경과", "도시정비과", "상하수도사업소"]
};

export const domainLabels: Record<string, string> = {
  budget: "예산·행정지원",
  civil: "민원·복지",
  agro: "농업·경제·관광",
  safety: "안전·건설·환경"
};

export const exampleScenarios = [
  {
    icon: "description",
    title: "인수인계서 자동생성",
    desc: "기존 결재 문서와 수기 대장을 AI가 요약하여 후임자를 위한 상세 인수인계 가이드를 즉시 빌드해 줍니다."
  },
  {
    icon: "forum",
    title: "민원 자동응대 보조",
    desc: "반복적인 인허가 및 고지가 필요한 단순 지침 민원에 대해 기학습된 시 조례를 기반으로 최적의 답변안을 초안으로 제시합니다."
  },
  {
    icon: "fact_check",
    title: "중복수급 자동점검",
    desc: "서로 다른 지원 시스템 데이터를 실시간 전처리 및 매핑하여 보조금 및 혜택 중복 수급을 예방 탐지합니다."
  },
  {
    icon: "edit_note",
    title: "보고서 초안 자동작성",
    desc: "정량 통계 지표와 기초 자료를 기반으로 주간 업무보고 및 정기 지방 발굴 기획보고서 형식을 갖춘 마크업 문안을 생성합니다."
  }
];

export const surveyQuestions: SurveyQuestion[] = [
  {
    id: "q1",
    question: "Q1. 주로 어떤 성격의 업무를 담당하시나요? (중복 선택)",
    type: "checkbox",
    options: [
      { label: "일반 행정 지원", value: "admin" },
      { label: "민원 응대 및 처리", value: "civil" },
      { label: "기획 및 전략 수립", value: "plan" },
      { label: "현장 지도 및 단속", value: "field" }
    ]
  },
  {
    id: "q2",
    question: "Q2. 단순 반복적인 데이터 입력/정리 빈도는?",
    type: "radio",
    options: [
      { label: "매일 2시간 이상 발생함", value: "daily" },
      { label: "주 2~3회 정기적으로 발생함", value: "often" },
      { label: "거의 발생하지 않음", value: "rarely" }
    ]
  },
  {
    id: "q3",
    question: "Q3. 주로 사용하는 시스템은 무엇인가요? (중복 선택)",
    type: "checkbox",
    options: [
      { label: "온-나라 시스템", value: "onara" },
      { label: "새올 행정시스템", value: "saeol" },
      { label: "한글 및 엑셀", value: "excel" },
      { label: "기타 전용 시스템", value: "other" }
    ]
  },
  {
    id: "q4",
    question: "Q4. 업무 중 가장 많은 시간을 소요하는 단계는?",
    type: "radio",
    options: [
      { label: "자료 수집 및 법령 검색", value: "search" },
      { label: "보고서 및 공문 작성", value: "writing" },
      { label: "유관 기관 협의 및 회의", value: "coop" }
    ]
  },
  {
    id: "q5",
    question: "Q5. 본인의 업무가 매뉴얼화 되어 있나요?",
    type: "radio",
    options: [
      { label: "상세한 인수인계서가 있음", value: "perfect" },
      { label: "개략적인 업무 흐름만 있음", value: "normal" },
      { label: "거의 개별 노하우에 의존함", value: "none" }
    ]
  },
  {
    id: "q6",
    question: "Q6. AI 도입 시 가장 우려되는 점은 무엇인가요?",
    type: "radio",
    options: [
      { label: "보안 및 개인정보 유출", value: "security" },
      { label: "결과물의 정확성 및 신뢰도", value: "accuracy" },
      { label: "사용 방법의 어려움", value: "difficult" }
    ]
  },
  {
    id: "q7",
    question: "Q7. 심층 인터뷰(10분 내외)에 응하실 의향이 있나요?",
    type: "radio",
    options: [
      { label: "네, 기꺼이 참여하겠습니다.", value: "yes" },
      { label: "아니요, 지금은 어렵습니다.", value: "no" }
    ]
  }
];
