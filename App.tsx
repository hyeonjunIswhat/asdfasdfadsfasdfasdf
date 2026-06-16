import { motion } from "motion/react";
import { User, Users, ShieldAlert, ArrowLeft, ArrowRight } from "lucide-react";

interface RoleSelectScreenProps {
  selectedRole: string;
  onSelectRole: (role: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const roles = [
  {
    id: "실무자",
    title: "실무자 (담당자)",
    description: "업무 영역에서 실질적인 직접 행정 실무를 처리하는 공직자",
    icon: User,
  },
  {
    id: "팀장",
    title: "팀장·계장",
    description: "담당 부서의 지류 팀 전체 업무를 관리하고 조율하는 관리자",
    icon: Users,
  },
  {
    id: "과장",
    title: "과장·소장 이상",
    description: "부서의 거시 예산과 행정 정책 전체를 지휘하고 결정하는 총괄자",
    icon: ShieldAlert,
  },
];

export default function RoleSelectScreen({
  selectedRole,
  onSelectRole,
  onNext,
  onBack,
}: RoleSelectScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="w-full max-w-2xl mx-auto flex-1 flex flex-col py-2"
    >
      {/* Progress Title Header */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="inline-flex items-center px-3 py-1 bg-[#d6e4f0] text-[#00375e] rounded-full text-[12px] font-bold">
            기초 설정 단계
          </span>
          <span className="font-semibold text-[13px] text-[#00375e]">1 / 5</span>
        </div>
        <div className="w-full h-1.5 bg-[#d6e4f0] rounded-full overflow-hidden">
          <div className="w-[20%] h-full bg-[#00375e] transition-all duration-300" />
        </div>
      </div>

      {/* Main Instruction Section */}
      <section className="mb-8">
        <h2 className="font-headline-display text-[24px] font-bold text-[#1a1c1f] mb-2 tracking-tight">
          먼저 공직자님의 직급을 선택해 주세요.
        </h2>
        <p className="text-[14px] leading-5 text-[#42474f]">
          귀하의 행정 지휘 및 직무 역할에 최적화된 인공지능 지원 자동화 과제를 정밀 추천해 드리기 위한 최소한의 기본 기준 정보입니다.
        </p>
      </section>

      {/* Grid options with customized Materia-style dynamic borders */}
      <div className="space-y-3.5 mb-12">
        {roles.map((item) => {
          const IconComponent = item.icon;
          const isActive = selectedRole === item.id;

          return (
            <button
              key={item.id}
              type="button"
              className={`group w-full flex items-start gap-4 p-5 text-left rounded-xl transition-all outline-none border cursor-pointer ${
                isActive
                  ? "border-2 border-[#1f4e79] bg-[#ebf3fb]"
                  : "border-[#c2c7d0] bg-white hover:bg-slate-50 focus:ring-2 focus:ring-[#00375e]/20"
              }`}
              onClick={() => onSelectRole(item.id)}
            >
              {/* Left Circular icon badge */}
              <div
                className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                  isActive ? "bg-[#1f4e79] text-white" : "bg-[#d6e4f0]/60 text-[#1f4e79]"
                }`}
              >
                <IconComponent className="w-5 h-5 animate-pulse" />
              </div>

              {/* Central Text fields */}
              <div className="flex-grow">
                <span className="font-bold text-[16px] text-[#1a1c1f] block mb-1">
                  {item.title}
                </span>
                <p className="text-[13px] text-[#42474f] leading-4">
                  {item.description}
                </p>
              </div>

              {/* Selection status indicator right hand side */}
              <div className="flex-shrink-0 self-center">
                <div
                  className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                    isActive
                      ? "border-[#1f4e79] bg-[#1f4e79]"
                      : "border-slate-400 bg-white"
                  }`}
                >
                  {isActive && (
                    <span className="w-2.5 h-2.5 rounded-full bg-white transition-opacity" />
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Dual action footer */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#c2c7d0] p-4 flex justify-center shadow-lg">
        <div className="w-full max-w-md flex gap-3 h-12">
          {/* Back Action button */}
          <button
            type="button"
            className="flex-1 flex items-center justify-center gap-1 bg-[#d6e4f0]/60 hover:bg-[#d6e4f0]/90 text-[#00375e] font-semibold text-[15px] rounded-xl transition-colors active:scale-95 cursor-pointer"
            onClick={onBack}
          >
            <ArrowLeft className="w-4 h-4" />
            이전
          </button>

          {/* Next Action button */}
          <button
            type="button"
            disabled={!selectedRole}
            className={`flex-1 flex items-center justify-center gap-1 font-semibold text-[15px] rounded-xl transition-all shadow-sm ${
              selectedRole
                ? "bg-[#00375e] text-white hover:bg-[#1f4e79] active:scale-95 cursor-pointer"
                : "bg-slate-200 text-slate-400 cursor-not-allowed"
            }`}
            onClick={onNext}
          >
            다음 단계
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
