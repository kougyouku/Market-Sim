import { useState } from "react";

import { Layout } from "@/components/Layout";
import { getAllWords, addToMyWords, isMyWord, } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, RefreshCw, Trophy, Bookmark, BookmarkCheck, Play } from "lucide-react";
import confetti from "canvas-confetti";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
const saveAnswerHistory = (
  word: string,
  result: "correct" | "incorrect"
) => {
  const key = "wordHistory";
  const raw = localStorage.getItem(key);
  const history = raw ? JSON.parse(raw) : {};

  if (!history[word]) {
    history[word] = { answers: [] };
  }

  history[word].answers.unshift({
    result,
    timestamp: Date.now(),
  });

  // 直近10件だけ残す
  history[word].answers = history[word].answers.slice(0, 10);

  localStorage.setItem(key, JSON.stringify(history));
};


const getWordHistory = (word?: string) => {
  if (!word) return null;

  const raw = localStorage.getItem("wordHistory");
  if (!raw) return null;

  const history = JSON.parse(raw);
  return history[word] ?? null;
};

const getAccuracy = (word: string): number | null => {
  const raw = localStorage.getItem("wordHistory");
  if (!raw) return null;

  const history = JSON.parse(raw);
  const answers = history[word]?.answers;
  if (!answers || answers.length === 0) return null;

  const correctCount = answers.filter(
    (a: any) => a.result === "correct"
  ).length;

  return Math.round((correctCount / answers.length) * 100);
};

const formatTimeAgo = (timestamp: number) => {
  const diffMs = Date.now() - timestamp;
  const sec = Math.floor(diffMs / 1000);
  if (sec < 60) return "たった今";

  const min = Math.floor(sec / 60);
  if (min < 60) return `${min}分前`;

  const hour = Math.floor(min / 60);
  if (hour < 24) return `${hour}時間前`;

  return `${Math.floor(hour / 24)}日前`;
};

interface Question {
  target: string;
  meaning: string;
  options: string[];
}

const getWeakWords = (threshold = 60) => {
  const raw = localStorage.getItem("wordHistory");
  if (!raw) return [];

  const history = JSON.parse(raw);

  return Object.keys(history).filter(word => {
    const acc = getAccuracy(word);
    return acc !== null && acc < threshold;
  });
};

export default function QuizPage() {
  const [gameState, setGameState] = useState<"setup" | "start" | "playing" | "finished">("setup");
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [quizMode, setQuizMode] = useState<
    "normal" | "weak" | "lastIncorrect"
  >("normal");



  const [score, setScore] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [bookmarkedWords, setBookmarkedWords] = useState<string[]>([]);
  const { toast } = useToast();

  const TOTAL_QUESTIONS = 10;

  const startQuiz = () => {
    const allWordsData = getAllWords();
    const allWordsList = Object.keys(allWordsData);
    
    // Filter by level
    let candidateWords = allWordsList;
    if (selectedLevel !== "all") {
      candidateWords = candidateWords.filter(w => allWordsData[w].level === selectedLevel);
    }

    if (quizMode === "weak") {
      const weakWords = getWeakWords(60);
      if (weakWords.length > 0) {
        candidateWords = weakWords;
      }
    }

    if (candidateWords.length < 5) { // Need at least enough for options
        alert("このレベルの単語が不足しています（最低5語必要です）");
        return;
    }

    const newQuestions: Question[] = [];
    
    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
      // Pick target
      const source =
        selectedLevel === "all"
          ? candidateWords
          : candidateWords.filter(
              w => allWordsData[w].level === selectedLevel
            );


      const targetWord =
        source[Math.floor(Math.random() * source.length)];

      const targetData = allWordsData[targetWord];
      
      // Get 3 distractors (can come from ANY level to make it harder/easier, but let's stick to same level for consistency or allow any?)
      // Let's allow any word as distractor for better variety, or stick to candidateWords if we want strict level isolation.
      // Let's stick to candidateWords if possible, else fallback to allWords
      const distractorSource = candidateWords.length >= 4 ? candidateWords : allWordsList;

      const distractors: string[] = [];
      while (distractors.length < 3) {
        const randomWord = distractorSource[Math.floor(Math.random() * distractorSource.length)];
        if (randomWord !== targetWord && !distractors.includes(randomWord)) {
          distractors.push(randomWord);
        }
      }
      
      const options = [...distractors, targetWord].sort(() => Math.random() - 0.5);
      
      newQuestions.push({
        target: targetWord,
        meaning: targetData.meaning,
        options
      });
    }
    
    setQuestions(newQuestions);
    setQuestionIndex(0);
    setScore(0);
    setGameState("playing");
    setSelectedAnswer(null);
    setIsAnswered(false);
    setBookmarkedWords([]); 
  };

  const handleAnswer = (answer: string) => {
    if (isAnswered) return;

    setSelectedAnswer(answer);
    setIsAnswered(true);

    const isCorrect = answer === questions[questionIndex].target;

    // ★ 履歴保存
    saveAnswerHistory(
      questions[questionIndex].target,
      isCorrect ? "correct" : "incorrect"
    );

    if (isCorrect) {
      setScore(prev => prev + 1);
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.7 },
        colors: ["#FFD700", "#4CAF50"],
      });
    }

    setTimeout(() => {
      if (questionIndex < TOTAL_QUESTIONS - 1) {
        setQuestionIndex(prev => prev + 1);
        setSelectedAnswer(null);
        setIsAnswered(false);
      } else {
        setGameState("finished");
        if (score > 7) {
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
          });
        }
      }
    }, 2000);
  };


  const handleBookmark = (word: string, e: React.MouseEvent) => {
    e.stopPropagation();
    // Need to find data for this word. Since we have getAllWords, we can grab it.
    // However, addToMyWords expects data ONLY if it's new to the global list. 
    // If it's already in global list (which it is, since we are quizzing on it), 
    // we don't strictly need to pass data, but passing it updates the user-store copy if needed.
    const allWords = getAllWords();
    addToMyWords(word, allWords[word]);
    
    setBookmarkedWords(prev => [...prev, word]);
    toast({
      title: "保存しました",
      description: `"${word}" をmy単語帳に追加しました。`,
    });
  };

  const currentQuestion = questions[questionIndex];
  const history = currentQuestion
    ? getWordHistory(currentQuestion.target)
    : null;

  const accuracy = currentQuestion
  ? getAccuracy(currentQuestion.target)
  : null;



  return (
    <Layout>
      <div className="max-w-2xl mx-auto flex flex-col min-h-[80vh] justify-center">
        {gameState === "setup" && (
             <Card className="text-center p-8 border-none shadow-lg">
                <CardHeader>
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Trophy className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-4xl font-serif mb-2">語彙力クイズ</CardTitle>
                <p className="text-muted-foreground">
                    レベルを選択してクイズを開始してください。
                </p>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex justify-center">
                        <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                            <SelectTrigger className="w-[200px]">
                                <SelectValue placeholder="レベルを選択" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">すべて (All Levels)</SelectItem>
                                <SelectItem value="A1">A1 (初級)</SelectItem>
                                <SelectItem value="A2">A2 (初級後半)</SelectItem>
                                <SelectItem value="B1">B1 (中級)</SelectItem>
                                <SelectItem value="B2">B2 (中級後半)</SelectItem>
                                <SelectItem value="C1">C1 (上級)</SelectItem>
                                <SelectItem value="C2">C2 (熟達)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                  <div className="flex justify-center">
                    <Select value={quizMode} onValueChange={setQuizMode}>
                      <SelectTrigger className="w-[200px]">
                        <SelectValue placeholder="出題モード" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="normal">通常</SelectItem>
                        <SelectItem value="weak">苦手単語</SelectItem>
                        <SelectItem value="lastIncorrect">前回ミス</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>


                    <Button size="lg" onClick={startQuiz} className="w-full md:w-auto px-12 h-12 text-lg">
                        <Play className="w-4 h-4 mr-2" />
                        クイズを開始
                    </Button>
                </CardContent>
            </Card>
        )}

        {gameState === "start" && (
            // Fallback state, mostly unused now as we go setup -> playing
             <Card className="text-center p-8 border-none shadow-lg">
                <CardContent>
                    <Button onClick={() => setGameState("setup")}>セットアップに戻る</Button>
                </CardContent>
            </Card>
        )}

        {gameState === "playing" && questions.length > 0 && (
          <div className="space-y-8">
            <div className="flex items-center justify-between mb-4">
              <Button variant="ghost" size="sm" onClick={() => setGameState("setup")} className="p-0 h-auto hover:bg-transparent hover:text-primary">
                    ← 終了
              </Button>
              <span className="font-mono text-sm text-muted-foreground">
                第 {questionIndex + 1} 問 / 全 {TOTAL_QUESTIONS} 問
              </span>
              <span className="font-mono text-sm font-bold text-primary">
                スコア: {score}
              </span>
            </div>
            
            <Progress value={((questionIndex) / TOTAL_QUESTIONS) * 100} className="h-2 mb-8" />

            <Card className="border-none shadow-md overflow-hidden">
              <div className="bg-primary/5 p-8 text-center border-b border-primary/10">
                <h3 className="text-xl md:text-2xl font-medium text-foreground leading-relaxed">
                  "{currentQuestion.meaning}"
               </h3>

                
                {lastAnswer && (
                  <p className="text-xs text-muted-foreground mt-2">
                    前回：
                    {lastAnswer.result === "correct" ? "正解" : "不正解"}
                    （{formatTimeAgo(lastAnswer.timestamp)}）
                  </p>
                )}

               
                {accuracy !== null && (
                  <p className="text-xs text-muted-foreground mt-1">
                    直近正答率：{accuracy}%
                  </p>
                )}

              </div>
              
              <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentQuestion.options.map((option: string, idx: number) => {
                  const isSelected = selectedAnswer === option;
                  const isTarget = option === currentQuestion.target;
                  
                  // Check if already in my wordbook or just bookmarked in this session
                  const isBookmarked = isMyWord(option) || bookmarkedWords.includes(option);

                  let className = "h-16 text-lg font-serif justify-start px-6 hover:bg-muted relative group pr-12"; 
                  
                  if (isAnswered) {
                    if (isTarget) {
                        className += " bg-green-100 border-green-500 text-green-700 hover:bg-green-100";
                    } else if (isSelected && !isTarget) {
                        className += " bg-red-100 border-red-500 text-red-700 hover:bg-red-100";
                    } else {
                        className += " opacity-50";
                    }
                  } else if (isSelected) {
                    className += " border-primary bg-primary/5";
                  }

                  return (
                    <div key={idx} className="relative">
                      <Button
                        variant="outline"
                        className={className + " w-full"}
                        onClick={() => handleAnswer(option)}
                        disabled={isAnswered}
                      >
                        <span className="mr-3 text-sm font-sans text-muted-foreground opacity-70">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        {option}
                        {isAnswered && isTarget && (
                          <CheckCircle2 className="ml-auto w-5 h-5 text-green-600" />
                        )}
                        {isAnswered && isSelected && !isTarget && (
                          <XCircle className="ml-auto w-5 h-5 text-red-600" />
                        )}
                      </Button>
                      
                      {(isAnswered || true) && (
                        <Button
                          size="icon"
                          variant="ghost"
                          className={`absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 z-10 transition-opacity ${
                            isBookmarked ? "opacity-100 text-amber-500" : "opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-amber-500"
                          }`}
                          onClick={(e) => handleBookmark(option, e)}
                          title="my単語帳に追加"
                        >
                          {isBookmarked ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
                        </Button>
                      )}
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>
        )}

        {gameState === "finished" && (
          <Card className="text-center p-8 border-none shadow-lg animate-in zoom-in-95 duration-500">
            <CardHeader>
              <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trophy className="w-12 h-12 text-yellow-600" />
              </div>
              <CardTitle className="text-4xl font-serif mb-2">クイズ終了！</CardTitle>
              <p className="text-xl text-muted-foreground mb-4">
                スコア: {TOTAL_QUESTIONS} 点中 <span className="font-bold text-foreground">{score}</span> 点
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-muted rounded-lg max-w-sm mx-auto">
                <p className="text-sm text-muted-foreground">
                  {score >= 8 ? "素晴らしい！あなたは語彙マスターです。" : 
                   score >= 5 ? "よくできました！この調子で続けましょう。" : 
                   "諦めずに学習を続けましょう！"}
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
                <Button size="lg" onClick={startQuiz} className="gap-2">
                  <RefreshCw className="w-4 h-4" />
                  もう一度挑戦
                </Button>
                <Button variant="outline" size="lg" onClick={() => window.location.href = "/"}>
                  ダッシュボードに戻る
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );}

