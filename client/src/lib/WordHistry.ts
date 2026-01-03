export type AnswerResult = "correct" | "incorrect";

export interface WordHistory {
  lastSeenAt: number;
  lastResult: AnswerResult;
}

const STORAGE_KEY = "word-history";

/** 全単語の履歴 */
export function loadWordHistory(): Record<string, WordHistory> {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : {};
}

export function saveWordHistory(
  history: Record<string, WordHistory>
) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

export function updateWordHistory(
  word: string,
  result: AnswerResult
) {
  const history = loadWordHistory();
  history[word] = {
    lastSeenAt: Date.now(),
    lastResult: result,
  };
  saveWordHistory(history);
}
