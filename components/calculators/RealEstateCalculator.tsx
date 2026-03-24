"use client";

import { useState } from "react";

export default function RealEstateCalculator() {
  const [amount, setAmount] = useState<string>("");
  const [type, setType] = useState<"sale" | "rent">("sale");
  const [result, setResult] = useState<{ commission: number; tax: number; total: number } | null>(null);

  const calculate = () => {
    const a = parseFloat(amount);
    if (a > 0) {
      let rate = 0;
      let cap = Infinity;

      if (type === "sale") {
        if (a < 50000000) { rate = 0.006; cap = 250000; }
        else if (a < 200000000) { rate = 0.005; cap = 800000; }
        else if (a < 900000000) { rate = 0.004; }
        else if (a < 1200000000) { rate = 0.005; }
        else if (a < 1500000000) { rate = 0.006; }
        else { rate = 0.007; }
      } else {
        if (a < 50000000) { rate = 0.005; cap = 200000; }
        else if (a < 100000000) { rate = 0.004; cap = 300000; }
        else if (a < 600000000) { rate = 0.003; }
        else if (a < 1200000000) { rate = 0.004; }
        else if (a < 1500000000) { rate = 0.005; }
        else { rate = 0.006; }
      }

      let commission = Math.min(a * rate, cap);
      const tax = commission * 0.1; // VAT
      setResult({
        commission: Math.floor(commission),
        tax: Math.floor(tax),
        total: Math.floor(commission + tax),
      });
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("ko-KR", { style: "currency", currency: "KRW" }).format(amount);
  };

  return (
    <div className="flex flex-col gap-6 p-6 bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800 font-sans">
      <div className="flex flex-col gap-4">
        <div className="flex bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl">
          <button
            onClick={() => setType("sale")}
            className={`flex-1 py-3 rounded-lg font-medium transition-all ${type === "sale" ? "bg-white dark:bg-zinc-700 shadow-sm" : "text-zinc-500"}`}
          >
            매매 / 교환
          </button>
          <button
            onClick={() => setType("rent")}
            className={`flex-1 py-3 rounded-lg font-medium transition-all ${type === "rent" ? "bg-white dark:bg-zinc-700 shadow-sm" : "text-zinc-500"}`}
          >
            전세 / 월세
          </button>
        </div>
        <div className="flex flex-col gap-2 font-medium">
          <label className="text-sm font-medium text-zinc-500 font-medium">거래 금액 (원)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="예: 500,000,000"
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
          />
          <p className="text-xs text-zinc-400 mt-1 font-medium font-medium">
            * 월세의 경우: 보증금 + (월세 x 100) (5천만원 미만 시 x 70)
          </p>
        </div>
        <button
          onClick={calculate}
          className="w-full py-4 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-xl font-semibold hover:opacity-90 transition-opacity mt-2"
        >
          계산하기
        </button>
      </div>

      {result && (
        <div className="mt-4 p-6 bg-purple-50 dark:bg-purple-900/20 rounded-2xl border border-purple-100 dark:border-purple-800/50">
          <div className="flex items-center justify-between font-medium">
            <span className="text-zinc-600 dark:text-zinc-400 font-medium text-lg">중개수수료</span>
            <span className="text-3xl font-bold text-purple-600 dark:text-purple-400 font-medium">{formatCurrency(result.commission)}</span>
          </div>
          <div className="mt-4 space-y-2 border-t border-purple-100 dark:border-purple-800/30 pt-4 font-medium">
            <div className="flex items-center justify-between">
              <span className="text-zinc-500 text-sm font-medium">부가세 (10%)</span>
              <span className="font-bold text-zinc-900 dark:text-zinc-100 font-medium">{formatCurrency(result.tax)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-600 dark:text-zinc-400 font-medium text-lg">최종 지불액</span>
              <span className="text-xl font-bold text-zinc-900 dark:text-zinc-100 font-medium">{formatCurrency(result.total)}</span>
            </div>
          </div>
          <p className="mt-6 text-xs text-zinc-500 leading-relaxed italic">
            * 지역 조례와 거래 대상에 따라 실제 요율은 달라질 수 있습니다.<br/>
            * 계약 전 공인중개사와 최종 금액을 협의하시기 바랍니다.
          </p>
        </div>
      )}
    </div>
  );
}
