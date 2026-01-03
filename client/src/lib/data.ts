export interface Etymology {
  prefix?: string;
  root?: string;
  suffix?: string;
  explanation: string;
}

export interface WordData {
  meaning: string;
  noun: string;
  adjective: string;
  example: string;
  level: "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
  etymology?: Etymology;
}

export interface HistoryRecord {
  date: string;
  isCorrect: boolean;
  type: string; // "quiz" | "study"
}

export interface WordProgress {
  word: string;
  firstAttemptDate?: string;
  stabilityScore: number; // 0 to 100
  recentSuccessRate: number; // percentage
  history: HistoryRecord[];
  userNotes: string;
}

export type WordDatabase = Record<string, WordData>;

export const WORD_DATABASE: WordDatabase = {
    // A1 - Beginner
    "apple": { "meaning": "リンゴ", "noun": "apple", "adjective": "-", "example": "I ate an apple for breakfast.", "level": "A1" },
    "happy": { "meaning": "幸せな", "noun": "happiness", "adjective": "happy", "example": "She looks very happy today.", "level": "A1" },
    "school": { "meaning": "学校", "noun": "school", "adjective": "scholastic", "example": "I go to school by bus.", "level": "A1" },
    
    // B2 - Upper Intermediate
    "unlimited": {
      "meaning": "無制限の",
      "noun": "limit",
      "adjective": "unlimited",
      "example": "We have unlimited potential.",
      "level": "B2",
      "etymology": {
        "prefix": "un-（不、無）",
        "root": "limit（制限）",
        "suffix": "-ed（状態を表す）",
        "explanation": "「制限(limit)」が「ない(un-)」「状態(-ed)」を組み合わせて、際限のない様子を表します。"
      }
    },
    "reconstruct": {
      "meaning": "再建する",
      "noun": "reconstruction",
      "adjective": "reconstructive",
      "example": "The city was reconstructed after the war.",
      "level": "B2",
      "etymology": {
        "prefix": "re-（再び）",
        "root": "con-（共に） + struct（積み上げる）",
        "explanation": "「共に積み上げる(construct)」を「再び(re-)」行うことで、壊れたものを立て直す意味になります。"
      }
    },
    // ... 他の単語も同様に拡張可能
};

// --- Storage Logic ---
const STORAGE_KEY = "lexicon_my_wordbook";
const USER_WORDS_KEY = "lexicon_user_words_data";
const PROGRESS_KEY = "lexicon_word_progress";

export const getMyWords = (): string[] => {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const getUserWordData = (): Record<string, WordData> => {
  if (typeof window === "undefined") return {};
  const stored = localStorage.getItem(USER_WORDS_KEY);
  return stored ? JSON.parse(stored) : {};
}

export const getWordProgress = (): Record<string, WordProgress> => {
  if (typeof window === "undefined") return {};
  const stored = localStorage.getItem(PROGRESS_KEY);
  return stored ? JSON.parse(stored) : {};
}

export const updateWordProgress = (word: string, isCorrect: boolean) => {
  const progress = getWordProgress();
  const record = progress[word] || {
    word,
    stabilityScore: 0,
    recentSuccessRate: 0,
    history: [],
    userNotes: ""
  };

  if (!record.firstAttemptDate) record.firstAttemptDate = new Date().toISOString();
  
  record.history.push({
    date: new Date().toISOString(),
    isCorrect,
    type: "quiz"
  });

  // Simple calculation for stability and success rate
  const recentHistory = record.history.slice(-10);
  const correctCount = recentHistory.filter(h => h.isCorrect).length;
  record.recentSuccessRate = (correctCount / recentHistory.length) * 100;
  record.stabilityScore = Math.min(100, record.history.length * 10); 

  progress[word] = record;
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

export const updateWordNotes = (word: string, notes: string) => {
  const progress = getWordProgress();
  if (!progress[word]) {
    progress[word] = {
      word,
      stabilityScore: 0,
      recentSuccessRate: 0,
      history: [],
      userNotes: notes
    };
  } else {
    progress[word].userNotes = notes;
  }
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

export const getAllWords = (): WordDatabase => {
  const userWords = getUserWordData();
  return { ...WORD_DATABASE, ...userWords };
}

export const addToMyWords = (word: string, data?: WordData) => {
  const words = getMyWords();
  if (!words.includes(word)) {
    words.push(word);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(words));
  }
  
  if (data) {
     const userWords = getUserWordData();
     userWords[word] = data;
     localStorage.setItem(USER_WORDS_KEY, JSON.stringify(userWords));
  }
};
