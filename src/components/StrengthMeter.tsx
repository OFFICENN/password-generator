interface StrengthMeterProps {
  score: number;
  label: string;
  color: string;
}

export function StrengthMeter({ score, label, color }: StrengthMeterProps) {
  if (!label) return null;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          パスワード強度
        </span>
        <span className={`text-sm font-bold ${
          score <= 1 ? "text-red-500" :
          score <= 2 ? "text-orange-500" :
          score <= 3 ? "text-yellow-500" :
          "text-green-500"
        }`}>
          {label}
        </span>
      </div>
      <div className="flex gap-1.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className={`h-2 flex-1 rounded-full transition-colors ${
              i <= score ? color : "bg-gray-200 dark:bg-gray-700"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
