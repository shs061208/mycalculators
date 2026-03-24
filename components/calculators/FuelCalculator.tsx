"use client";

import { useState } from "react";

export default function FuelCalculator() {
  const [distance, setDistance] = useState<string>("");
  const [fuel, setFuel] = useState<string>("");
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const d = parseFloat(distance);
    const f = parseFloat(fuel);
    if (d > 0 && f > 0) {
      setResult(parseFloat((d / f).toFixed(2)));
    }
  };

  return (
    <div className="flex flex-col gap-6 p-6 bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800 font-sans">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2 font-medium">
          <label className="text-sm font-medium text-zinc-500">주행 거리 (km)</label>
          <input
            type="number"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
            placeholder="예: 450"
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
          />
        </div>
        <div className="flex flex-col gap-2 font-medium">
          <label className="text-sm font-medium text-zinc-500">주유량 (L)</label>
          <input
            type="number"
            value={fuel}
            onChange={(e) => setFuel(e.target.value)}
            placeholder="예: 30"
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
        <div className="mt-4 p-6 bg-amber-50 dark:bg-amber-900/20 rounded-2xl border border-amber-100 dark:border-amber-800/50">
          <div className="flex items-center justify-between">
            <span className="text-zinc-600 dark:text-zinc-400 font-medium text-lg">평균 연비</span>
            <span className="text-4xl font-bold text-amber-600 dark:text-amber-400 font-medium">{result} km/L</span>
          </div>
          <div className="mt-4 pt-4 border-t border-amber-100 dark:border-amber-800/30">
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
              * 주유 전 주행 거리로 계산하는 '풀 투 풀(Full-to-Full)' 방식이 더 정확합니다.<br/>
              * 트립 컴퓨터의 연비와 차이가 있을 수 있습니다.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
