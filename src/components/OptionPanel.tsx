import type { PasswordOptions } from "../hooks/usePasswordGenerator";

interface OptionPanelProps {
  options: PasswordOptions;
  onUpdate: <K extends keyof PasswordOptions>(key: K, value: PasswordOptions[K]) => void;
}

const charsetToggles: { key: keyof PasswordOptions; label: string; example: string }[] = [
  { key: "uppercase", label: "大文字", example: "A-Z" },
  { key: "lowercase", label: "小文字", example: "a-z" },
  { key: "numbers", label: "数字", example: "0-9" },
  { key: "symbols", label: "記号", example: "!@#$%" },
];

export function OptionPanel({ options, onUpdate }: OptionPanelProps) {
  const activeCount = charsetToggles.filter(
    (t) => options[t.key] as boolean
  ).length;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-200 dark:border-gray-700 space-y-5">
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            文字数
          </label>
          <span className="text-2xl font-bold text-blue-600 dark:text-blue-400 tabular-nums">
            {options.length}
          </span>
        </div>
        <input
          type="range"
          min={4}
          max={64}
          value={options.length}
          onChange={(e) => onUpdate("length", Number(e.target.value))}
          className="w-full h-2 rounded-full appearance-none bg-gray-200 dark:bg-gray-700 accent-blue-600"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>4</span>
          <span>64</span>
        </div>
      </div>

      <div className="space-y-3">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          使用する文字
        </span>
        <div className="grid grid-cols-2 gap-2">
          {charsetToggles.map((t) => {
            const checked = options[t.key] as boolean;
            const isLastActive = checked && activeCount <= 1;

            return (
              <label
                key={t.key}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg border cursor-pointer transition-colors ${
                  checked
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                    : "border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50"
                } ${isLastActive ? "opacity-70 cursor-not-allowed" : ""}`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  disabled={isLastActive}
                  onChange={(e) => onUpdate(t.key, e.target.checked as never)}
                  className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <div>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {t.label}
                  </span>
                  <span className="ml-1.5 text-xs text-gray-400 font-mono">
                    {t.example}
                  </span>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={options.excludeAmbiguous}
          onChange={(e) => onUpdate("excludeAmbiguous", e.target.checked)}
          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
        <div>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            紛らわしい文字を除外
          </span>
          <span className="ml-1.5 text-xs text-gray-400 font-mono">
            I l 1 O 0 o
          </span>
        </div>
      </label>
    </div>
  );
}
