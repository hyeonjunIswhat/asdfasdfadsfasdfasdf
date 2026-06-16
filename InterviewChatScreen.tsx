import { useState } from "react";
import { motion } from "motion/react";
import { Bot, Info, ArrowRight, X, Sparkles, Building2, Server, HelpCircle } from "lucide-react";
import { exampleScenarios } from "../data";

interface IntroScreenProps {
  onStart: () => void;
}

export default function IntroScreen({ onStart }: IntroScreenProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div id="intro-screen" className="flex flex-col items-center justify-center relative overflow-hidden flex-1 py-4">
      {/* Decorative Blur Spheres */}
      <div className="absolute top-[10%] -right-16 w-64 h-64 bg-[#d6e4f0] opacity-30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-[20%] -left-16 w-80 h-80 bg-[#1f4e79]/10 opacity-35 rounded-full blur-3xl -z-10" />

      {/* Main Hero content */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md text-center space-y-8 px-2"
      >
        <div className="flex flex-col items-center gap-5">
          {/* Animated Mascot Button (Bot) */}
          <motion.div 
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="w-20 h-20 bg-[#1f4e79] rounded-2xl flex items-center justify-center shadow-lg relative"
          >
            <Bot className="text-white w-10 h-10" />
            <motion.div 
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.9, 1.1, 0.9] }}
              transition={{ repeat: Infinity, duration: 2.5 }}
              className="absolute -top-1 -right-1 bg-amber-400 w-4 h-4 rounded-full flex items-center justify-center"
            >
              <Sparkles className="w-2.5 h-2.5 text-slate-900 fill-amber-400" />
            </motion.div>
          </motion.div>

          <div className="space-y-3">
            <h2 className="font-headline-display text-[26px] leading-9 font-bold text-[#00375e] tracking-tight">
              의성군 AI 도우미
            </h2>
            <p className="font-body-main text-[16px] leading-6 text-[#42474f] break-keep">
              지금 하시는 행정 업무 중 AI 기술이 똑똑하게 도와줄 수 있는 디지털 혁신 과제를 같이 탐색해 드릴게요.
            </p>
            <p className="text-[13px] text-[#72777f] font-body-instruction bg-[#ededf2]/50 py-1.5 px-4 rounded-full inline-block">
              ⏱ 10분이면 충분해요. 부담 갖지 마시고 가볍게 시작하세요!
            </p>
          </div>
        </div>

        {/* Info Target Button */}
        <div>
          <button 
            id="open-example-modal"
            type="button"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] text-[#00375e] font-semibold border border-[#00375e]/20 rounded-full bg-[#d6e4f0]/40 hover:bg-[#d6e4f0]/80 transition-all active:scale-95 cursor-pointer"
            onClick={() => setIsModalOpen(true)}
          >
            <Info className="w-4 h-4" />
            AI가 뭘 할 수 있냐고요? 예시 보기
          </button>
        </div>

        {/* Beautiful Civic Cooperation Image Box */}
        <div className="w-full rounded-2xl overflow-hidden border border-[#c2c7d0] shadow-sm bg-white p-1">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2asLTfP67uVvUjd6sd3zJOpd0lQGhu4scMuhU59X_WKKvsOA-yNrz9YsobCHcOcswXaxZQvBgIniuXX5emYJbH8nTKjKaXvgdhZzyKKYeEMLhyprRo-qZ32WMGmZiFhApJdDEEyqF73-u6VXNrFM0fImxxlAHeqeRYZLg5IjLaaGQJNduH5xf4Bk7p_94FaqR6Q98kNYnBruBHISqHDgm3ltbpJFRqT9EmYUr05aNVxJIwXJH64m8ysyglk1PeuZXdV7KLuugBgKw" 
            alt="Collaboration in modern office environment" 
            className="w-full h-44 object-cover rounded-xl"
            referrerPolicy="no-referrer"
          />
        </div>
      </motion.div>

      {/* Floating Bottom Fixed Action */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#c2c7d0] p-4 flex flex-col items-center shadow-lg">
        <div className="w-full max-w-md space-y-2">
          <button 
            id="start-button"
            type="button"
            className="w-full bg-[#00375e] text-white font-semibold text-[16px] h-12 rounded-xl flex items-center justify-center gap-2 hover:bg-[#1f4e79] transition-all active:scale-[0.98] cursor-pointer shadow-sm"
            onClick={onStart}
          >
            업무발굴 시작하기
            <ArrowRight className="w-5 h-5" />
          </button>
          <p className="text-center text-[12px] text-[#72777f]">
            ※ 주신 응답 내용은 의성군 AI 서비스 맞춤형 발굴 목적 외에 절대 유출되거나 조작되지 않습니다.
          </p>
        </div>
      </div>

      {/* Bento style Examples Modal overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm">
          {/* Modal Outer Backdrop Closer */}
          <div className="absolute inset-0" onClick={() => setIsModalOpen(false)} />
          
          <motion.div 
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="relative w-full max-w-lg bg-white rounded-t-3xl p-6 shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-5 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500 fill-amber-500" />
                <h3 className="font-bold text-[18px] text-[#00375e]">공공 행정 AI 업무 적용 예시</h3>
              </div>
              <button 
                type="button" 
                className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 text-[#42474f] hover:bg-slate-200"
                onClick={() => setIsModalOpen(false)}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Bento-style Grid for Examples */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
              {exampleScenarios.map((item, idx) => (
                <div 
                  key={idx} 
                  className="bg-[#d6e4f0]/20 p-4 rounded-xl border border-[#c2c7d0]/40 flex flex-col gap-2.5 hover:bg-[#d6e4f0]/40 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-[#00375e]/10 text-[#00375e]">
                      {item.icon === "description" && <Server className="w-4 h-4" />}
                      {item.icon === "forum" && <HelpCircle className="w-4 h-4" />}
                      {item.icon === "fact_check" && <Sparkles className="w-4 h-4" />}
                      {item.icon === "edit_note" && <Building2 className="w-4 h-4" />}
                    </span>
                    <span className="font-bold text-[14px] text-[#1a1c1f]">{item.title}</span>
                  </div>
                  <p className="text-[12px] leading-4 text-[#42474f]">{item.desc}</p>
                </div>
              ))}
            </div>

            <button 
              type="button"
              className="w-full bg-[#00375e]/10 text-[#00375e] hover:bg-[#00375e]/15 font-bold text-[14px] h-11 rounded-lg transition-colors"
              onClick={() => setIsModalOpen(false)}
            >
              확인했습니다
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
