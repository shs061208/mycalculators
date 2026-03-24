"use client";

import { useState } from "react";

export default function DiscountCalculator() {
  const [price, setPrice] = useState<string>("");
  const [discount, setDiscount] = useState<string>("");
  const [result, setResult] = useState<{ discountAmount: number; finalPrice: number } | null>(null);

  const calculate = () => {
    const p = parseFloat(price);
    const d = parseFloat(discount);
    if (p > 0 && d >= 0) {
      const discountAmount = p * (d / 100);
      const finalPrice = p - discountAmount;
      setResult({
        discountAmount: Math.floor(discountAmount),
        finalPrice: Math.floor(finalPrice),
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
          <label className="text-sm font-medium text-zinc-500 font-medium">정가 (원)</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="예: 50,000"
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
          />
        </div>
        <div className="flex flex-col gap-2 font-medium">
          <label className="text-sm font-medium text-zinc-500 font-medium">할인율 (%)</label>
          <input
            type="number"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
            placeholder="예: 20"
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
        <div className="mt-4 p-6 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl border border-indigo-100 dark:border-indigo-800/50">
          <div className="flex items-center justify-between font-medium text-lg">
            <span className="text-zinc-600 dark:text-zinc-400 font-medium">할인가</span>
            <span className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 font-medium">{formatCurrency(result.finalPrice)}</span>
          </div>
          <div className="mt-4 pt-4 border-t border-indigo-100 dark:border-indigo-800/30 font-medium">
            <div className="flex items-center justify-between">
              <span className="text-zinc-500 text-sm font-medium">할인된 금액</span>
              <span className="font-bold text-red-500 font-medium">-{formatCurrency(result.discountAmount)}</span>
            </div>
            <p className="mt-6 text-xs text-zinc-500 leading-relaxed italic">
              * 정가에서 각 할인율을 적용한 결과입니다.<br/>
              * 소수점 이하는 절사되었습니다.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
