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
  type: string;
}

export interface WordProgress {
  word: string;
  firstAttemptDate?: string;
  stabilityScore: number;
  recentSuccessRate: number;
  history: HistoryRecord[];
  userNotes: string;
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
    "decade": { "meaning": "10年間", "noun": "decade", "adjective": "-", "example": "Prices have risen over the last decade.", "level": "B1",
      "etymology": { "prefix": "deca-（10）", "explanation": "「10(deca-)」を意味するギリシャ語由来。10年という単位を表します。" }
    },
    "efficient": { "meaning": "効率的な", "noun": "efficiency", "adjective": "efficient", "example": "This method is very efficient.", "level": "B1" },
    "feature": { "meaning": "特徴", "noun": "feature", "adjective": "-", "example": "This phone has many new features.", "level": "B1" },
    "global": { "meaning": "世界的な", "noun": "globe", "adjective": "global", "example": "Global warming is a serious issue.", "level": "B1",
      "etymology": { "root": "glob（球）", "suffix": "-al（〜の性質）", "explanation": "「球(glob)」つまり地球全体に関わる、という意味。地球規模の問題を語るときに使います。" }
    },
    "impact": { "meaning": "影響", "noun": "impact", "adjective": "-", "example": "The news had a big impact.", "level": "B1" },
    "knowledge": { "meaning": "知識", "noun": "knowledge", "adjective": "knowledgeable", "example": "She has a lot of knowledge.", "level": "B1" },
    "limit": { "meaning": "制限", "noun": "limit", "adjective": "limited", "example": "There is a time limit.", "level": "B1" },
    "mention": { "meaning": "〜に言及する", "noun": "mention", "adjective": "-", "example": "He didn't mention it.", "level": "B1" },

    // B2 - Upper Intermediate with Etymology
    "unlimited": {
      "meaning": "無制限の",
      "noun": "limit",
      "adjective": "unlimited",
      "example": "We have unlimited potential.",
      "level": "B2",
      "etymology": {
        "prefix": "un-（否定：〜ない）",
        "root": "limit（制限）",
        "suffix": "-ed（状態）",
        "explanation": "「制限(limit)」が「ない(un-)」状態を表します。だから「無制限の」という意味になります。"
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
        "root": "con（共に）+ struct（積み上げる）",
        "explanation": "「共に積み上げる(construct)」を「再び(re-)」行うこと。壊れたものを立て直す意味になります。"
      }
    },
    "inevitable": {
      "meaning": "避けられない",
      "noun": "inevitability",
      "adjective": "inevitable",
      "example": "Change is inevitable.",
      "level": "B2",
      "etymology": {
        "prefix": "in-（否定：〜ない）",
        "root": "evit（避ける）",
        "suffix": "-able（できる）",
        "explanation": "「避ける(evit)」ことが「できない(in- + -able)」という構造。だから「避けられない」になります。"
      }
    },
    "incredible": {
      "meaning": "信じられない、驚くべき",
      "noun": "incredibility",
      "adjective": "incredible",
      "example": "The view was incredible.",
      "level": "B2",
      "etymology": {
        "prefix": "in-（否定：〜ない）",
        "root": "cred（信じる）",
        "suffix": "-ible（できる）",
        "explanation": "「信じる(cred)」ことが「できない(in- + -ible)」ほど驚くべき、という意味です。"
      }
    },
    "uncomfortable": {
      "meaning": "不快な、居心地の悪い",
      "noun": "discomfort",
      "adjective": "uncomfortable",
      "example": "The chair was uncomfortable.",
      "level": "B2",
      "etymology": {
        "prefix": "un-（否定：〜ない）",
        "root": "comfort（快適）",
        "suffix": "-able（できる）",
        "explanation": "「快適(comfort)」が「ない(un-)」状態。快適さを感じられない、つまり不快なという意味です。"
      }
    },
    "independent": {
      "meaning": "独立した、自立した",
      "noun": "independence",
      "adjective": "independent",
      "example": "She became financially independent.",
      "level": "B2",
      "etymology": {
        "prefix": "in-（否定：〜ない）",
        "root": "depend（頼る）",
        "suffix": "-ent（〜する人/もの）",
        "explanation": "「頼る(depend)」ことを「しない(in-)」こと。他に依存しない自立した状態を表します。"
      }
    },
    "predict": {
      "meaning": "予測する",
      "noun": "prediction",
      "adjective": "predictable",
      "example": "It is hard to predict the weather.",
      "level": "B2",
      "etymology": {
        "prefix": "pre-（前もって）",
        "root": "dict（言う）",
        "explanation": "「前もって(pre-)」「言う(dict)」こと。未来のことを事前に言い当てる、つまり予測するという意味です。"
      }
    },
    "export": {
      "meaning": "輸出する",
      "noun": "export",
      "adjective": "-",
      "example": "Japan exports many cars.",
      "level": "B2",
      "etymology": {
        "prefix": "ex-（外へ）",
        "root": "port（運ぶ）",
        "explanation": "「外へ(ex-)」「運ぶ(port)」こと。国外に製品を運び出すのが輸出です。⇔ import（中へ運ぶ＝輸入）"
      }
    },
    "import": {
      "meaning": "輸入する",
      "noun": "import",
      "adjective": "-",
      "example": "We import oil from abroad.",
      "level": "B2",
      "etymology": {
        "prefix": "im-（中へ）",
        "root": "port（運ぶ）",
        "explanation": "「中へ(im-)」「運ぶ(port)」こと。外国から製品を運び入れるのが輸入です。⇔ export（外へ運ぶ＝輸出）"
      }
    },
    "transport": {
      "meaning": "輸送する",
      "noun": "transportation",
      "adjective": "-",
      "example": "Goods are transported by truck.",
      "level": "B2",
      "etymology": {
        "prefix": "trans-（向こうへ、横切って）",
        "root": "port（運ぶ）",
        "explanation": "「向こうへ(trans-)」「運ぶ(port)」こと。ある場所から別の場所へ移動させることを意味します。"
      }
    },
    "discover": {
      "meaning": "発見する",
      "noun": "discovery",
      "adjective": "-",
      "example": "Columbus discovered America.",
      "level": "B2",
      "etymology": {
        "prefix": "dis-（離れて、除去）",
        "root": "cover（覆う）",
        "explanation": "「覆い(cover)」を「取り除く(dis-)」こと。隠れていたものが明らかになる＝発見するという意味です。"
      }
    },
    "encourage": {
      "meaning": "励ます、勇気づける",
      "noun": "encouragement",
      "adjective": "encouraging",
      "example": "Teachers should encourage students.",
      "level": "B2",
      "etymology": {
        "prefix": "en-（〜にする）",
        "root": "courage（勇気）",
        "explanation": "「勇気(courage)」を「与える(en-)」こと。誰かに勇気を持たせる＝励ますという意味になります。"
      }
    },
    "enlarge": {
      "meaning": "拡大する、大きくする",
      "noun": "enlargement",
      "adjective": "-",
      "example": "We need to enlarge the photo.",
      "level": "B2",
      "etymology": {
        "prefix": "en-（〜にする）",
        "root": "large（大きい）",
        "explanation": "「大きい(large)」状態「にする(en-)」こと。サイズを大きくすることを意味します。"
      }
    },
    "disagree": {
      "meaning": "同意しない、反対する",
      "noun": "disagreement",
      "adjective": "-",
      "example": "I disagree with your opinion.",
      "level": "B2",
      "etymology": {
        "prefix": "dis-（否定：〜ない）",
        "root": "agree（同意する）",
        "explanation": "「同意する(agree)」ことを「しない(dis-)」こと。意見が合わない状態を表します。"
      }
    },
    "disappear": {
      "meaning": "消える、見えなくなる",
      "noun": "disappearance",
      "adjective": "-",
      "example": "The sun disappeared behind the clouds.",
      "level": "B2",
      "etymology": {
        "prefix": "dis-（否定：〜ない）",
        "root": "appear（現れる）",
        "explanation": "「現れる(appear)」ことの逆。見えていたものが見えなくなる＝消えるという意味です。"
      }
    },
    "misunderstand": {
      "meaning": "誤解する",
      "noun": "misunderstanding",
      "adjective": "-",
      "example": "I think you misunderstood me.",
      "level": "B2",
      "etymology": {
        "prefix": "mis-（誤って、悪く）",
        "root": "understand（理解する）",
        "explanation": "「誤って(mis-)」「理解する(understand)」こと。正しく理解できていない状態を表します。"
      }
    },
    "international": {
      "meaning": "国際的な",
      "noun": "-",
      "adjective": "international",
      "example": "This is an international issue.",
      "level": "B2",
      "etymology": {
        "prefix": "inter-（〜の間の）",
        "root": "nation（国）",
        "suffix": "-al（〜の性質）",
        "explanation": "「国(nation)」と「国の間(inter-)」に関わること。複数の国にまたがる問題や関係を表します。"
      }
    },
    "interact": {
      "meaning": "相互に作用する、交流する",
      "noun": "interaction",
      "adjective": "interactive",
      "example": "The chemicals interact with each other.",
      "level": "B2",
      "etymology": {
        "prefix": "inter-（〜の間の）",
        "root": "act（行動する）",
        "explanation": "お互いの「間で(inter-)」「行動する(act)」こと。双方向のやり取りや影響し合うことを意味します。"
      }
    },
    "overcome": {
      "meaning": "克服する、打ち勝つ",
      "noun": "-",
      "adjective": "-",
      "example": "She overcame many difficulties.",
      "level": "B2",
      "etymology": {
        "prefix": "over-（超えて）",
        "root": "come（来る）",
        "explanation": "困難を「超えて(over-)」「やって来る(come)」こと。障害を乗り越えるという意味です。"
      }
    },
    "overlook": {
      "meaning": "見落とす、見渡す",
      "noun": "-",
      "adjective": "-",
      "example": "I overlooked an important detail.",
      "level": "B2",
      "etymology": {
        "prefix": "over-（上を、超えて）",
        "root": "look（見る）",
        "explanation": "「上を通り過ぎて(over-)」「見る(look)」こと。①高所から見渡す ②うっかり見過ごす、の2つの意味があります。"
      }
    },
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
    "comprehensive": {"meaning": "包括的な、広範囲にわたる", "noun": "comprehension", "adjective": "comprehensive", "example": "They conducted a comprehensive study.", "level": "B2",
      "etymology": { "prefix": "com-（共に、完全に）", "root": "prehend（つかむ）", "suffix": "-ive（〜の性質）", "explanation": "全てを「完全に(com-)」「つかむ(prehend)」こと。全体を網羅している状態を表します。" }
    },
    "confirm": {"meaning": "確認する、裏付ける", "noun": "confirmation", "adjective": "confirmed", "example": "Please confirm your reservation.", "level": "B2",
      "etymology": { "prefix": "con-（完全に）", "root": "firm（固い）", "explanation": "「完全に(con-)」「固める(firm)」こと。事実として確定させる＝確認するという意味です。" }
    },
    "consequence": {"meaning": "結果、影響", "noun": "consequence", "adjective": "consequent", "example": "He faced the consequences of his actions.", "level": "B2"},
    "considerable": {"meaning": "かなりの、相当な", "noun": "-", "adjective": "considerable", "example": "A considerable amount of time was lost.", "level": "B2"},
    "constitute": {"meaning": "構成する", "noun": "constitution", "adjective": "constitutional", "example": "Twelve months constitute a year.", "level": "B2"},
    "consume": {"meaning": "消費する", "noun": "consumption", "adjective": "consumable", "example": "This car consumes a lot of fuel.", "level": "B2"},
    "contribute": {"meaning": "貢献する", "noun": "contribution", "adjective": "contributory", "example": "She contributed to the project's success.", "level": "B2"},
    "crucial": {"meaning": "決定的な、非常に重要な", "noun": "-", "adjective": "crucial", "example": "Timing is crucial in this game.", "level": "B2"},
    "decline": {"meaning": "減少する、衰退する", "noun": "decline", "adjective": "-", "example": "The company's profits declined last year.", "level": "B2"},
    "demonstrate": {"meaning": "証明する、実演する", "noun": "demonstration", "adjective": "demonstrative", "example": "The experiment demonstrates the theory.", "level": "B2"},
    "effective": {"meaning": "効果的な", "noun": "effect", "adjective": "effective", "example": "The medicine was very effective.", "level": "B2"},
    "emerge": {"meaning": "現れる、浮上する", "noun": "emergence", "adjective": "emergent", "example": "The sun emerged from behind the clouds.", "level": "B2",
      "etymology": { "prefix": "e-（外へ）", "root": "merge（沈む）", "explanation": "水中から「外へ(e-)」「浮かび上がる(merge)」イメージ。隠れていたものが表面に現れることを意味します。" }
    },
    "establish": {"meaning": "確立する、設立する", "noun": "establishment", "adjective": "established", "example": "The company was established in 1990.", "level": "B2"},
    "expand": {"meaning": "拡大する", "noun": "expansion", "adjective": "expansive", "example": "The universe is constantly expanding.", "level": "B2",
      "etymology": { "prefix": "ex-（外へ）", "root": "pand（広げる）", "explanation": "「外へ(ex-)」「広げる(pand)」こと。サイズや範囲が大きくなることを意味します。" }
    },
    "significant": {"meaning": "重要な", "noun": "significance", "adjective": "significant", "example": "This is a significant discovery.", "level": "B2"},
    "transform": {"meaning": "変形させる", "noun": "transformation", "adjective": "-", "example": "The caterpillar transformed into a butterfly.", "level": "B2",
      "etymology": { "prefix": "trans-（向こうへ、越えて）", "root": "form（形）", "explanation": "「形(form)」を「超えて変える(trans-)」こと。全く別の姿に変わることを意味します。" }
    },
    
    // C1 - Advanced
    "advocate": { "meaning": "提唱する、支持者", "noun": "advocate", "adjective": "advocacy", "example": "He advocates for human rights.", "level": "C1",
      "etymology": { "prefix": "ad-（〜へ）", "root": "voc（声）", "suffix": "-ate（する）", "explanation": "「〜へ(ad-)」「声(voc)」を上げること。ある考えを支持して声を上げる人、またはその行為を表します。" }
    },
    "bias": { "meaning": "偏見", "noun": "bias", "adjective": "biased", "example": "We must avoid bias in our reporting.", "level": "C1" },
    "coherent": { "meaning": "一貫した", "noun": "coherence", "adjective": "coherent", "example": "She gave a coherent explanation.", "level": "C1",
      "etymology": { "prefix": "co-（共に）", "root": "here（くっつく）", "suffix": "-ent（〜する）", "explanation": "部分が「共に(co-)」「くっついて(here)」いること。論理がつながっていて一貫性がある状態です。" }
    },
    "deficit": { "meaning": "赤字、不足", "noun": "deficit", "adjective": "-", "example": "The trade deficit is increasing.", "level": "C1" },
    "empirical": { "meaning": "経験的な、実証的な", "noun": "empiricism", "adjective": "empirical", "example": "We need empirical evidence.", "level": "C1" },
    "hierarchy": { "meaning": "階層、階級制", "noun": "hierarchy", "adjective": "hierarchical", "example": "There is a clear hierarchy.", "level": "C1" },
    "legitimate": { "meaning": "合法的な、正当な", "noun": "legitimacy", "adjective": "legitimate", "example": "It is a legitimate concern.", "level": "C1" },
    "marginal": { "meaning": "わずかな、余白の", "noun": "margin", "adjective": "marginal", "example": "There was only a marginal improvement.", "level": "C1" },
    
    // C2 - Proficiency
    "ambiguity": { "meaning": "曖昧さ", "noun": "ambiguity", "adjective": "ambiguous", "example": "There is some ambiguity in the law.", "level": "C2",
      "etymology": { "prefix": "ambi-（両方）", "root": "ag（動く）", "suffix": "-ity（状態）", "explanation": "「両方(ambi-)」に「動く(ag)」状態。どちらとも取れる曖昧な状態を表します。" }
    },
    "deteriorate": { "meaning": "悪化する", "noun": "deterioration", "adjective": "-", "example": "His health deteriorated rapidly.", "level": "C2" },
    "intrinsic": { "meaning": "固有の、本質的な", "noun": "-", "adjective": "intrinsic", "example": "Math has intrinsic interest for him.", "level": "C2" },
    "nuance": { "meaning": "微妙な差異", "noun": "nuance", "adjective": "nuanced", "example": "He understood the nuances of the argument.", "level": "C2" },
    "scrutiny": { "meaning": "綿密な検査", "noun": "scrutiny", "adjective": "scrutinize", "example": "The plan came under close scrutiny.", "level": "C2" },
    "anomaly": { "meaning": "異常、例外", "noun": "anomaly", "adjective": "anomalous", "example": "It was an anomaly in the data.", "level": "C2" },
    "benevolent": { "meaning": "慈悲深い", "noun": "benevolence", "adjective": "benevolent", "example": "A benevolent ruler.", "level": "C2",
      "etymology": { "prefix": "bene-（良い）", "root": "vol（意志）", "suffix": "-ent（〜する）", "explanation": "「良い(bene-)」「意志(vol)」を持つこと。他者の幸福を願う優しい心を表します。" }
    },
    "cacophony": { "meaning": "不協和音", "noun": "cacophony", "adjective": "cacophonous", "example": "A cacophony of voices.", "level": "C2" },
    "disparate": { "meaning": "異質な", "noun": "disparity", "adjective": "disparate", "example": "Disparate cultures.", "level": "C2" },
    "eclectic": { "meaning": "折衷的な", "noun": "-", "adjective": "eclectic", "example": "An eclectic mix of styles.", "level": "C2" },
};

// Common prefixes for quiz filtering
export const COMMON_PREFIXES = ["un-", "re-", "in-", "dis-", "pre-", "mis-", "over-", "inter-", "trans-", "ex-", "en-", "com-"];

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

  const recentHistory = record.history.slice(-10);
  const correctCount = recentHistory.filter(h => h.isCorrect).length;
  record.recentSuccessRate = Math.round((correctCount / recentHistory.length) * 100);
  record.stabilityScore = Math.min(100, record.history.filter(h => h.isCorrect).length * 15);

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

export const removeFromMyWords = (word: string) => {
  const words = getMyWords();
  const newWords = words.filter(w => w !== word);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newWords));
};

export const isMyWord = (word: string): boolean => {
  return getMyWords().includes(word);
};
