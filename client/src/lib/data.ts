// --- 基礎パーツの定義 ---

export interface EtymologyPart {
  form: string;
  meaning: string;
}

export interface WordStructure {
  prefix?: EtymologyPart;
  root?: EtymologyPart; // rootもオプション（または必須）状況に合わせて
  suffix?: EtymologyPart;
}

// --- メインの単語データ定義 ---

export interface WordPartsOfSpeech {
  noun?: string;
  verb?: string;
  adjective?: string;
  adverb?: string;
}

export interface WordData {
  target: string;         // 単語そのもの（appleなど）
  meaning: string;        // 主な意味
  level: "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
  example?: string;        // 例文
  partsOfSpeech?: WordPartsOfSpeech; // 品詞別の意味
  structure?: WordStructure;        // 語源構造（任意）
  explanation?: string;    // 解説文
  note?: string;          // ユーザー用メモなど（任意）
}

// --- 学習進捗管理の定義 ---

type HistoryType = "quiz" | "study" | "review";

export interface HistoryRecord {
  date: string;
  isCorrect: boolean;
  type: HistoryType;
}


export interface WordProgress {
  word: string;
  firstAttemptDate?: string;
  stabilityScore: number;
  recentSuccessRate: number;
  history: HistoryRecord[];
  userNotes: string;
}

export const WORDS: Record<string, WordData> = {
    // --- A1 - Beginner ---
    "apple": {
        target: "apple", meaning: "リンゴ", level: "A1", example: "I ate an apple for breakfast.",
        partsOfSpeech: { noun: "apple (リンゴ)", adjective: "apple-like (リンゴのような)" },
        explanation: "一般的な果物の名前です。"
    },
    "happy": {
        target: "happy", meaning: "幸せな", level: "A1", example: "She looks very happy today.",
        partsOfSpeech: { noun: "happiness (幸せ)", adjective: "happy (幸せな)", adverb: "happily (幸せに)" },
        explanation: "感情を表す基本的な形容詞です。"
    },
    "school": {
        target: "school", meaning: "学校", level: "A1", example: "I go to school by bus.",
        partsOfSpeech: { noun: "school (学校)", verb: "school (教育する)", adjective: "scholastic (学校の)" },
        explanation: "教育機関を表す名詞です。"
    },
    "time": {
        target: "time", meaning: "時間", level: "A1", example: "What time is it?",
        partsOfSpeech: { noun: "time (時間)", verb: "time (時間を計る)", adjective: "timely (適時の)", adverb: "timely (タイミングよく)" },
        explanation: "時を表す概念です。"
    },
    "friend": {
        target: "friend", meaning: "友達", level: "A1", example: "He is my best friend.",
        partsOfSpeech: { noun: "friend (友達)", verb: "befriend (友達になる)", adjective: "friendly (友好的な)", adverb: "friendlily (友好的に)" },
        explanation: "親しい友人を指します。"
    },
    "book": {
        target: "book", meaning: "本", level: "A1", example: "I am reading a book.",
        partsOfSpeech: { noun: "book (本)", verb: "book (予約する)", adjective: "bookish (本好きの)" },
        explanation: "書籍や予約することを指します。"
    },
    "water": {
        target: "water", meaning: "水", level: "A1", example: "Can I have some water?",
        partsOfSpeech: { noun: "water (水)", verb: "water (水をやる)", adjective: "watery (水っぽい)" },
        explanation: "生命に欠かせない液体です。"
    },
    "family": {
        target: "family", meaning: "家族", level: "A1", example: "I love my family.",
        partsOfSpeech: { noun: "family (家族)", adjective: "familiar (聞き覚えのある)" },
        explanation: "家庭の構成員を指します。"
    },
    "house": {
        target: "house", meaning: "家", level: "A1", example: "This is my house.",
        partsOfSpeech: { noun: "house (家)", verb: "house (収容する)", adjective: "household (家庭の)" },
        explanation: "住居を表します。"
    },
    "car": {
        target: "car", meaning: "車", level: "A1", example: "He drives a red car.",
        partsOfSpeech: { noun: "car (車)" },
        explanation: "乗り物を指します。"
    },

    // --- A2 - Elementary ---
    "achieve": {
        target: "achieve", meaning: "達成する", level: "A2", example: "She achieved her goal.",
        partsOfSpeech: { noun: "achievement (達成)", verb: "achieve (達成する)", adjective: "achievable (達成可能な)" },
        explanation: "努力して目標を成し遂げることを意味します。"
    },
    "behavior": {
        target: "behavior", meaning: "行動", level: "A2", example: "His behavior was strange.",
        partsOfSpeech: { noun: "behavior (振る舞い)", verb: "behave (振る舞う)", adjective: "behavioral (行動の)", adverb: "behaviorally (行動面で)" },
        explanation: "人の行いや態度を指します。"
    },
    "crowd": {
        target: "crowd", meaning: "群衆", level: "A2", example: "A large crowd gathered.",
        partsOfSpeech: { noun: "crowd (群衆)", verb: "crowd (押し寄せる)", adjective: "crowded (混雑した)" },
        explanation: "大勢の人の集まりです。"
    },
    "destroy": {
        target: "destroy", meaning: "破壊する", level: "A2", example: "The fire destroyed the house.",
        partsOfSpeech: { noun: "destruction (破壊)", verb: "destroy (破壊する)", adjective: "destructive (破壊的な)", adverb: "destructively (破壊的に)" },
        explanation: "物を壊して使えなくすることです。"
    },
    "energy": {
        target: "energy", meaning: "エネルギー", level: "A2", example: "I don't have enough energy.",
        partsOfSpeech: { noun: "energy (活力)", verb: "energize (活力を与える)", adjective: "energetic (精力的な)", adverb: "energetically (精力的に)" },
        explanation: "活動するための力です。"
    },
    "journey": {
        target: "journey", meaning: "旅", level: "A2", example: "It was a long journey.",
        partsOfSpeech: { noun: "journey (旅)", verb: "journey (旅をする)" },
        explanation: "比較的長い移動を伴う旅を指します。"
    },
    "nature": {
        target: "nature", meaning: "自然", level: "A2", example: "We should protect nature.",
        partsOfSpeech: { noun: "nature (自然)", adjective: "natural (自然の)", adverb: "naturally (当然ながら)" },
        explanation: "人工的でない環境や本質を指します。"
    },
    "opinion": {
        target: "opinion", meaning: "意見", level: "A2", example: "What is your opinion?",
        partsOfSpeech: { noun: "opinion (見解)", adjective: "opinionated (自説に固執する)" },
        explanation: "個人の考えや見解を指します。"
    },
    "patient": {
        target: "patient", meaning: "忍耐強い", level: "A2", example: "Please be patient.",
        partsOfSpeech: { noun: "patience (忍耐) / patient (患者)", adjective: "patient (忍耐強い)", adverb: "patiently (根気よく)" },
        explanation: "我慢強い状態、または医療を受ける人を指します。"
    },
    "reason": {
        target: "reason", meaning: "理由", level: "A2", example: "Give me one reason.",
        partsOfSpeech: { noun: "reason (理由)", verb: "reason (論理的に考える)", adjective: "reasonable (妥当な)", adverb: "reasonably (かなり)" },
        explanation: "物事が起きた根拠です。"
    },

    // --- B1 - Intermediate ---
    "access": {
        target: "access", meaning: "利用権", level: "B1", example: "Do you have access to the internet?",
        partsOfSpeech: { noun: "access (接近)", verb: "access (接続する)", adjective: "accessible (利用可能な)" },
        explanation: "場所や情報に近づく手段を指します。"
    },
    "candidate": {
        target: "candidate", meaning: "候補者", level: "B1", example: "He is a candidate for the job.",
        partsOfSpeech: { noun: "candidate (候補)", adjective: "candid (率直な)" },
        explanation: "職や地位に立候補している人を指します。"
    },
    "decade": {
        target: "decade", meaning: "10年間", level: "B1", example: "Prices have risen over the last decade.",
        partsOfSpeech: { noun: "decade (10年間)" },
        structure: { root: { form: "deca", meaning: "10" } },
        explanation: "「10」を意味するギリシャ語由来です。"
    },
    "efficient": {
        target: "efficient", meaning: "効率的な", level: "B1", example: "This method is very efficient.",
        partsOfSpeech: { noun: "efficiency (効率)", adjective: "efficient (効率的な)", adverb: "efficiently (効率的に)" },
        explanation: "無駄なく作業が行われる様子です。"
    },
    "feature": {
        target: "feature", meaning: "特徴", level: "B1", example: "This phone has many new features.",
        partsOfSpeech: { noun: "feature (特徴)", verb: "feature (特集する)" },
        explanation: "その物事に備わっている目立った点です。"
    },
    "global": {
        target: "global", meaning: "世界的な", level: "B1", example: "Global warming is a serious issue.",
        partsOfSpeech: { noun: "globe (地球)", adjective: "global (世界的な)", adverb: "globally (世界的に)" },
        structure: { root: { form: "glob", meaning: "球" }, suffix: { form: "al", meaning: "性質" } },
        explanation: "地球全体に関わるという意味です。"
    },
    "impact": {
        target: "impact", meaning: "影響", level: "B1", example: "The news had a big impact.",
        partsOfSpeech: { noun: "impact (衝撃)", verb: "impact (影響を与える)" },
        explanation: "強い衝撃や影響を指します。"
    },
    "knowledge": {
        target: "knowledge", meaning: "知識", level: "B1", example: "She has a lot of knowledge.",
        partsOfSpeech: { noun: "knowledge (知識)", verb: "know (知る)", adjective: "knowledgeable (物知りな)" },
        explanation: "学習や経験で得た情報です。"
    },
    "limit": {
        target: "limit", meaning: "制限", level: "B1", example: "There is a time limit.",
        partsOfSpeech: { noun: "limit (境界)", verb: "limit (制限する)", adjective: "limited (限られた)" },
        explanation: "境界や範囲を指します。"
    },
    "mention": {
        target: "mention", meaning: "言及する", level: "B1", example: "He didn't mention it.",
        partsOfSpeech: { noun: "mention (言及)", verb: "mention (述べる)" },
        explanation: "口にしたり書いたりすることです。"
    },

    // --- B2 - Upper Intermediate ---
    "unlimited": {
        target: "unlimited", meaning: "無制限の", level: "B2", example: "We have unlimited potential.",
        partsOfSpeech: { noun: "limit (制限)", verb: "limit (制限する)", adjective: "unlimited (無制限の)", adverb: "unlimitedly (際限なく)" },
        structure: { prefix: { form: "un", meaning: "否定" }, root: { form: "limit", meaning: "制限" }, suffix: { form: "ed", meaning: "状態" } },
        explanation: "制限がない状態を表します。"
    },
    "reconstruct": {
        target: "reconstruct", meaning: "再建する", level: "B2", example: "The city was reconstructed after the war.",
        partsOfSpeech: { noun: "reconstruction (再建)", verb: "reconstruct (再建する)", adjective: "reconstructive (復元力の)" },
        structure: { prefix: { form: "re", meaning: "再び" }, root: { form: "construct", meaning: "組み立てる" } },
        explanation: "壊れたものを再び立て直すことです。"
    },
    "inevitable": {
        target: "inevitable", meaning: "避けられない", level: "B2", example: "Change is inevitable.",
        partsOfSpeech: { noun: "inevitability (必然性)", adjective: "inevitable (避けられない)", adverb: "inevitably (必然的に)" },
        structure: { prefix: { form: "in", meaning: "否定" }, root: { form: "evit", meaning: "避ける" }, suffix: { form: "able", meaning: "できる" } },
        explanation: "避けることが不可能な必然を指します。"
    },
    "incredible": {
        target: "incredible", meaning: "信じられない", level: "B2", example: "The view was incredible.",
        partsOfSpeech: { noun: "incredibility (不可信性)", adjective: "incredible (信じ難い)", adverb: "incredibly (信じられないほど)" },
        structure: { prefix: { form: "in", meaning: "否定" }, root: { form: "cred", meaning: "信じる" }, suffix: { form: "ible", meaning: "できる" } },
        explanation: "信じられないほど素晴らしいという意味です。"
    },
    "uncomfortable": {
        target: "uncomfortable", meaning: "不快な", level: "B2", example: "The chair was uncomfortable.",
        partsOfSpeech: { noun: "discomfort (不快)", verb: "comfort (元気づける)", adjective: "uncomfortable (不快な)", adverb: "uncomfortably (不快に)" },
        structure: { prefix: { form: "un", meaning: "否定" }, root: { form: "comfort", meaning: "快適" }, suffix: { form: "able", meaning: "できる" } },
        explanation: "快適さを感じられない状態です。"
    },
    "independent": {
        target: "independent", meaning: "独立した", level: "B2", example: "She became financially independent.",
        partsOfSpeech: { noun: "independence (独立)", adjective: "independent (独立した)", adverb: "independently (独立して)" },
        structure: { prefix: { form: "in", meaning: "否定" }, root: { form: "depend", meaning: "頼る" }, suffix: { form: "ent", meaning: "人/物" } },
        explanation: "他人に頼らない自立した状態です。"
    },
    "predict": {
        target: "predict", meaning: "予測する", level: "B2", example: "It is hard to predict the weather.",
        partsOfSpeech: { noun: "prediction (予測)", verb: "predict (予測する)", adjective: "predictable (予測可能な)", adverb: "predictably (予想通りに)" },
        structure: { prefix: { form: "pre", meaning: "前もって" }, root: { form: "dict", meaning: "言う" } },
        explanation: "未来のことを事前に言う、つまり予測することです。"
    },
    "export": {
        target: "export", meaning: "輸出する", level: "B2", example: "Japan exports many cars.",
        partsOfSpeech: { noun: "export (輸出)", verb: "export (輸出する)", adjective: "exportable (輸出可能な)" },
        structure: { prefix: { form: "ex", meaning: "外へ" }, root: { form: "port", meaning: "運ぶ" } },
        explanation: "国外へ運び出すことです。"
    },
    "import": {
        target: "import", meaning: "輸入する", level: "B2", example: "We import oil from abroad.",
        partsOfSpeech: { noun: "import (輸入)", verb: "import (輸入する)", adjective: "importable (輸入可能な)" },
        structure: { prefix: { form: "im", meaning: "中へ" }, root: { form: "port", meaning: "運ぶ" } },
        explanation: "国外から運び入れることです。"
    },
    "transport": {
        target: "transport", meaning: "輸送する", level: "B2", example: "Goods are transported by truck.",
        partsOfSpeech: { noun: "transportation (輸送手段)", verb: "transport (輸送する)" },
        structure: { prefix: { form: "trans", meaning: "越えて" }, root: { form: "port", meaning: "運ぶ" } },
        explanation: "場所から場所へ運ぶことを指します。"
    },
    "discover": {
        target: "discover", meaning: "発見する", level: "B2", example: "Columbus discovered America.",
        partsOfSpeech: { noun: "discovery (発見)", verb: "discover (発見する)", adjective: "discoverable (発見可能な)" },
        structure: { prefix: { form: "dis", meaning: "除去" }, root: { form: "cover", meaning: "覆う" } },
        explanation: "覆いを取り除いて発見することです。"
    },
    "encourage": {
        target: "encourage", meaning: "勇気づける", level: "B2", example: "Teachers should encourage students.",
        partsOfSpeech: { noun: "encouragement (励まし)", verb: "encourage (励ます)", adjective: "encouraging (勇気づけるような)", adverb: "encouragingly (心強く)" },
        structure: { prefix: { form: "en", meaning: "にする" }, root: { form: "courage", meaning: "勇気" } },
        explanation: "勇気を与える、励ますという意味です。"
    },
    "enlarge": {
        target: "enlarge", meaning: "拡大する", level: "B2", example: "We need to enlarge the photo.",
        partsOfSpeech: { noun: "enlargement (拡大)", verb: "enlarge (拡大する)" },
        structure: { prefix: { form: "en", meaning: "にする" }, root: { form: "large", meaning: "大きい" } },
        explanation: "サイズを大きくすることです。"
    },
    "disagree": {
        target: "disagree", meaning: "反対する", level: "B2", example: "I disagree with your opinion.",
        partsOfSpeech: { noun: "disagreement (不一致)", verb: "disagree (反対する)", adjective: "disagreeable (不愉快な)" },
        structure: { prefix: { form: "dis", meaning: "否定" }, root: { form: "agree", meaning: "同意する" } },
        explanation: "同意しない状態です。"
    },
    "disappear": {
        target: "disappear", meaning: "消える", level: "B2", example: "The sun disappeared behind the clouds.",
        partsOfSpeech: { noun: "disappearance (消失)", verb: "disappear (消える)" },
        structure: { prefix: { form: "dis", meaning: "否定" }, root: { form: "appear", meaning: "現れる" } },
        explanation: "見えなくなることです。"
    },
    "misunderstand": {
        target: "misunderstand", meaning: "誤解する", level: "B2", example: "I think you misunderstood me.",
        partsOfSpeech: { noun: "misunderstanding (誤解)", verb: "misunderstand (誤解する)" },
        structure: { prefix: { form: "mis", meaning: "誤り" }, root: { form: "understand", meaning: "理解する" } },
        explanation: "間違って理解することを指します。"
    },
    "international": {
        target: "international", meaning: "国際的な", level: "B2", example: "This is an international issue.",
        partsOfSpeech: { noun: "internationalization (国際化)", adjective: "international (国際的な)", adverb: "internationally (国際的に)" },
        structure: { prefix: { form: "inter", meaning: "間" }, root: { form: "nation", meaning: "国" }, suffix: { form: "al", meaning: "性質" } },
        explanation: "国の間に関わる事柄を指します。"
    },
    "interact": {
        target: "interact", meaning: "交流する", level: "B2", example: "The chemicals interact with each other.",
        partsOfSpeech: { noun: "interaction (相互作用)", verb: "interact (交流する)", adjective: "interactive (双方向の)" },
        structure: { prefix: { form: "inter", meaning: "間" }, root: { form: "act", meaning: "動く" } },
        explanation: "お互いに作用し合うことです。"
    },
    "overcome": {
        target: "overcome", meaning: "克服する", level: "B2", example: "She overcame many difficulties.",
        partsOfSpeech: { verb: "overcome (克服する)" },
        structure: { prefix: { form: "over", meaning: "越えて" }, root: { form: "come", meaning: "来る" } },
        explanation: "困難を乗り越えることです。"
    },
    "overlook": {
        target: "overlook", meaning: "見落とす", level: "B2", example: "I overlooked an important detail.",
        partsOfSpeech: { verb: "overlook (見落とす/見渡す)" },
        structure: { prefix: { form: "over", meaning: "上を" }, root: { form: "look", meaning: "見る" } },
        explanation: "見渡す、あるいは不注意で飛ばすという意味があります。"
    },
    "abundant": {
        target: "abundant", meaning: "豊富な", level: "B2", example: "Fish are abundant in this lake.",
        partsOfSpeech: { noun: "abundance (豊富さ)", adjective: "abundant (豊富な)", adverb: "abundantly (豊富に)" },
        explanation: "たっぷりある状態です。"
    },
    "accomplish": {
        target: "accomplish", meaning: "成し遂げる", level: "B2", example: "He accomplished his goal.",
        partsOfSpeech: { noun: "accomplishment (成就)", verb: "accomplish (成し遂げる)", adjective: "accomplished (熟達した)" },
        explanation: "完成させる、成し遂げるという意味です。"
    },
    "adapt": {
        target: "adapt", meaning: "適応する", level: "B2", example: "She adapted quickly to the new school.",
        partsOfSpeech: { noun: "adaptation (適応)", verb: "adapt (適応させる)", adjective: "adaptable (順応性のある)" },
        explanation: "状況に合わせて自分を変えることです。"
    },
    "adequate": {
        target: "adequate", meaning: "十分な", level: "B2", example: "The food supply is adequate for now.",
        partsOfSpeech: { noun: "adequacy (妥当性)", adjective: "adequate (十分な)", adverb: "adequately (十分に)" },
        explanation: "質・量ともに足りている状態です。"
    },
    "apparent": {
        target: "apparent", meaning: "明白な", level: "B2", example: "It became apparent that she was right.",
        partsOfSpeech: { adjective: "apparent (明白な)", adverb: "apparently (どうやら〜らしい)" },
        explanation: "誰の目にも明らかな様子です。"
    },
    "approach": {
        target: "approach", meaning: "接近する", level: "B2", example: "We need a new approach to the problem.",
        partsOfSpeech: { noun: "approach (手法)", verb: "approach (近づく)", adjective: "approachable (親しみやすい)" },
        explanation: "近づくこと、または取り組み方を指します。"
    },
    "acquire": {
        target: "acquire", meaning: "習得する", level: "B2", example: "She acquired a knowledge of French.",
        partsOfSpeech: { noun: "acquisition (習得)", verb: "acquire (手に入れる)", adjective: "acquired (獲得した)" },
        explanation: "自分のものにすることを指します。"
    },
    "attribute": {
        target: "attribute", meaning: "〜のせいにする", level: "B2", example: "He attributes his success to hard work.",
        partsOfSpeech: { noun: "attribute (属性)", verb: "attribute (帰属させる)", adjective: "attributable (起因する)" },
        explanation: "原因を他に求める、または特徴を指します。"
    },
    "beneficial": {
        target: "beneficial", meaning: "有益な", level: "B2", example: "Exercise is beneficial to health.",
        partsOfSpeech: { noun: "benefit (利益)", verb: "benefit (得をする)", adjective: "beneficial (有益な)", adverb: "beneficially (有益に)" },
        explanation: "ためになる、利益がある状態です。"
    },
    "capture": {
        target: "capture", meaning: "捕らえる", level: "B2", example: "The police captured the thief.",
        partsOfSpeech: { noun: "capture (捕獲)", verb: "capture (捕まえる)", adjective: "captive (囚われの)" },
        explanation: "捕まえることや記録することを指します。"
    },
    "comprehensive": {
        target: "comprehensive", meaning: "包括的な", level: "B2", example: "They conducted a comprehensive study.",
        partsOfSpeech: { noun: "comprehension (理解)", verb: "comprehend (理解する)", adjective: "comprehensive (包括的な)", adverb: "comprehensively (包括的に)" },
        structure: { prefix: { form: "com", meaning: "完全に" }, root: { form: "prehend", meaning: "つかむ" }, suffix: { form: "ive", meaning: "性質" } },
        explanation: "網羅的という意味です。"
    },
    "confirm": {
        target: "confirm", meaning: "確認する", level: "B2", example: "Please confirm your reservation.",
        partsOfSpeech: { noun: "confirmation (確認)", verb: "confirm (確かめる)", adjective: "confirmed (確実な)" },
        structure: { prefix: { form: "con", meaning: "完全に" }, root: { form: "firm", meaning: "固い" } },
        explanation: "確実にするという意味です。"
    },
    "consequence": {
        target: "consequence", meaning: "結果", level: "B2", example: "He faced the consequences of his actions.",
        partsOfSpeech: { noun: "consequence (結果)", adjective: "consequent (結果としての)", adverb: "consequently (結果として)" },
        explanation: "行動から生じる結果です。"
    },
    "considerable": {
        target: "considerable", meaning: "かなりの", level: "B2", example: "A considerable amount of time was lost.",
        partsOfSpeech: { noun: "consideration (考慮)", verb: "consider (考える)", adjective: "considerable (かなりの)", adverb: "considerably (かなり)" },
        explanation: "考慮に値するほど多いという意味です。"
    },
    "constitute": {
        target: "constitute", meaning: "構成する", level: "B2", example: "Twelve months constitute a year.",
        partsOfSpeech: { noun: "constitution (構成/憲法)", verb: "constitute (構成する)", adjective: "constitutional (憲法の)" },
        explanation: "全体を成すことを指します。"
    },
    "consume": {
        target: "consume", meaning: "消費する", level: "B2", example: "This car consumes a lot of fuel.",
        partsOfSpeech: { noun: "consumption (消費)", verb: "consume (消費する)", adjective: "consumable (消費可能な)" },
        explanation: "使い切ることです。"
    },
    "contribute": {
        target: "contribute", meaning: "貢献する", level: "B2", example: "She contributed to the project's success.",
        partsOfSpeech: { noun: "contribution (貢献)", verb: "contribute (寄付・貢献する)", adjective: "contributory (寄与する)" },
        explanation: "力やお金を差し出すことです。"
    },
    "crucial": {
        target: "crucial", meaning: "極めて重要な", level: "B2", example: "Timing is crucial in this game.",
        partsOfSpeech: { adjective: "crucial (決定的な)", adverb: "crucially (決定的に)" },
        explanation: "成否を分けるほど大事なことです。"
    },
    "decline": {
        target: "decline", meaning: "減少する", level: "B2", example: "The company's profits declined last year.",
        partsOfSpeech: { noun: "decline (衰退)", verb: "decline (断る/減少する)" },
        explanation: "下落することや断ることを指します。"
    },
    "demonstrate": {
        target: "demonstrate", meaning: "証明する", level: "B2", example: "The experiment demonstrates the theory.",
        partsOfSpeech: { noun: "demonstration (実演)", verb: "demonstrate (論証する)", adjective: "demonstrative (指示的な)" },
        explanation: "明らかに示すことです。"
    },
    "effective": {
        target: "effective", meaning: "効果的な", level: "B2", example: "The medicine was very effective.",
        partsOfSpeech: { noun: "effect (効果)", verb: "effect (引き起こす)", adjective: "effective (効果的な)", adverb: "effectively (効果的に)" },
        explanation: "期待した効果が出る様子です。"
    },
    "emerge": {
        target: "emerge", meaning: "現れる", level: "B2", example: "The sun emerged from behind the clouds.",
        partsOfSpeech: { noun: "emergence (出現)", verb: "emerge (現れる)", adjective: "emergent (新興の)" },
        structure: { prefix: { form: "e", meaning: "外へ" }, root: { form: "merge", meaning: "沈む" } },
        explanation: "中から出てくることです。"
    },
    "establish": {
        target: "establish", meaning: "確立する", level: "B2", example: "The company was established in 1990.",
        partsOfSpeech: { noun: "establishment (設立/施設)", verb: "establish (確立する)", adjective: "established (定評のある)" },
        explanation: "築くことです。"
    },
    "expand": {
        target: "expand", meaning: "拡大する", level: "B2", example: "The universe is constantly expanding.",
        partsOfSpeech: { noun: "expansion (拡張)", verb: "expand (広げる)", adjective: "expansive (広々とした)" },
        structure: { prefix: { form: "ex", meaning: "外へ" }, root: { form: "pand", meaning: "広げる" } },
        explanation: "広げることです。"
    },
    "significant": {
        target: "significant", meaning: "重要な", level: "B2", example: "This is a significant discovery.",
        partsOfSpeech: { noun: "significance (重要性)", adjective: "significant (重要な)", adverb: "significantly (かなり)" },
        explanation: "意味が大きく目立つ様子です。"
    },
    "transform": {
        target: "transform", meaning: "変形させる", level: "B2", example: "The caterpillar transformed into a butterfly.",
        partsOfSpeech: { noun: "transformation (変容)", verb: "transform (変える)" },
        structure: { prefix: { form: "trans", meaning: "越えて" }, root: { form: "form", meaning: "形" } },
        explanation: "形を劇的に変えることです。"
    },

    // --- C1 - Advanced ---
    "advocate": {
        target: "advocate", meaning: "提唱する", level: "C1", example: "He advocates for human rights.",
        partsOfSpeech: { noun: "advocate (支持者)", verb: "advocate (主張する)", adjective: "advocatory (提唱の)" },
        structure: { prefix: { form: "ad", meaning: "へ" }, root: { form: "voc", meaning: "声" }, suffix: { form: "ate", meaning: "する" } },
        explanation: "声を上げて支持することです。"
    },
    "bias": {
        target: "bias", meaning: "偏見", level: "C1", example: "We must avoid bias in our reporting.",
        partsOfSpeech: { noun: "bias (偏り)", verb: "bias (偏らせる)", adjective: "biased (偏った)" },
        explanation: "客観性を欠いた見方です。"
    },
    "coherent": {
        target: "coherent", meaning: "一貫した", level: "C1", example: "She gave a coherent explanation.",
        partsOfSpeech: { noun: "coherence (一貫性)", adjective: "coherent (首尾一貫した)", adverb: "coherently (筋道立てて)" },
        structure: { prefix: { form: "co", meaning: "共に" }, root: { form: "here", meaning: "つく" } },
        explanation: "バラバラにならず一貫している状態です。"
    },
    "deficit": {
        target: "deficit", meaning: "赤字", level: "C1", example: "The trade deficit is increasing.",
        partsOfSpeech: { noun: "deficit (不足/赤字)", adjective: "deficient (不足した)" },
        explanation: "足りない状態を指します。"
    },
    "empirical": {
        target: "empirical", meaning: "経験的な", level: "C1", example: "We need empirical evidence.",
        partsOfSpeech: { noun: "empiricism (経験主義)", adjective: "empirical (実証的な)", adverb: "empirically (経験的に)" },
        explanation: "観察に基づいた様子です。"
    },
    "hierarchy": {
        target: "hierarchy", meaning: "階層", level: "C1", example: "There is a clear hierarchy.",
        partsOfSpeech: { noun: "hierarchy (階級制)", adjective: "hierarchical (階層的な)" },
        explanation: "ピラミッド型の組織構造です。"
    },
    "legitimate": {
        target: "legitimate", meaning: "正当な", level: "C1", example: "It is a legitimate concern.",
        partsOfSpeech: { noun: "legitimacy (正当性)", verb: "legitimate (正当化する)", adjective: "legitimate (合法の)", adverb: "legitimately (合法的に)" },
        explanation: "道理にかなったことです。"
    },
    "marginal": {
        target: "marginal", meaning: "わずかな", level: "C1", example: "There was only a marginal improvement.",
        partsOfSpeech: { noun: "margin (余白/差)", verb: "marginalize (疎外する)", adjective: "marginal (端の)", adverb: "marginally (わずかに)" },
        explanation: "重要でない、または少ない様子です。"
    },

    // --- C2 - Proficiency ---
    "ambiguity": {
        target: "ambiguity", meaning: "曖昧さ", level: "C2", example: "There is some ambiguity in the law.",
        partsOfSpeech: { noun: "ambiguity (曖昧さ)", adjective: "ambiguous (曖昧な)", adverb: "ambiguously (曖昧に)" },
        structure: { prefix: { form: "ambi", meaning: "両方" }, root: { form: "ag", meaning: "動く" } },
        explanation: "不透明さです。"
    },
    "deteriorate": {
        target: "deteriorate", meaning: "悪化する", level: "C2", example: "His health deteriorated rapidly.",
        partsOfSpeech: { noun: "deterioration (悪化)", verb: "deteriorate (低下する)" },
        explanation: "状態が徐々に悪くなることです。"
    },
    "intrinsic": {
        target: "intrinsic", meaning: "固有の", level: "C2", example: "Math has intrinsic interest for him.",
        partsOfSpeech: { adjective: "intrinsic (本来備わっている)", adverb: "intrinsically (本質的に)" },
        explanation: "本来備わっている性質です。"
    },
    "nuance": {
        target: "nuance", meaning: "微妙な違い", level: "C2", example: "He understood the nuances of the argument.",
        partsOfSpeech: { noun: "nuance (陰影)", adjective: "nuanced (微妙な変化のある)" },
        explanation: "ごくわずかな差異のことです。"
    },
    "scrutiny": {
        target: "scrutiny", meaning: "綿密な調査", level: "C2", example: "The plan came under close scrutiny.",
        partsOfSpeech: { noun: "scrutiny (吟味)", verb: "scrutinize (細かく調べる)" },
        explanation: "注意深くチェックすることです。"
    },
    "anomaly": {
        target: "anomaly", meaning: "異常", level: "C2", example: "It was an anomaly in the data.",
        partsOfSpeech: { noun: "anomaly (変則)", adjective: "anomalous (異例の)" },
        explanation: "普通ではない事象です。"
    },
    "benevolent": {
        target: "benevolent", meaning: "慈悲深い", level: "C2", example: "A benevolent ruler.",
        partsOfSpeech: { noun: "benevolence (慈悲)", adjective: "benevolent (博愛の)", adverb: "benevolently (情け深く)" },
        structure: { prefix: { form: "bene", meaning: "良い" }, root: { form: "vol", meaning: "意志" } },
        explanation: "善意に満ちた態度です。"
    },
    "cacophony": {
        target: "cacophony", meaning: "不協和音", level: "C2", example: "A cacophony of voices.",
        partsOfSpeech: { noun: "cacophony (耳障りな音)", adjective: "cacophonous (騒々しい)" },
        explanation: "不快な音の集まりです。"
    },
    "disparate": {
        target: "disparate", meaning: "異質な", level: "C2", example: "Disparate cultures.",
        partsOfSpeech: { noun: "disparity (格差)", adjective: "disparate (共通点のない)" },
        explanation: "根本的に異なる様子です。"
    },
    "eclectic": {
        target: "eclectic", meaning: "折衷的な", level: "C2", example: "An eclectic mix of styles.",
        partsOfSpeech: { noun: "eclecticism (折衷主義)", adjective: "eclectic (多方面にわたる)" },
        explanation: "様々なソースから選り抜く様子です。"
    }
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

export const getAllWords = (): Record<string, WordData> => {
  const userWords = getUserWordData();
  return { ...WORDS, ...userWords };
};
// 単語詳細を1語だけ取得する（モックAPI）
export const mockFetchWordDetails = async (word: string) => {
  const allWords = getAllWords();
  const data = allWords[word];

  if (!data) {
    throw new Error(`Word not found: ${word}`);
  }

  // APIっぽくするために少し待つ
  return new Promise<typeof data>((resolve) => {
    setTimeout(() => resolve(data), 200);
  });
};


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
