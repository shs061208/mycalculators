"use client";

import { useState } from "react";

export default function BMICalculator() {
  const [weight, setWeight] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [result, setResult] = useState<{ bmi: number; category: string } | null>(null);

  const calculate = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100; // cm to m
    if (w > 0 && h > 0) {
      const bmi = w / (h * h);
      let category = "";
      if (bmi < 18.5) category = "저체중";
      else if (bmi < 23) category = "정상";
      else if (bmi < 25) category = "과체중";
      else category = "비만";
      setResult({ bmi: parseFloat(bmi.toFixed(2)), category });
    }
  };

  return (
    <div className="flex flex-col gap-6 p-6 bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-zinc-500">체중 (kg)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="예: 70"
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-zinc-500">키 (cm)</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="예: 175"
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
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
        <div className="mt-4 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-800/50">
          <div className="flex items-center justify-between">
            <span className="text-zinc-600 dark:text-zinc-400 font-medium text-lg">결과 BMI</span>
            <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">{result.bmi}</span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-zinc-600 dark:text-zinc-400 font-medium text-lg">상태</span>
            <span className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{result.category}</span>
          </div>
          <div className="mt-4 w-full h-2 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden flex">
            <div className={`h-full ${result.bmi < 18.5 ? "bg-blue-400" : result.bmi < 23 ? "bg-green-400" : result.bmi < 25 ? "bg-yellow-400" : "bg-red-400"}`} style={{ width: `${Math.min(100, (result.bmi / 40) * 100)}%` }}></div>
          </div>
          <p className="mt-4 text-xs text-zinc-500 leading-relaxed italic">
            * 18.5 미만: 저체중, 18.5~23: 정상, 23~25: 과체중, 25 이상: 비만<br/>
            * 근육량은 고려되지 않으므로 참고용으로 사용하세요.
          </p>
        </div>
      )}
    </div>
  );
}
