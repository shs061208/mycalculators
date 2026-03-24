"use client";

import { useState } from "react";

export default function LoanCalculator() {
  const [amount, setAmount] = useState<string>("");
  const [rate, setRate] = useState<string>("");
  const [period, setPeriod] = useState<string>(""); // months
  const [result, setResult] = useState<{ monthly: number; totalInterest: number; totalPayment: number } | null>(null);

  const calculate = () => {
    const P = parseFloat(amount);
    const r = parseFloat(rate) / 100 / 12; // monthly rate
    const n = parseFloat(period);
    if (P > 0 && r > 0 && n > 0) {
      const monthly = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const totalPayment = monthly * n;
      const totalInterest = totalPayment - P;
      setResult({
        monthly: Math.floor(monthly),
        totalInterest: Math.floor(totalInterest),
        totalPayment: Math.floor(totalPayment),
      });
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("ko-KR", { style: "currency", currency: "KRW" }).format(amount);
  };

  return (
    <div className="flex flex-col gap-6 p-6 bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2 font-medium">
          <label className="text-sm font-medium text-zinc-500">대출 금액 (원)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="예: 100,000,000"
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex flex-col gap-2 font-medium">
          <label className="text-sm font-medium text-zinc-500 font-medium">연 이자율 (%)</label>
          <input
            type="number"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="예: 4.5"
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
          />
        </div>
        <div className="flex flex-col gap-2 font-medium">
          <label className="text-sm font-medium text-zinc-500 font-medium">상환 기간 (개월)</label>
          <input
            type="number"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            placeholder="예: 12"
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
        <div className="mt-4 p-6 bg-rose-50 dark:bg-rose-900/20 rounded-2xl border border-rose-100 dark:border-rose-800/50">
          <div className="flex items-center justify-between py-2 border-b border-rose-100 dark:border-rose-800/30">
            <span className="text-zinc-600 dark:text-zinc-400 font-medium font-medium">상환 방식</span>
            <span className="font-bold text-zinc-900 dark:text-zinc-100 font-medium">원리금균등</span>
          </div>
          <div className="flex items-center justify-between py-4">
            <span className="text-zinc-600 dark:text-zinc-400 font-medium font-medium text-lg">월 상환액</span>
            <span className="text-2xl font-bold text-rose-600 dark:text-rose-400 font-medium">{formatCurrency(result.monthly)}</span>
          </div>
          <div className="mt-2 space-y-2 border-t border-rose-100 dark:border-rose-800/30 pt-4">
            <div className="flex items-center justify-between font-medium">
              <span className="text-zinc-500 text-sm font-medium">총 대출 이자</span>
              <span className="font-bold text-zinc-900 dark:text-zinc-100 font-medium">{formatCurrency(result.totalInterest)}</span>
            </div>
            <div className="flex items-center justify-between font-medium">
              <span className="text-zinc-500 text-sm font-medium">총 상환 금액</span>
              <span className="font-bold text-zinc-900 dark:text-zinc-100 font-medium">{formatCurrency(result.totalPayment)}</span>
            </div>
          </div>
          <p className="mt-6 text-xs text-zinc-500 leading-relaxed italic">
            * 원리금균등 상환 방식 기준입니다.<br/>
            * 대출 이자율 및 상환 방식에 따라 실제 상환액이 달라질 수 있습니다.
          </p>
        </div>
      )}
    </div>
  );
}
