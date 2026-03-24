"use client";

import { useState } from "react";

export default function StockCalculator() {
  const [buyPrice, setBuyPrice] = useState<string>("");
  const [sellPrice, setSellPrice] = useState<string>("");
  const [quantity, setQuantity] = useState<string>("");
  const [fee, setFee] = useState<string>("0.015"); // default 0.015%
  const [tax, setTax] = useState<string>("0.2"); // default 0.2%
  const [result, setResult] = useState<{ profit: number; percent: number; buyTotal: number; sellTotal: number } | null>(null);

  const calculate = () => {
    const b = parseFloat(buyPrice);
    const s = parseFloat(sellPrice);
    const q = parseFloat(quantity);
    const f = parseFloat(fee) / 100;
    const t = parseFloat(tax) / 100;

    if (b > 0 && s > 0 && q > 0) {
      const buyTotal = b * q * (1 + f);
      const sellTotal = s * q * (1 - f - t);
      const profit = sellTotal - buyTotal;
      const percent = (profit / buyTotal) * 100;

      setResult({
        profit: Math.floor(profit),
        percent: parseFloat(percent.toFixed(2)),
        buyTotal: Math.floor(buyTotal),
        sellTotal: Math.floor(sellTotal),
      });
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("ko-KR", { style: "currency", currency: "KRW" }).format(amount);
  };

  return (
    <div className="flex flex-col gap-6 p-6 bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800 font-sans">
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2 font-medium">
          <label className="text-sm font-medium text-zinc-500 font-medium">매수 가격 (원)</label>
          <input
            type="number"
            value={buyPrice}
            onChange={(e) => setBuyPrice(e.target.value)}
            placeholder="예: 50,000"
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
          />
        </div>
        <div className="flex flex-col gap-2 font-medium">
          <label className="text-sm font-medium text-zinc-500 font-medium">매도 가격 (원)</label>
          <input
            type="number"
            value={sellPrice}
            onChange={(e) => setSellPrice(e.target.value)}
            placeholder="예: 60,000"
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2 font-medium">
        <label className="text-sm font-medium text-zinc-500 font-medium font-medium">수량 (주)</label>
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="예: 10"
          className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2 font-medium">
          <label className="text-sm font-medium text-zinc-500 font-medium font-medium">수수료 (%)</label>
          <input
            type="number"
            value={fee}
            onChange={(e) => setFee(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
          />
        </div>
        <div className="flex flex-col gap-2 font-medium font-medium">
          <label className="text-sm font-medium text-zinc-500 font-medium">제세금 (%)</label>
          <input
            type="number"
            value={tax}
            onChange={(e) => setTax(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium font-medium"
          />
        </div>
      </div>
      <button
        onClick={calculate}
        className="w-full py-4 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-xl font-semibold hover:opacity-90 transition-opacity mt-2"
      >
        계산하기
      </button>

      {result && (
        <div className="mt-4 p-6 bg-lime-50 dark:bg-lime-900/20 rounded-2xl border border-lime-100 dark:border-lime-800/50 font-medium font-medium">
          <div className="flex items-center justify-between">
            <span className="text-zinc-600 dark:text-zinc-400 font-medium text-lg">최종 수익</span>
            <div className="text-right font-medium">
              <p className={`text-3xl font-bold ${result.profit >= 0 ? "text-red-500" : "text-blue-500"} font-medium`}>
                {result.profit >= 0 ? "+" : ""}{formatCurrency(result.profit)}
              </p>
              <p className={`text-sm font-bold ${result.profit >= 0 ? "text-red-500" : "text-blue-500"} font-medium`}>
                ({result.percent}%)
              </p>
            </div>
          </div>
          <div className="mt-4 space-y-2 border-t border-lime-100 dark:border-lime-800/30 pt-4 font-medium">
            <div className="flex items-center justify-between font-medium font-medium">
              <span className="text-zinc-500 text-sm font-medium">매수 총액 (수수료 포함)</span>
              <span className="font-bold text-zinc-900 dark:text-zinc-100 font-medium">{formatCurrency(result.buyTotal)}</span>
            </div>
            <div className="flex items-center justify-between font-medium">
              <span className="text-zinc-500 text-sm font-medium">매도 총액 (세금 포함)</span>
              <span className="font-bold text-zinc-900 dark:text-zinc-100 font-medium font-medium">{formatCurrency(result.sellTotal)}</span>
            </div>
          </div>
          <p className="mt-6 text-xs text-zinc-500 leading-relaxed italic font-medium font-medium">
            * 증권사 수수료 및 매도 시 발생하는 제세금을 포함하여 계산합니다.<br/>
            * 투자 결과에 대한 책임은 본인에게 있습니다.
          </p>
        </div>
      )}
    </div>
  );
}
