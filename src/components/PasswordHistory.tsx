interface PasswordHistoryProps {
  history: string[];
  onCopy: (pw: string) => void;
  onClear: () => void;
}

export function PasswordHistory({ history, onCopy, onClear }: PasswordHistoryProps) {
  if (history.length === 0) return null;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-medium text-gray-700 dark:text-gray-300">
          生成履歴（最新10件）
        </h2>
        <button
          onClick={onClear}
          className="text-xs text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
        >
          クリア
        </button>
      </div>
      <ul className="space-y-1.5">
        {history.map((pw, i) => (
          <li key={`${pw}-${i}`} className="group flex items-center gap-2">
            <code className="flex-1 text-xs font-mono text-gray-600 dark:text-gray-400 truncate bg-gray-50 dark:bg-gray-900 px-3 py-1.5 rounded-lg">
              {pw}
            </code>
            <button
              onClick={() => onCopy(pw)}
              className="opacity-0 group-hover:opacity-100 p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-all text-gray-400 hover:text-blue-500"
              title="コピー"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
