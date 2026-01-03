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
    "book": { "meaning": "本", "noun": "book", "adjective": "-", "example": "I am reading a book.", "level": "A1" },
    "water": { "meaning": "水", "noun": "water", "adjective": "-", "example": "Can I have some water?", "level": "A1" },
    "family": { "meaning": "家族", "noun": "family", "adjective": "familiar", "example": "I love my family.", "level": "A1" },
    "house": { "meaning": "家", "noun": "house", "adjective": "-", "example": "This is my house.", "level": "A1" },
    "car": { "meaning": "車", "noun": "car", "adjective": "-", "example": "He drives a red car.", "level": "A1" },
    
    // A2 - Elementary
    "achieve": { "meaning": "達成する", "noun": "achievement", "adjective": "achievable", "example": "She achieved her goal.", "level": "A2" },
    "behavior": { "meaning": "振る舞い、行動", "noun": "behavior", "adjective": "behavioral", "example": "His behavior was strange.", "level": "A2" },
    "crowd": { "meaning": "群衆", "noun": "crowd", "adjective": "crowded", "example": "A large crowd gathered.", "level": "A2" },
    "destroy": { "meaning": "破壊する", "noun": "destruction", "adjective": "destructive", "example": "The fire destroyed the house.", "level": "A2" },
    "energy": { "meaning": "エネルギー", "noun": "energy", "adjective": "energetic", "example": "I don't have enough energy.", "level": "A2" },
    "journey": { "meaning": "旅行、旅", "noun": "journey", "adjective": "-", "example": "It was a long journey.", "level": "A2" },
    "nature": { "meaning": "自然", "noun": "nature", "adjective": "natural", "example": "We should protect nature.", "level": "A2" },
    "opinion": { "meaning": "意見", "noun": "opinion", "adjective": "opinionated", "example": "What is your opinion?", "level": "A2" },
    "patient": { "meaning": "忍耐強い、患者", "noun": "patience", "adjective": "patient", "example": "Please be patient.", "level": "A2" },
    "reason": { "meaning": "理由", "noun": "reason", "adjective": "reasonable", "example": "Give me one reason.", "level": "A2" },

    // B1 - Intermediate
    "access": { "meaning": "接近、利用", "noun": "access", "adjective": "accessible", "example": "Do you have access to the internet?", "level": "B1" },
    "candidate": { "meaning": "候補者", "noun": "candidate", "adjective": "-", "example": "He is a candidate for the job.", "level": "B1" },
    "decade": { "meaning": "10年間", "noun": "decade", "adjective": "-", "example": "Prices have risen over the last decade.", "level": "B1" },
    "efficient": { "meaning": "効率的な", "noun": "efficiency", "adjective": "efficient", "example": "This method is very efficient.", "level": "B1" },
    "feature": { "meaning": "特徴", "noun": "feature", "adjective": "-", "example": "This phone has many new features.", "level": "B1" },
    "global": { "meaning": "世界的な", "noun": "globe", "adjective": "global", "example": "Global warming is a serious issue.", "level": "B1" },
    "impact": { "meaning": "影響", "noun": "impact", "adjective": "-", "example": "The news had a big impact.", "level": "B1" },
    "knowledge": { "meaning": "知識", "noun": "knowledge", "adjective": "knowledgeable", "example": "She has a lot of knowledge.", "level": "B1" },
    "limit": { "meaning": "制限", "noun": "limit", "adjective": "limited", "example": "There is a time limit.", "level": "B1" },
    "mention": { "meaning": "〜に言及する", "noun": "mention", "adjective": "-", "example": "He didn't mention it.", "level": "B1" },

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
    "efficient": {"meaning": "効率的な", "noun": "efficiency", "adjective": "efficient", "example": "He is an efficient worker.", "level": "B2"},
    "emerge": {"meaning": "現れる、浮上する", "noun": "emergence", "adjective": "emergent", "example": "The sun emerged from behind the clouds.", "level": "B2"},
    "enormous": {"meaning": "巨大な", "noun": "enormity", "adjective": "enormous", "example": "The project requires an enormous amount of money.", "level": "B2"},
    "entirely": {"meaning": "完全に", "noun": "entirety", "adjective": "entire", "example": "I entirely agree with you.", "level": "B2"},
    "era": {"meaning": "時代", "noun": "era", "adjective": "-", "example": "We live in a new era of technology.", "level": "B2"},
    "establish": {"meaning": "確立する、設立する", "noun": "establishment", "adjective": "established", "example": "The company was established in 1990.", "level": "B2"},
    "estimate": {"meaning": "見積もる", "noun": "estimate", "adjective": "estimated", "example": "We estimated the cost at $500.", "level": "B2"},
    "evident": {"meaning": "明白な", "noun": "evidence", "adjective": "evident", "example": "It was evident that he was tired.", "level": "B2"},
    "evolve": {"meaning": "進化する", "noun": "evolution", "adjective": "evolutionary", "example": "The plan evolved over time.", "level": "B2"},
    "exceed": {"meaning": "超える", "noun": "excess", "adjective": "excessive", "example": "Do not exceed the speed limit.", "level": "B2"},
    "expand": {"meaning": "拡大する", "noun": "expansion", "adjective": "expansive", "example": "The universe is constantly expanding.", "level": "B2"},
    "explore": {"meaning": "探検する、探求する", "noun": "exploration", "adjective": "exploratory", "example": "They explored the cave.", "level": "B2"},
    "extensive": {"meaning": "広範囲にわたる", "noun": "extension", "adjective": "extensive", "example": "The house has an extensive garden.", "level": "B2"},
    "facilitate": {"meaning": "促進する", "noun": "facilitation", "adjective": "-", "example": "Computers facilitate our work.", "level": "B2"},
    "feasible": {"meaning": "実行可能な", "noun": "feasibility", "adjective": "feasible", "example": "The plan is not economically feasible.", "level": "B2"},
    "fluctuate": {"meaning": "変動する", "noun": "fluctuation", "adjective": "-", "example": "Vegetable prices fluctuate with the season.", "level": "B2"},
    "fundamental": {"meaning": "基本的な", "noun": "fundamental", "adjective": "fundamental", "example": "Freedom of speech is a fundamental right.", "level": "B2"},
    "generate": {"meaning": "生み出す、発生させる", "noun": "generation", "adjective": "generative", "example": "The dam generates electricity.", "level": "B2"},
    "guarantee": {"meaning": "保証する", "noun": "guarantee", "adjective": "guaranteed", "example": "I guarantee this product works.", "level": "B2"},
    "impact_b2": { "meaning": "影響、衝撃", "noun": "impact", "adjective": "-", "example": "The internet has a huge impact on society.", "level": "B2" },
    "implement": {"meaning": "実行する", "noun": "implementation", "adjective": "-", "example": "We need to implement the new rules.", "level": "B2"},
    "indicate": {"meaning": "示す", "noun": "indication", "adjective": "indicative", "example": "The sign indicates the way to the station.", "level": "B2"},
    "individual": {"meaning": "個々の", "noun": "individual", "adjective": "individual", "example": "Each individual has different needs.", "level": "B2"},
    "inevitable": {"meaning": "避けられない", "noun": "inevitability", "adjective": "inevitable", "example": "Change is inevitable.", "level": "B2"},
    "infrastructure": {"meaning": "インフラ、基盤", "noun": "infrastructure", "adjective": "-", "example": "The city needs better infrastructure.", "level": "B2"},
    "initial": {"meaning": "最初の", "noun": "initial", "adjective": "initial", "example": "My initial reaction was surprise.", "level": "B2"},
    "innovative": {"meaning": "革新的な", "noun": "innovation", "adjective": "innovative", "example": "This is an innovative design.", "level": "B2"},
    "insight": {"meaning": "洞察", "noun": "insight", "adjective": "insightful", "example": "He has deep insight into human nature.", "level": "B2"},
    "integrate": {"meaning": "統合する", "noun": "integration", "adjective": "integrated", "example": "We need to integrate the new software.", "level": "B2"},
    "interpret": {"meaning": "解釈する", "noun": "interpretation", "adjective": "interpretive", "example": "How do you interpret this poem?", "level": "B2"},
    "investigate": {"meaning": "調査する", "noun": "investigation", "adjective": "investigative", "example": "Police are investigating the crime.", "level": "B2"},
    "justify": {"meaning": "正当化する", "noun": "justification", "adjective": "justifiable", "example": "You cannot justify your rude behavior.", "level": "B2"},
    "manipulate": {"meaning": "操作する", "noun": "manipulation", "adjective": "manipulative", "example": "He knows how to manipulate people.", "level": "B2"},
    "massive": {"meaning": "巨大な", "noun": "mass", "adjective": "massive", "example": "A massive rock blocked the road.", "level": "B2"},
    "merely": {"meaning": "単に", "noun": "-", "adjective": "mere", "example": "I was merely joking.", "level": "B2"},
    "modify": {"meaning": "修正する", "noun": "modification", "adjective": "modified", "example": "We modified the design slightly.", "level": "B2"},
    "monitor": {"meaning": "監視する", "noun": "monitor", "adjective": "-", "example": "Doctors monitored the patient's condition.", "level": "B2"},
    "notion": {"meaning": "概念、考え", "noun": "notion", "adjective": "-", "example": "He has a vague notion of what to do.", "level": "B2"},
    "objective": {"meaning": "客観的な、目的", "noun": "objective", "adjective": "objective", "example": "We need an objective opinion.", "level": "B2"},
    "obtain": {"meaning": "得る", "noun": "-", "adjective": "obtainable", "example": "Where can I obtain a ticket?", "level": "B2"},
    "participate": {"meaning": "参加する", "noun": "participation", "adjective": "participatory", "example": "Everyone should participate in the event.", "level": "B2"},
    "perceive": {"meaning": "知覚する", "noun": "perception", "adjective": "perceptive", "example": "I perceived a change in his attitude.", "level": "B2"},
    "potential": {"meaning": "潜在的な、可能性", "noun": "potential", "adjective": "potential", "example": "She has great potential as a singer.", "level": "B2"},
    "predict": {"meaning": "予測する", "noun": "prediction", "adjective": "predictable", "example": "It is hard to predict the weather.", "level": "B2"},
    "preliminary": {"meaning": "予備の、準備の", "noun": "-", "adjective": "preliminary", "example": "These are preliminary results.", "level": "B2"},
    "prioritize": {"meaning": "優先する", "noun": "priority", "adjective": "-", "example": "You must prioritize your tasks.", "level": "B2"},
    "process": {"meaning": "処理する、過程", "noun": "process", "adjective": "-", "example": "Learning a language is a slow process.", "level": "B2"},
    "profound": {"meaning": "深い、心からの", "noun": "profundity", "adjective": "profound", "example": "The book had a profound effect on me.", "level": "B2"},
    "promote": {"meaning": "促進する", "noun": "promotion", "adjective": "promotional", "example": "The campaign aims to promote health.", "level": "B2"},
    "proportion": {"meaning": "割合、比率", "noun": "proportion", "adjective": "proportional", "example": "The proportion of women in the workforce is increasing.", "level": "B2"},
    "propose": {"meaning": "提案する", "noun": "proposal", "adjective": "-", "example": "I propose we take a break.", "level": "B2"},
    "pursue": {"meaning": "追跡する、追求する", "noun": "pursuit", "adjective": "-", "example": "She wants to pursue a career in medicine.", "level": "B2"},
    "recognize": {"meaning": "認識する", "noun": "recognition", "adjective": "recognizable", "example": "I didn't recognize him at first.", "level": "B2"},
    "regulate": {"meaning": "規制する", "noun": "regulation", "adjective": "regulatory", "example": "Laws regulate our society.", "level": "B2"},
    "reinforce": {"meaning": "強化する", "noun": "reinforcement", "adjective": "-", "example": "We need to reinforce the bridge.", "level": "B2"},
    "relevant": {"meaning": "関連した、適切な", "noun": "relevance", "adjective": "relevant", "example": "Please include all relevant details.", "level": "B2"},
    "reliable": {"meaning": "信頼できる", "noun": "reliability", "adjective": "reliable", "example": "He is a reliable friend.", "level": "B2"},
    "represent": {"meaning": "代表する、表す", "noun": "representation", "adjective": "representative", "example": "The flag represents the country.", "level": "B2"},
    "resolve": {"meaning": "解決する", "noun": "resolution", "adjective": "-", "example": "We resolved the conflict peacefully.", "level": "B2"},
    "restrict": {"meaning": "制限する", "noun": "restriction", "adjective": "restrictive", "example": "Access to this area is restricted.", "level": "B2"},
    "reveal": {"meaning": "明らかにする", "noun": "revelation", "adjective": "revealing", "example": "The investigation revealed the truth.", "level": "B2"},
    "sequence": {"meaning": "連続、順序", "noun": "sequence", "adjective": "sequential", "example": "The events occurred in a sequence.", "level": "B2"},
    "significant": {"meaning": "重要な", "noun": "significance", "adjective": "significant", "example": "This is a significant discovery.", "level": "B2"},
    "sophisticated": {"meaning": "洗練された、精巧な", "noun": "sophistication", "adjective": "sophisticated", "example": "Modern computers are very sophisticated.", "level": "B2"},
    "subsequent": {"meaning": "その後の", "noun": "-", "adjective": "subsequent", "example": "Subsequent events proved him wrong.", "level": "B2"},
    "substance": {"meaning": "物質、本質", "noun": "substance", "adjective": "substantial", "example": "Water is a liquid substance.", "level": "B2"},
    "sufficient": {"meaning": "十分な", "noun": "sufficiency", "adjective": "sufficient", "example": "We have sufficient food for everyone.", "level": "B2"},
    "sustain": {"meaning": "維持する", "noun": "sustainability", "adjective": "sustainable", "example": "Can you sustain this pace?", "level": "B2"},
    "tendency": {"meaning": "傾向", "noun": "tendency", "adjective": "-", "example": "He has a tendency to be late.", "level": "B2"},
    "transform": {"meaning": "変形させる", "noun": "transformation", "adjective": "-", "example": "The caterpillar transformed into a butterfly.", "level": "B2"},
    "ultimate": {"meaning": "究極の", "noun": "-", "adjective": "ultimate", "example": "Our ultimate goal is peace.", "level": "B2"},
    "undergo": {"meaning": "経験する", "noun": "-", "adjective": "-", "example": "The company is undergoing major changes.", "level": "B2"},
    "utilize": {"meaning": "利用する", "noun": "utility", "adjective": "-", "example": "We must utilize all available resources.", "level": "B2"},
    "valid": {"meaning": "有効な", "noun": "validity", "adjective": "valid", "example": "This ticket is valid for one week.", "level": "B2"},
    "widespread": {"meaning": "広範囲にわたる", "noun": "-", "adjective": "widespread", "example": "There is widespread support for the plan.", "level": "B2"},
    
    // C1 - Advanced
    "advocate": { "meaning": "提唱する、支持者", "noun": "advocate", "adjective": "advocacy", "example": "He advocates for human rights.", "level": "C1" },
    "bias": { "meaning": "偏見", "noun": "bias", "adjective": "biased", "example": "We must avoid bias in our reporting.", "level": "C1" },
    "coherent": { "meaning": "一貫した", "noun": "coherence", "adjective": "coherent", "example": "She gave a coherent explanation.", "level": "C1" },
    "deficit": { "meaning": "赤字、不足", "noun": "deficit", "adjective": "-", "example": "The trade deficit is increasing.", "level": "C1" },
    "empirical": { "meaning": "経験的な、実証的な", "noun": "empiricism", "adjective": "empirical", "example": "We need empirical evidence.", "level": "C1" },
    "facilitate_c1": { "meaning": "容易にする、促進する", "noun": "facilitation", "adjective": "facile", "example": "The new rules facilitate the process.", "level": "C1" },
    "hierarchy": { "meaning": "階層、階級制", "noun": "hierarchy", "adjective": "hierarchical", "example": "There is a clear hierarchy.", "level": "C1" },
    "inevitable_c1": { "meaning": "避けられない", "noun": "inevitability", "adjective": "inevitable", "example": "Conflict is inevitable.", "level": "C1" },
    "legitimate": { "meaning": "合法的な、正当な", "noun": "legitimacy", "adjective": "legitimate", "example": "It is a legitimate concern.", "level": "C1" },
    "marginal": { "meaning": "わずかな、余白の", "noun": "margin", "adjective": "marginal", "example": "There was only a marginal improvement.", "level": "C1" },
    
    // C2 - Proficiency
    "ambiguity": { "meaning": "曖昧さ", "noun": "ambiguity", "adjective": "ambiguous", "example": "There is some ambiguity in the law.", "level": "C2" },
    "deteriorate": { "meaning": "悪化する", "noun": "deterioration", "adjective": "-", "example": "His health deteriorated rapidly.", "level": "C2" },
    "intrinsic": { "meaning": "固有の、本質的な", "noun": "-", "adjective": "intrinsic", "example": "Math has intrinsic interest for him.", "level": "C2" },
    "nuance": { "meaning": "微妙な差異", "noun": "nuance", "adjective": "nuanced", "example": "He understood the nuances of the argument.", "level": "C2" },
    "scrutiny": { "meaning": "綿密な検査", "noun": "scrutiny", "adjective": "scrutinize", "example": "The plan came under close scrutiny.", "level": "C2" },
    "anomaly": { "meaning": "異常、例外", "noun": "anomaly", "adjective": "anomalous", "example": "It was an anomaly in the data.", "level": "C2" },
    "benevolent": { "meaning": "慈悲深い", "noun": "benevolence", "adjective": "benevolent", "example": "A benevolent ruler.", "level": "C2" },
    "cacophony": { "meaning": "不協和音", "noun": "cacophony", "adjective": "cacophonous", "example": "A cacophony of voices.", "level": "C2" },
    "disparate": { "meaning": "異質な", "noun": "disparity", "adjective": "disparate", "example": "Disparate cultures.", "level": "C2" },
    "eclectic": { "meaning": "折衷的な", "noun": "-", "adjective": "eclectic", "example": "An eclectic mix of styles.", "level": "C2" },
};

const STORAGE_KEY = "lexicon_my_wordbook";
const USER_WORDS_KEY = "lexicon_user_words_data";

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

export const mockFetchWordDetails = async (word: string): Promise<WordData> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (WORD_DATABASE[word.toLowerCase()]) {
        resolve(WORD_DATABASE[word.toLowerCase()]);
        return;
      }

      resolve({
        meaning: "（自動取得された意味）",
        noun: word,
        adjective: `${word}al`,
        example: `This is an auto-generated example sentence for ${word}.`,
        level: "B1"
      });
    }, 800);
  });
};
