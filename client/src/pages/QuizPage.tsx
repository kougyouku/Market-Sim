import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { WORD_DATABASE, addToMyWords, isMyWord } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, RefreshCw, Trophy, Bookmark, BookmarkCheck } from "lucide-react";
import confetti from "canvas-confetti";
import { useToast } from "@/hooks/use-toast";

interface Question {
  target: string;
  meaning: string;
  options: string[];
}

export default function QuizPage() {
  const [gameState, setGameState] = useState<"start" | "playing" | "finished">("start");
  const [score, setScore] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [bookmarkedWords, setBookmarkedWords] = useState<string[]>([]);
  const { toast } = useToast();

  const TOTAL_QUESTIONS = 10;

  const startQuiz = () => {
    // Generate questions
    const allWords = Object.keys(WORD_DATABASE);
    const newQuestions: Question[] = [];
    
    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
      const targetWord = allWords[Math.floor(Math.random() * allWords.length)];
      const targetData = WORD_DATABASE[targetWord];
      
      // Get 3 distractors
      const distractors: string[] = [];
      while (distractors.length < 3) {
        const randomWord = allWords[Math.floor(Math.random() * allWords.length)];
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
    setBookmarkedWords([]); // Reset local session bookmarks
  };

  const handleAnswer = (answer: string) => {
    if (isAnswered) return;
    
    setSelectedAnswer(answer);
    setIsAnswered(true);
    
    const isCorrect = answer === questions[questionIndex].target;
    if (isCorrect) {
      setScore(prev => prev + 1);
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.7 },
        colors: ['#FFD700', '#4CAF50']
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
                origin: { y: 0.6 }
            });
        }
      }
    }, 2000); // Slightly longer delay to allow time to bookmark
  };

  const handleBookmark = (word: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering answer if clicking bookmark
    addToMyWords(word);
    setBookmarkedWords(prev => [...prev, word]);
    toast({
      title: "保存しました",
      description: `"${word}" をmy単語帳に追加しました。`,
    });
  };

  const currentQuestion = questions[questionIndex];

  return (
    <Layout>
      <div className="max-w-2xl mx-auto flex flex-col min-h-[80vh] justify-center">
        {gameState === "start" && (
          <Card className="text-center p-8 border-none shadow-lg">
            <CardHeader>
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-10 h-10 text-primary" />
              </div>
              <CardTitle className="text-4xl font-serif mb-2">語彙力クイズ</CardTitle>
              <p className="text-muted-foreground">
                {TOTAL_QUESTIONS}問のクイズで知識を試しましょう。
                意味に合う正しい単語を選んでください。
              </p>
            </CardHeader>
            <CardContent>
              <Button size="lg" onClick={startQuiz} className="w-full md:w-auto px-12 h-12 text-lg">
                クイズを開始
              </Button>
            </CardContent>
          </Card>
        )}

        {gameState === "playing" && questions.length > 0 && (
          <div className="space-y-8">
            <div className="flex items-center justify-between mb-4">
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
              </div>
              
              <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentQuestion.options.map((option: string, idx: number) => {
                  const isSelected = selectedAnswer === option;
                  const isTarget = option === currentQuestion.target;
                  
                  // Check if already in my wordbook or just bookmarked in this session
                  const isBookmarked = isMyWord(option) || bookmarkedWords.includes(option);

                  let variant = "outline";
                  let className = "h-16 text-lg font-serif justify-start px-6 hover:bg-muted relative group pr-12"; // Added pr-12 for bookmark button space
                  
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
                      
                      {/* Bookmark Button - Only show if answered or on hover */}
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
            {isAnswered && (
                <div className="text-center text-sm text-muted-foreground animate-in fade-in">
                    単語の横のマークをクリックするとmy単語帳に保存できます
                </div>
            )}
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
  );
}
