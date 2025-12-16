// ... (previous static data remains the same)

export interface WordData {
  meaning: string;
  noun: string;
  adjective: string;
  example: string;
  level: "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
}

export type WordDatabase = Record<string, WordData>;

export const WORD_DATABASE: WordDatabase = {
    // A1 - Beginner
    "apple": { "meaning": "リンゴ", "noun": "apple", "adjective": "-", "example": "I ate an apple for breakfast.", "level": "A1" },
    "happy": { "meaning": "幸せな", "noun": "happiness", "adjective": "happy", "example": "She looks very happy today.", "level": "A1" },
    "school": { "meaning": "学校", "noun": "school", "adjective": "scholastic", "example": "I go to school by bus.", "level": "A1" },
    "time": { "meaning": "時間", "noun": "time", "adjective": "timely", "example": "What time is it?", "level": "A1" },
    "friend": { "meaning": "友達", "noun": "friend", "adjective": "friendly", "example": "He is my best friend.", "level": "A1" },
    
    // A2 - Elementary
    "achieve": { "meaning": "達成する", "noun": "achievement", "adjective": "achievable", "example": "She achieved her goal.", "level": "A2" },
    "behavior": { "meaning": "振る舞い、行動", "noun": "behavior", "adjective": "behavioral", "example": "His behavior was strange.", "level": "A2" },
    "crowd": { "meaning": "群衆", "noun": "crowd", "adjective": "crowded", "example": "A large crowd gathered.", "level": "A2" },
    "destroy": { "meaning": "破壊する", "noun": "destruction", "adjective": "destructive", "example": "The fire destroyed the house.", "level": "A2" },
    "energy": { "meaning": "エネルギー", "noun": "energy", "adjective": "energetic", "example": "I don't have enough energy.", "level": "A2" },

    // B1 - Intermediate
    "access": { "meaning": "接近、利用", "noun": "access", "adjective": "accessible", "example": "Do you have access to the internet?", "level": "B1" },
    "candidate": { "meaning": "候補者", "noun": "candidate", "adjective": "-", "example": "He is a candidate for the job.", "level": "B1" },
    "decade": { "meaning": "10年間", "noun": "decade", "adjective": "-", "example": "Prices have risen over the last decade.", "level": "B1" },
    "efficient": { "meaning": "効率的な", "noun": "efficiency", "adjective": "efficient", "example": "This method is very efficient.", "level": "B1" },
    "feature": { "meaning": "特徴", "noun": "feature", "adjective": "-", "example": "This phone has many new features.", "level": "B1" },

    // B2 - Upper Intermediate (Original Set)
    "abundant": {"meaning": "豊富な、有り余る", "noun": "abundance", "adjective": "abundant", "example": "Fish are abundant in this lake.", "level": "B2"},
    "accomplish": {"meaning": "成し遂げる", "noun": "accomplishment", "adjective": "accomplished", "example": "He accomplished his goal.", "level": "B2"},
    "adapt": {"meaning": "適応する", "noun": "adaptation", "adjective": "adaptable", "example": "She adapted quickly to the new school.", "level": "B2"},
    "adequate": {"meaning": "十分な、適切な", "noun": "adequacy", "adjective": "adequate", "example": "The food supply is adequate for now.", "level": "B2"},
    "apparent": {"meaning": "明白な、見かけ上の", "noun": "-", "adjective": "apparent", "example": "It became apparent that she was right.", "level": "B2"},
    "approach": {"meaning": "接近する、取り組む", "noun": "approach", "adjective": "approachable", "example": "We need a new approach to the problem.", "level": "B2"},
    "acquire": {"meaning": "習得する、獲得する", "noun": "acquisition", "adjective": "acquired", "example": "She acquired a knowledge of French.", "level": "B2"},
    "attribute": {"meaning": "〜のせいにする、属性", "noun": "attribute", "adjective": "attributable", "example": "He attributes his success to hard work.", "level": "B2"},
    "beneficial": {"meaning": "有益な、ためになる", "noun": "benefit", "adjective": "beneficial", "example": "Exercise is beneficial to health.", "level": "B2"},
    "capture": {"meaning": "捕らえる、獲得する", "noun": "capture", "adjective": "captured", "example": "The police captured the thief.", "level": "B2"},
    "commence": {"meaning": "始まる、開始する", "noun": "commencement", "adjective": "-", "example": "The meeting will commence at noon.", "level": "B2"},
    "component": {"meaning": "構成要素、部品", "noun": "component", "adjective": "-", "example": "Trust is a key component of any relationship.", "level": "B2"},
    "comprehensive": {"meaning": "包括的な、広範囲にわたる", "noun": "comprehension", "adjective": "comprehensive", "example": "They conducted a comprehensive study.", "level": "B2"},
    "confirm": {"meaning": "確認する、裏付ける", "noun": "confirmation", "adjective": "confirmed", "example": "Please confirm your reservation.", "level": "B2"},
    "consequence": {"meaning": "結果、影響", "noun": "consequence", "adjective": "consequent", "example": "He faced the consequences of his actions.", "level": "B2"},
    "considerable": {"meaning": "かなりの、相当な", "noun": "-", "adjective": "considerable", "example": "A considerable amount of time was lost.", "level": "B2"},
    "constitute": {"meaning": "構成する", "noun": "constitution", "adjective": "constitutional", "example": "Twelve months constitute a year.", "level": "B2"},
    "consume": {"meaning": "消費する", "noun": "consumption", "adjective": "consumable", "example": "This car consumes a lot of fuel.", "level": "B2"},
    "contribute": {"meaning": "貢献する", "noun": "contribution", "adjective": "contributory", "example": "She contributed to the project's success.", "level": "B2"},
    "crucial": {"meaning": "決定的な、非常に重要な", "noun": "-", "adjective": "crucial", "example": "Timing is crucial in this game.", "level": "B2"},
    "decline": {"meaning": "減少する、衰退する", "noun": "decline", "adjective": "-", "example": "The company's profits declined last year.", "level": "B2"},
    "demonstrate": {"meaning": "証明する、実演する", "noun": "demonstration", "adjective": "demonstrative", "example": "The experiment demonstrates the theory.", "level": "B2"},
    "deposit": {"meaning": "預金する、堆積させる", "noun": "deposit", "adjective": "-", "example": "I deposited money in the bank.", "level": "B2"},
    "derive": {"meaning": "引き出す、由来する", "noun": "derivation", "adjective": "derivative", "example": "Many English words are derived from Latin.", "level": "B2"},
    "dimension": {"meaning": "次元、側面", "noun": "dimension", "adjective": "dimensional", "example": "We must consider the social dimension.", "level": "B2"},
    "disposal": {"meaning": "処分、廃棄", "noun": "disposal", "adjective": "disposable", "example": "The waste disposal system is efficient.", "level": "B2"},
    "distinguish": {"meaning": "見分ける、区別する", "noun": "distinction", "adjective": "distinguishable", "example": "It's hard to distinguish the twins.", "level": "B2"},
    "diversity": {"meaning": "多様性", "noun": "diversity", "adjective": "diverse", "example": "Cultural diversity is important.", "level": "B2"},
    "dramatic": {"meaning": "劇的な、目覚ましい", "noun": "drama", "adjective": "dramatic", "example": "There was a dramatic change in weather.", "level": "B2"},
    "effective": {"meaning": "効果的な", "noun": "effect", "adjective": "effective", "example": "The medicine was very effective.", "level": "B2"},
    
    // C1 - Advanced
    "advocate": { "meaning": "提唱する、支持者", "noun": "advocate", "adjective": "advocacy", "example": "He advocates for human rights.", "level": "C1" },
    "bias": { "meaning": "偏見", "noun": "bias", "adjective": "biased", "example": "We must avoid bias in our reporting.", "level": "C1" },
    "coherent": { "meaning": "一貫した", "noun": "coherence", "adjective": "coherent", "example": "She gave a coherent explanation.", "level": "C1" },
    "deficit": { "meaning": "赤字、不足", "noun": "deficit", "adjective": "-", "example": "The trade deficit is increasing.", "level": "C1" },
    "empirical": { "meaning": "経験的な、実証的な", "noun": "empiricism", "adjective": "empirical", "example": "We need empirical evidence.", "level": "C1" },
    
    // C2 - Proficiency
    "ambiguity": { "meaning": "曖昧さ", "noun": "ambiguity", "adjective": "ambiguous", "example": "There is some ambiguity in the law.", "level": "C2" },
    "deteriorate": { "meaning": "悪化する", "noun": "deterioration", "adjective": "-", "example": "His health deteriorated rapidly.", "level": "C2" },
    "intrinsic": { "meaning": "固有の、本質的な", "noun": "-", "adjective": "intrinsic", "example": "Math has intrinsic interest for him.", "level": "C2" },
    "nuance": { "meaning": "微妙な差異", "noun": "nuance", "adjective": "nuanced", "example": "He understood the nuances of the argument.", "level": "C2" },
    "scrutiny": { "meaning": "綿密な検査", "noun": "scrutiny", "adjective": "scrutinize", "example": "The plan came under close scrutiny.", "level": "C2" },
};

// --- Mock My Wordbook Storage ---
// In a real app, this would use an API or at least LocalStorage.
// We'll use a simple in-memory store backed by LocalStorage for the prototype.

const STORAGE_KEY = "lexicon_my_wordbook";
const USER_WORDS_KEY = "lexicon_user_words_data";

export const getMyWords = (): string[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const getUserWordData = (): Record<string, WordData> => {
  const stored = localStorage.getItem(USER_WORDS_KEY);
  return stored ? JSON.parse(stored) : {};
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

export const removeFromMyWords = (word: string) => {
  const words = getMyWords();
  const newWords = words.filter(w => w !== word);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newWords));
};

export const isMyWord = (word: string): boolean => {
  return getMyWords().includes(word);
};

// --- Simulated Auto-fill API ---
// This mocks fetching definition for a new word entered by the user.

export const mockFetchWordDetails = async (word: string): Promise<WordData> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // If it exists in our static DB, return it
      if (WORD_DATABASE[word.toLowerCase()]) {
        resolve(WORD_DATABASE[word.toLowerCase()]);
        return;
      }

      // Otherwise, generate a mock definition (Simulating an API response)
      resolve({
        meaning: "（自動取得された意味）",
        noun: word,
        adjective: `${word}al`, // Naive suffix
        example: `This is an auto-generated example sentence for ${word}.`,
        level: "B1" // Default level for unknown words
      });
    }, 800); // Simulate network delay
  });
};
