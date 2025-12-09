import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { WORD_DATABASE } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, RefreshCw, Trophy } from "lucide-react";
import confetti from "canvas-confetti";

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
    }, 1500);
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto flex flex-col min-h-[80vh] justify-center">
        {gameState === "start" && (
          <Card className="text-center p-8 border-none shadow-lg">
            <CardHeader>
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-10 h-10 text-primary" />
              </div>
              <CardTitle className="text-4xl font-serif mb-2">Vocabulary Quiz</CardTitle>
              <p className="text-muted-foreground">
                Test your knowledge with {TOTAL_QUESTIONS} questions.
                Identify the correct word for each meaning.
              </p>
            </CardHeader>
            <CardContent>
              <Button size="lg" onClick={startQuiz} className="w-full md:w-auto px-12 h-12 text-lg">
                Start Quiz
              </Button>
            </CardContent>
          </Card>
        )}

        {gameState === "playing" && questions.length > 0 && (
          <div className="space-y-8">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-sm text-muted-foreground">
                Question {questionIndex + 1}/{TOTAL_QUESTIONS}
              </span>
              <span className="font-mono text-sm font-bold text-primary">
                Score: {score}
              </span>
            </div>
            
            <Progress value={((questionIndex) / TOTAL_QUESTIONS) * 100} className="h-2 mb-8" />

            <Card className="border-none shadow-md overflow-hidden">
              <div className="bg-primary/5 p-8 text-center border-b border-primary/10">
                <h3 className="text-xl md:text-2xl font-medium text-foreground leading-relaxed">
                  "{questions[questionIndex].meaning}"
                </h3>
              </div>
              
              <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {questions[questionIndex].options.map((option: string, idx: number) => {
                  const isSelected = selectedAnswer === option;
                  const isTarget = option === questions[questionIndex].target;
                  
                  let variant = "outline";
                  let className = "h-16 text-lg font-serif justify-start px-6 hover:bg-muted";
                  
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
                    <Button
                      key={idx}
                      variant="outline"
                      className={className}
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
              <CardTitle className="text-4xl font-serif mb-2">Quiz Complete!</CardTitle>
              <p className="text-xl text-muted-foreground mb-4">
                You scored <span className="font-bold text-foreground">{score}</span> out of {TOTAL_QUESTIONS}
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-muted rounded-lg max-w-sm mx-auto">
                <p className="text-sm text-muted-foreground">
                  {score >= 8 ? "Outstanding! You're a vocabulary master." : 
                   score >= 5 ? "Good job! Keep practicing." : 
                   "Keep studying, you'll get there!"}
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
                <Button size="lg" onClick={startQuiz} className="gap-2">
                  <RefreshCw className="w-4 h-4" />
                  Try Again
                </Button>
                <Button variant="outline" size="lg" onClick={() => window.location.href = "/"}>
                  Back to Dashboard
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}
