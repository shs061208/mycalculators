"use client";

import { useState } from "react";

export default function SeveranceCalculator() {
  const [avgSalary, setAvgSalary] = useState<string>("");
  const [workingDays, setWorkingDays] = useState<string>("");
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const s = parseFloat(avgSalary);
    const d = parseFloat(workingDays);
    if (s > 0 && d >= 365) {
      const pay = ((s * 30) * d) / 365;
      setResult(Math.floor(pay));
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("ko-KR", { style: "currency", currency: "KRW" }).format(amount);
  };

  return (
    <div className="flex flex-col gap-6 p-6 bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800 font-sans">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2 font-medium">
          <label className="text-sm font-medium text-zinc-500 font-medium font-medium">평균 임금 (월, 원)</label>
          <input
            type="number"
            value={avgSalary}
            onChange={(e) => setAvgSalary(e.target.value)}
            placeholder="예: 3,000,000"
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
          />
        </div>
        <div className="flex flex-col gap-2 font-medium">
          <label className="text-sm font-medium text-zinc-500 font-medium font-medium">총 근로 일수 (일)</label>
          <input
            type="number"
            value={workingDays}
            onChange={(e) => setWorkingDays(e.target.value)}
            placeholder="예: 365"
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
        <div className="mt-4 p-6 bg-cyan-50 dark:bg-cyan-900/20 rounded-2xl border border-cyan-100 dark:border-cyan-800/50">
          <div className="flex items-center justify-between font-medium">
            <span className="text-zinc-600 dark:text-zinc-400 font-medium text-lg">예상 퇴직금</span>
            <span className="text-3xl font-bold text-cyan-600 dark:text-cyan-400 font-medium">{formatCurrency(result)}</span>
          </div>
          <p className="mt-6 text-xs text-zinc-500 leading-relaxed italic">
            * 1년 이상 계속 근로한 근로자가 대상입니다.<br/>
            * 퇴직 전 3개월간의 평균 임금을 기준으로 계산합니다.<br/>
            * 통상임금이 평균임금보다 큰 경우 통상임금을 기준으로 계산합니다.
          </p>
        </div>
      )}
    </div>
  );
}
