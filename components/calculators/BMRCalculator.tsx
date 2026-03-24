"use client";

import { useState } from "react";

export default function BMRCalculator() {
  const [weight, setWeight] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [age, setAge] = useState<string>("");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);
    if (w > 0 && h > 0 && a > 0) {
      const bmr = gender === "male"
        ? 66 + (13.7 * w) + (5 * h) - (6.8 * a)
        : 655 + (9.6 * w) + (1.8 * h) - (4.7 * a);
      setResult(Math.round(bmr));
    }
  };

  return (
    <div className="flex flex-col gap-6 p-6 bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800">
      <div className="flex flex-col gap-4">
        <div className="flex bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl">
          <button
            onClick={() => setGender("male")}
            className={`flex-1 py-3 rounded-lg font-medium transition-all ${gender === "male" ? "bg-white dark:bg-zinc-700 shadow-sm" : "text-zinc-500"}`}
          >
            남성
          </button>
          <button
            onClick={() => setGender("female")}
            className={`flex-1 py-3 rounded-lg font-medium transition-all ${gender === "female" ? "bg-white dark:bg-zinc-700 shadow-sm" : "text-zinc-500"}`}
          >
            여성
          </button>
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-zinc-500">체중 (kg)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="예: 70"
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-zinc-500">키 (cm)</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="예: 175"
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-zinc-500">나이</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="예: 30"
            className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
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
        <div className="mt-4 p-6 bg-orange-50 dark:bg-orange-900/20 rounded-2xl border border-orange-100 dark:border-orange-800/50">
          <div className="flex items-center justify-between">
            <span className="text-zinc-600 dark:text-zinc-400 font-medium text-lg">기초 대사량</span>
            <span className="text-3xl font-bold text-orange-600 dark:text-orange-400">{result} kcal</span>
          </div>
          <div className="mt-4 pt-4 border-t border-orange-100 dark:border-orange-800/30">
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">활동량에 따른 하루 필요 열량 예측:</p>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-zinc-500">앉아서 하는 활동 (BMR x 1.2)</span>
                <span className="font-bold text-zinc-900 dark:text-zinc-100">{Math.round(result * 1.2)} kcal</span>
              </div>
              <div className="flex justify-between text-xs font-medium">
                <span className="text-zinc-500">가벼운 운동 (BMR x 1.375)</span>
                <span className="font-bold text-zinc-900 dark:text-zinc-100">{Math.round(result * 1.375)} kcal</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-zinc-500">격렬한 운동 (BMR x 1.725)</span>
                <span className="font-bold text-zinc-900 dark:text-zinc-100">{Math.round(result * 1.725)} kcal</span>
              </div>
            </div>
          </div>
          <p className="mt-6 text-xs text-zinc-500 leading-relaxed italic">
            * 기초대사량은 생존을 위해 소모되는 최소 열량입니다.<br/>
            * 근육량이 많을수록 기초대사량은 높아집니다.
          </p>
        </div>
      )}
    </div>
  );
}
