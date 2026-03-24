"use client";

import { useState } from "react";

export default function UnemploymentCalculator() {
  const [avgSalary, setAvgSalary] = useState<string>("");
  const [age, setAge] = useState<string>("");
  const [workingPeriod, setWorkingPeriod] = useState<string>(""); // months
  const [result, setResult] = useState<{ daily: number; totalMonths: number; total: number } | null>(null);

  const calculate = () => {
    const s = parseFloat(avgSalary);
    const a = parseInt(age);
    const p = parseFloat(workingPeriod);

    if (s > 0 && a > 0 && p >= 6) {
      let daily = (s / 30) * 0.6;
      // Limits based on 2024
      const upperLimit = 66000;
      const lowerLimit = 63104; // 9,860 * 8h * 0.8
      if (daily > upperLimit) daily = upperLimit;
      if (daily < lowerLimit) daily = lowerLimit;

      let months = 0;
      if (a < 50) {
        if (p < 12) months = 4;
        else if (p < 36) months = 5;
        else if (p < 60) months = 6;
        else if (p < 120) months = 7;
        else months = 8;
      } else {
        if (p < 12) months = 4;
        else if (p < 36) months = 6;
        else if (p < 60) months = 7;
        else if (p < 120) months = 8;
        else months = 9;
      }

      setResult({
        daily: Math.floor(daily),
        totalMonths: months,
        total: Math.floor(daily * 30 * months),
      });
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("ko-KR", { style: "currency", currency: "KRW" }).format(amount);
  };

  return (
    <div className="flex flex-col gap-6 p-6 bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800 font-sans">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2 font-medium">
          <label className="text-sm font-medium text-zinc-500 font-medium">평균 임금 (월, 원)</label>
          <input
            type="number"
            value={avgSalary}
            onChange={(e) => setAvgSalary(e.target.value)}
            placeholder="예: 3,000,000"
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
          />
        </div>
        <div className="flex flex-col gap-2 font-medium">
          <label className="text-sm font-medium text-zinc-500 font-medium">나이</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="예: 35"
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
          />
        </div>
        <div className="flex flex-col gap-2 font-medium">
          <label className="text-sm font-medium text-zinc-500 font-medium font-medium">고용보험 가입 기간 (개월)</label>
          <input
            type="number"
            value={workingPeriod}
            onChange={(e) => setWorkingPeriod(e.target.value)}
            placeholder="예: 24"
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
          />
        </div>
        <button
          onClick={calculate}
          className="w-full py-4 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-xl font-semibold hover:opacity-90 transition-opacity mt-2"
        >
          계산하기
        </button>
      </div>

      {result && (
        <div className="mt-4 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-800/50">
          <div className="flex items-center justify-between font-medium">
            <span className="text-zinc-600 dark:text-zinc-400 font-medium text-lg">총 예상 수급액</span>
            <span className="text-3xl font-bold text-blue-600 dark:text-blue-400 font-medium">{formatCurrency(result.total)}</span>
          </div>
          <div className="mt-4 space-y-2 border-t border-blue-100 dark:border-blue-800/30 pt-4 font-medium">
            <div className="flex items-center justify-between font-medium">
              <span className="text-zinc-500 text-sm font-medium">1일 구직급여</span>
              <span className="font-bold text-zinc-900 dark:text-zinc-100 font-medium">{formatCurrency(result.daily)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-500 text-sm font-medium">예상 수급 기간</span>
              <span className="font-bold text-zinc-900 dark:text-zinc-100 font-medium font-medium">{result.totalMonths}개월 (약 {result.totalMonths * 30}일)</span>
            </div>
          </div>
          <p className="mt-6 text-xs text-zinc-500 leading-relaxed italic">
            * 퇴직 전 평균 임금의 60%를 기준으로 계산합니다.<br/>
            * 2024년 상한액(66,000원) / 하한액(63,104원)을 반영하였습니다.
          </p>
        </div>
      )}
    </div>
  );
}
