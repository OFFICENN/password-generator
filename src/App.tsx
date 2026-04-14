import { useState, useCallback } from "react";
import { Header } from "./components/Header";
import { DarkModeToggle } from "./components/DarkModeToggle";
import { PasswordDisplay } from "./components/PasswordDisplay";
import { StrengthMeter } from "./components/StrengthMeter";
import { OptionPanel } from "./components/OptionPanel";
import { PasswordHistory } from "./components/PasswordHistory";
import { Toast } from "./components/Toast";
import { NameSettingModal } from "./components/NameSettingModal";
import { usePasswordGenerator } from "./hooks/usePasswordGenerator";
import { useUserName } from "./hooks/useUserName";
import { useDarkMode } from "./hooks/useDarkMode";

export default function App() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showNameModal, setShowNameModal] = useState(false);

  const {
    password,
    options,
    strength,
    history,
    generate,
    updateOption,
    clearHistory,
  } = usePasswordGenerator();

  const { userName, updateUserName, isLocked } = useUserName();
  const { isDark, toggleDarkMode } = useDarkMode();

  const handleShowToast = useCallback((message: string) => {
    setToastMessage(null);
    requestAnimationFrame(() => setToastMessage(message));
  }, []);

  const handleCopy = useCallback(
    async (text?: string) => {
      const target = text ?? password;
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target);
        handleShowToast("コピーしました");
      } catch {
        handleShowToast("コピーに失敗しました");
      }
    },
    [password, handleShowToast]
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <DarkModeToggle isDark={isDark} onToggle={toggleDarkMode} />

      <div className="max-w-lg mx-auto px-4 pb-12">
        <Header
          userName={userName}
          isLocked={isLocked}
          onOpenSettings={() => setShowNameModal(true)}
        />

        <div className="space-y-4">
          <PasswordDisplay
            password={password}
            onCopy={() => handleCopy()}
            onGenerate={generate}
          />

          <StrengthMeter
            score={strength.score}
            label={strength.label}
            color={strength.color}
          />

          <OptionPanel options={options} onUpdate={updateOption} />

          <PasswordHistory
            history={history}
            onCopy={(pw) => handleCopy(pw)}
            onClear={clearHistory}
          />
        </div>

        <footer className="mt-10 text-center text-xs text-gray-400 dark:text-gray-500">
          {!isLocked && (
            <button
              onClick={() => setShowNameModal(true)}
              className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            >
              名前を設定する
            </button>
          )}
          <p className="mt-2">&copy; OFFICENN</p>
        </footer>
      </div>

      {showNameModal && !isLocked && (
        <NameSettingModal
          currentName={userName}
          onSave={updateUserName}
          onClose={() => setShowNameModal(false)}
        />
      )}

      {toastMessage && (
        <Toast
          message={toastMessage}
          onClose={() => setToastMessage(null)}
        />
      )}
    </div>
  );
}
