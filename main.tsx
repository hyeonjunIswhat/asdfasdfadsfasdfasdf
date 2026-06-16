import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ClipboardCheck, Sparkles, AlertCircle } from "lucide-react";
import { surveyQuestions, domainLabels } from "../data";
import { SurveyAnswers } from "../types";

interface SurveyScreenProps {
  answers: SurveyAnswers;
  onChangeAnswers: (answers: SurveyAnswers) => void;
  role: string;
  department: string;
  domain: string;
  onNext: () => void;
  onBack: () => void;
}

export default function SurveyScreen({
  answers,
  onChangeAnswers,
  role,
  department,
  domain,
  onNext,
  onBack,
}: SurveyScreenProps) {
  // Checkbox state toggler helper
  const handleCheckboxToggle = (qId: keyof SurveyAnswers, val: string) => {
    const currentList = (answers[qId] as string[]) || [];
    let updatedList: string[];
    if (currentList.includes(val)) {
      updatedList = currentList.filter((item) => item !== val);
    } else {
      updatedList = [...currentList, val];
    }
    onChangeAnswers({
      ...answers,
      [qId]: updatedList,
    });
  };

  // Radio state setter helper
  const handleRadioSelect = (qId: keyof SurveyAnswers, val: string) => {
    onChangeAnswers({
      ...answers,
      [qId]: val,
    });
  };

  // Form validity verify (Q1 ~ Q6 are strictly required, Q7 is also checked as mandatory input here for consistency)
  const isFormComplete =
    answers.q1 && answers.q1.length > 0 &&
    answers.q2 && answers.q2 !== "" &&
    answers.q3 && answers.q3.length > 0 &&
    answers.q4 && answers.q4 !== "" &&
    answers.q5 && answers.q5 !== "" &&
    answers.q6 && answers.q6 !== "" &&
    answers.q7 !== "";

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="w-full max-w-2xl mx-auto flex-1 flex flex-col py-2"
    >
      {/* Upper Status indicators & state badge */}
      <div className="flex justify-between items-end mb-6 gap-3">
        <div className="flex flex-col gap-2 flex-1">
          <div className="flex gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#00375e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#00375e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#00375e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#d6e4f0]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#d6e4f0]" />
          </div>
          <p className="text-[#00375e] text-[13px] font-semibold bg-[#d6e4f0]/20 px-3 py-1 rounded-full w-max">
            사전 검진 단계 (3 / 5)
          </p>
        </div>
        <div className="flex flex-col items-end shrink-0">
          <span className="text-[#00375e] font-bold text-[12px] bg-[#d6e4f0] px-3 py-1.5 rounded-lg border border-[#c2c7d0]/60 shadow-sm max-w-[200px] truncate">
            👤 {role} · {department || domainLabels[domain]}
          </span>
        </div>
      </div>

      <div className="mb-8">
        <div className="w-full h-1.5 bg-[#d6e4f0] rounded-full overflow-hidden">
          <div className="w-[60%] h-full bg-[#00375e] transition-all duration-300" />
        </div>
      </div>

      {/* Title section */}
      <section className="mb-8">
        <h2 className="font-headline-display text-[24px] font-bold text-[#1a1c1f] mb-2 tracking-tight">
          평소 업무 특성에 대해 여쭤볼게요.
        </h2>
        <p className="text-[14px] leading-5 text-[#42474f]">
          총 7개의 약식 검진 문항입니다 (예상 소요시간 약 3분). 공직자님의 솔직한 경험이 맞춤 자동화 모델 설계의 가장 정밀한 기초가 됩니다.
        </p>
      </section>

      {/* Main Survey Dynamic layout form */}
      <div className="space-y-8 mb-16">
        {surveyQuestions.map((q, qIndex) => {
          const stateKey = q.id as keyof SurveyAnswers;

          return (
            <div 
              key={q.id} 
              className="p-5 bg-white border border-[#c2c7d0]/75 rounded-2xl shadow-sm space-y-4"
            >
              <h3 className="font-headline-title text-[16px] font-bold text-[#1a1c1f] leading- relaxed sm:text-[17px]">
                {q.question}
              </h3>

              {q.type === "checkbox" ? (
                /* Multi Options grid */
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {q.options.map((opt) => {
                    const isChecked = ((answers[stateKey] as string[]) || []).includes(opt.value);

                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleCheckboxToggle(stateKey, opt.value)}
                        className={`w-full p-4 rounded-xl border text-left flex items-center gap-3 transition-colors outline-none cursor-pointer ${
                          isChecked
                            ? "border-2 border-[#1f4e79] bg-[#ebf3fb]"
                            : "border-[#c2c7d0]/70 bg-white hover:bg-slate-50"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          readOnly
                          className="w-5 h-5 rounded border-[#c2c7d0] text-[#1f4e79] focus:ring-[#1f4e79]"
                        />
                        <span className="text-[14.5px] font-medium text-[#1a1c1f]">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                /* Single Options column layout */
                <div className="space-y-3">
                  {q.options.map((opt) => {
                    const isSelected = answers[stateKey] === opt.value;

                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleRadioSelect(stateKey, opt.value)}
                        className={`w-full p-4 rounded-xl border text-left flex items-center gap-3 transition-colors outline-none cursor-pointer ${
                          isSelected
                            ? "border-2 border-[#1f4e79] bg-[#ebf3fb]"
                            : "border-[#c2c7d0]/70 bg-white hover:bg-slate-50"
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          isSelected ? "border-[#1f4e79]" : "border-slate-400"
                        }`}>
                          {isSelected && (
                            <div className="w-2.5 h-2.5 rounded-full bg-[#1f4e79]" />
                          )}
                        </div>
                        <span className="text-[14.5px] font-medium text-[#1a1c1f]">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Floating Action buttons at bottom */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#c2c7d0] p-4 flex flex-col items-center shadow-lg">
        <div className="w-full max-w-md space-y-2.5">
          {/* Support hints text */}
          <p className="text-center text-[12px] text-[#72777f] flex items-center justify-center gap-1">
            <ClipboardCheck className="w-4 h-4 text-emerald-500" />
            모든 질문에 응답하시면, 다음 단계에서 맞춤형 AI 진단 로봇 인터뷰가 시작됩니다.
          </p>

          <div className="flex gap-3 h-12">
            {/* Back action button */}
            <button
              type="button"
              className="flex-1 flex items-center justify-center gap-1 bg-[#d6e4f0]/60 hover:bg-[#d6e4f0]/90 text-[#00375e] font-semibold text-[15px] rounded-xl transition-colors active:scale-95 cursor-pointer"
              onClick={onBack}
            >
              <ArrowLeft className="w-4 h-4" />
              이전
            </button>

            {/* Next AI Chat action button */}
            <button
              type="button"
              disabled={!isFormComplete}
              className={`flex-1 flex items-center justify-center gap-1.5 font-semibold text-[15px] rounded-xl transition-all shadow-sm ${
                isFormComplete
                  ? "bg-[#00375e] text-white hover:bg-[#1f4e79] active:scale-95 cursor-pointer"
                  : "bg-slate-200 text-slate-400 cursor-not-allowed"
              }`}
              onClick={onNext}
            >
              AI 진단 채팅진입
              <Sparkles className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
