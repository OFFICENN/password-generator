import { useState, useCallback } from "react";

export interface PasswordOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  excludeAmbiguous: boolean;
}

export type StrengthLevel = "very-weak" | "weak" | "medium" | "strong" | "very-strong";

interface StrengthInfo {
  level: StrengthLevel;
  label: string;
  score: number;
  color: string;
}

const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:,.<>?";
const AMBIGUOUS = "Il1O0o";

function generatePassword(options: PasswordOptions): string {
  let charset = "";
  if (options.uppercase) charset += UPPERCASE;
  if (options.lowercase) charset += LOWERCASE;
  if (options.numbers) charset += NUMBERS;
  if (options.symbols) charset += SYMBOLS;

  if (!charset) return "";

  if (options.excludeAmbiguous) {
    charset = charset
      .split("")
      .filter((c) => !AMBIGUOUS.includes(c))
      .join("");
  }

  const array = new Uint32Array(options.length);
  crypto.getRandomValues(array);

  return Array.from(array, (n) => charset[n % charset.length]).join("");
}

function evaluateStrength(password: string, options: PasswordOptions): StrengthInfo {
  if (!password) {
    return { level: "very-weak", label: "", score: 0, color: "bg-gray-300 dark:bg-gray-600" };
  }

  let score = 0;
  const len = password.length;

  if (len >= 8) score++;
  if (len >= 12) score++;
  if (len >= 16) score++;
  if (len >= 24) score++;

  let typesUsed = 0;
  if (options.uppercase) typesUsed++;
  if (options.lowercase) typesUsed++;
  if (options.numbers) typesUsed++;
  if (options.symbols) typesUsed++;

  score += typesUsed;

  if (score <= 2) return { level: "very-weak", label: "非常に弱い", score: 1, color: "bg-red-500" };
  if (score <= 3) return { level: "weak", label: "弱い", score: 2, color: "bg-orange-500" };
  if (score <= 5) return { level: "medium", label: "普通", score: 3, color: "bg-yellow-500" };
  if (score <= 6) return { level: "strong", label: "強い", score: 4, color: "bg-green-500" };
  return { level: "very-strong", label: "非常に強い", score: 5, color: "bg-green-600" };
}

const DEFAULT_OPTIONS: PasswordOptions = {
  length: 16,
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: false,
  excludeAmbiguous: false,
};

export function usePasswordGenerator() {
  const [options, setOptions] = useState<PasswordOptions>(DEFAULT_OPTIONS);
  const [password, setPassword] = useState("");
  const [history, setHistory] = useState<string[]>([]);

  const generate = useCallback(() => {
    const pw = generatePassword(options);
    if (pw) {
      setPassword(pw);
      setHistory((prev) => [pw, ...prev].slice(0, 10));
    }
  }, [options]);

  const generateMultiple = useCallback(
    (count: number) => {
      const passwords: string[] = [];
      for (let i = 0; i < count; i++) {
        const pw = generatePassword(options);
        if (pw) passwords.push(pw);
      }
      if (passwords.length > 0) {
        setPassword(passwords[0]);
        setHistory((prev) => [...passwords, ...prev].slice(0, 10));
      }
      return passwords;
    },
    [options]
  );

  const strength = evaluateStrength(password, options);

  const updateOption = useCallback(
    <K extends keyof PasswordOptions>(key: K, value: PasswordOptions[K]) => {
      setOptions((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  return {
    password,
    options,
    strength,
    history,
    generate,
    generateMultiple,
    updateOption,
    clearHistory,
  };
}
