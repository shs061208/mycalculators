"use client";

import { useState } from "react";
import BMICalculator from "@/components/calculators/BMICalculator";
import InterestCalculator from "@/components/calculators/InterestCalculator";
import BMRCalculator from "@/components/calculators/BMRCalculator";
import LoanCalculator from "@/components/calculators/LoanCalculator";
import FuelCalculator from "@/components/calculators/FuelCalculator";
import DiscountCalculator from "@/components/calculators/DiscountCalculator";
import SeveranceCalculator from "@/components/calculators/SeveranceCalculator";
import RealEstateCalculator from "@/components/calculators/RealEstateCalculator";
import UnemploymentCalculator from "@/components/calculators/UnemploymentCalculator";
import StockCalculator from "@/components/calculators/StockCalculator";

const calculators = [
  { id: "bmi", name: "비만도(BMI)", icon: "⚖️", component: BMICalculator, color: "bg-blue-500" },
  { id: "interest", name: "예적금 이자", icon: "💰", component: InterestCalculator, color: "bg-emerald-500" },
  { id: "bmr", name: "기초대사량", icon: "🔥", component: BMRCalculator, color: "bg-orange-500" },
  { id: "loan", name: "대출 이자", icon: "🏦", component: LoanCalculator, color: "bg-rose-500" },
  { id: "fuel", name: "자동차 연비", icon: "⛽", component: FuelCalculator, color: "bg-amber-500" },
  { id: "discount", name: "퍼센트(할인)", icon: "🏷️", component: DiscountCalculator, color: "bg-indigo-500" },
  { id: "severance", name: "퇴직금", icon: "👔", component: SeveranceCalculator, color: "bg-cyan-500" },
  { id: "estate", name: "중개수수료", icon: "🏠", component: RealEstateCalculator, color: "bg-purple-500" },
  { id: "unemployment", name: "실업급여", icon: "📉", component: UnemploymentCalculator, color: "bg-blue-600" },
  { id: "stock", name: "주식 수익률", icon: "📈", component: StockCalculator, color: "bg-lime-600" },
];

export default function Home() {
  const [activeId, setActiveId] = useState(calculators[0].id);

  const activeCalculator = calculators.find((c) => c.id === activeId) || calculators[0];
  const ActiveComp = activeCalculator.component;

  return (
    <div className="flex min-h-[100dvh] flex-col bg-zinc-50 dark:bg-black font-sans text-sm md:text-base">
      <header className="sticky top-0 z-10 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-black/80 backdrop-blur-md px-4 py-3 md:px-8 md:py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          생활형 <span className="text-blue-500">계산기 10선</span>
        </h1>
        <div className="text-xs text-zinc-500 font-medium md:text-sm">
          일상의 모든 공식을 한 곳에
        </div>
      </header>

      <main className="flex flex-1 flex-col md:flex-row max-w-7xl mx-auto w-full p-4 md:p-8 gap-8">
        {/* Sidebar for desktop */}
        <aside className="hidden md:flex flex-col w-64 gap-2">
          {calculators.map((calc) => (
            <button
              key={calc.id}
              onClick={() => setActiveId(calc.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-medium transition-all ${
                activeId === calc.id
                  ? "bg-white dark:bg-zinc-900 text-blue-600 dark:text-blue-400 shadow-sm border border-zinc-100 dark:border-zinc-800"
                  : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 border border-transparent"
              }`}
            >
              <span className="text-xl font-medium">{calc.icon}</span>
              <span className="font-medium">{calc.name}</span>
            </button>
          ))}
        </aside>

        {/* Mobile Grid/Slider */}
        <div className="md:hidden flex overflow-x-auto pb-4 gap-3 no-scrollbar scroll-smooth">
          {calculators.map((calc) => (
            <button
              key={calc.id}
              onClick={() => setActiveId(calc.id)}
              className={`flex-shrink-0 flex items-center gap-2 px-5 py-3 rounded-2xl font-medium transition-all ${
                activeId === calc.id
                  ? "bg-white dark:bg-zinc-900 text-blue-600 shadow-sm border border-zinc-200 dark:border-zinc-800"
                  : "bg-white/50 dark:bg-zinc-900/50 text-zinc-500 dark:text-zinc-400 border border-zinc-100 dark:border-zinc-800"
              }`}
            >
              <span className="font-medium">{calc.icon}</span>
              <span className="whitespace-nowrap font-medium text-sm">{calc.name}</span>
            </button>
          ))}
        </div>

        {/* Calculator Display */}
        <section className="flex-1 flex flex-col gap-6 max-w-2xl mx-auto w-full">
          <div className="flex items-center gap-4 mb-2">
            <div className={`w-12 h-12 rounded-2xl ${activeCalculator.color} flex items-center justify-center text-2xl shadow-lg shadow-blue-500/20`}>
              {activeCalculator.icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{activeCalculator.name} 계산기</h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">실시간으로 결과가 바로 산출됩니다.</p>
            </div>
          </div>
          
          <ActiveComp />
          
          <div className="mt-8 p-6 bg-zinc-100/50 dark:bg-zinc-900/50 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/50">
             <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mb-2">💡 이용 가이드</h3>
             <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed font-medium">
               각 항목에 값을 입력하면 자동으로 결과가 산출되거나, '계산하기' 버튼을 눌러 정확한 수치를 확인할 수 있습니다. 공식을 기반으로 산출된 수치이므로 참고 결과로만 사용해 주세요.
             </p>
          </div>
        </section>
      </main>

      <footer className="w-full border-t border-zinc-200 dark:border-zinc-800 py-8 px-4 text-center">
        <p className="text-zinc-500 text-sm font-medium">
          © 2026 생활형 계산기 Pro. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
