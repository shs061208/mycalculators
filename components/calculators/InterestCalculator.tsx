"use client";

import { useState } from "react";

export default function InterestCalculator() {
  const [principal, setPrincipal] = useState<string>("");
  const [rate, setRate] = useState<string>("");
  const [duration, setDuration] = useState<string>("");
  const [result, setResult] = useState<{ grossInterest: number; tax: number; netInterest: number; total: number } | null>(null);

  const calculate = () => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 100; // annual rate
    const d = parseFloat(duration); // monthly duration
    if (p > 0 && r > 0 && d > 0) {
      const grossInterest = p * r * (d / 12);
      const tax = grossInterest * 0.154;
      const netInterest = grossInterest - tax;
      const total = p + netInterest;
      setResult({
        grossInterest: Math.floor(grossInterest),
        tax: Math.floor(tax),
        netInterest: Math.floor(netInterest),
        total: Math.floor(total),
      });
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("ko-KR", { style: "currency", currency: "KRW" }).format(amount);
  };

  return (
    <div className="flex flex-col gap-6 p-6 bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-zinc-500">원금 (원)</label>
          <input
            type="number"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            placeholder="예: 10,000,000"
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-zinc-500">연 이자율 (%)</label>
          <input
            type="number"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="예: 3.5"
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-zinc-500">기간 (개월)</label>
          <input
            type="number"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="예: 12"
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button
          onClick={calculate}
          className="w-full py-4 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-xl font-semibold hover:opacity-90 transition-opacity"
        >
          계산하기
        </button>
      </div>

      {result && (
        <div className="mt-4 p-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl border border-emerald-100 dark:border-emerald-800/50">
          <div className="flex items-center justify-between py-2 border-b border-emerald-100 dark:border-emerald-800/30">
            <span className="text-zinc-600 dark:text-zinc-400 font-medium">이자계산방식</span>
            <span className="font-bold text-zinc-900 dark:text-zinc-100">단리 / 일반과세 (15.4%)</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-zinc-600 dark:text-zinc-400 font-medium font-bold">세전 이자</span>
            <span className="font-bold text-zinc-900 dark:text-zinc-100">{formatCurrency(result.grossInterest)}</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-zinc-600 dark:text-zinc-400 font-medium">이자소득세</span>
            <span className="font-bold text-red-500">-{formatCurrency(result.tax)}</span>
          </div>
          <div className="mt-4 pt-4 border-t border-emerald-100 dark:border-emerald-800/30">
            <div className="flex items-center justify-between">
              <span className="text-zinc-600 dark:text-zinc-400 font-medium text-lg">만기 수령액</span>
              <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{formatCurrency(result.total)}</span>
            </div>
            <p className="mt-4 text-xs text-zinc-500 leading-relaxed italic">
              * 세후 이자는 {formatCurrency(result.netInterest)} 입니다.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
