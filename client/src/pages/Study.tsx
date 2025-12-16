import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { WordCard } from "@/components/WordCard";
import { getAllWords, WordData } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Learn() {
  const [sessionState, setSessionState] = useState<"setup" | "learning">("setup");
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [learningWords, setLearningWords] = useState<[string, WordData][]>([]);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [direction, setDirection] = useState(0);
  const [sessionStats, setSessionStats] = useState({ correct: 0, incorrect: 0 });

  const startSession = () => {
    const allWords = getAllWords();
    let filtered = Object.entries(allWords);
    
    if (selectedLevel !== "all") {
      filtered = filtered.filter(([_, data]) => data.level === selectedLevel);
    }
    
    // Shuffle
    filtered = filtered.sort(() => Math.random() - 0.5).slice(0, 20); // Limit to 20 words per session
    
    if (filtered.length === 0) {
        alert("選択されたレベルの単語が見つかりませんでした。");
        return;
    }

    setLearningWords(filtered);
    setCurrentIndex(0);
    setSessionStats({ correct: 0, incorrect: 0 });
    setSessionState("learning");
  };

  // Learning logic
  const currentWordEntry = learningWords[currentIndex];
  // currentWordEntry might be undefined if list is empty or index out of bounds, though startSession handles empty
  const currentWord = currentWordEntry ? currentWordEntry[0] : "";
  const currentData = currentWordEntry ? currentWordEntry[1] : null;
  
  const progress = learningWords.length > 0 ? ((currentIndex + 1) / learningWords.length) * 100 : 0;

  const handleNext = (known: boolean) => {
    setDirection(1);
    setIsFlipped(false);
    
    setTimeout(() => {
      if (currentIndex < learningWords.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setSessionStats(prev => ({
          ...prev,
          [known ? 'correct' : 'incorrect']: prev[known ? 'correct' : 'incorrect'] + 1
        }));
      } else {
        // End of session logic could go here
        alert("セッション終了！");
        setSessionState("setup");
      }
    }, 150);
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setDirection(-1);
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex(prev => prev - 1), 150);
    }
  };

  useEffect(() => {
    if (sessionState !== "learning") return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        setIsFlipped(prev => !prev);
        e.preventDefault();
      } else if (e.code === "ArrowRight") {
        handleNext(true);
      } else if (e.code === "ArrowLeft") {
        handlePrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, sessionState]);

  if (sessionState === "setup") {
    return (
        <Layout>
            <div className="max-w-xl mx-auto mt-20">
                <Card>
                    <CardContent className="p-8 text-center space-y-6">
                        <h1 className="text-3xl font-serif font-bold">学習セッションを開始</h1>
                        <p className="text-muted-foreground">学習したいレベルを選択してください</p>
                        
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

                        <Button size="lg" onClick={startSession} className="w-full">
                            <Play className="w-4 h-4 mr-2" />
                            スタート
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-8 flex flex-col min-h-[80vh]">
        <div className="space-y-4">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
                <Button variant="ghost" size="sm" onClick={() => setSessionState("setup")} className="p-0 h-auto hover:bg-transparent hover:text-primary">
                    ← 戻る
                </Button>
                <span>{learningWords.length} 語中 {currentIndex + 1} 語目</span>
                <span>{Math.round(progress)}% 完了</span>
            </div>
            <Progress value={progress} className="h-2" />
        </div>

        <div className="flex-1 flex items-center justify-center relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              initial={{ opacity: 0, x: direction * 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -50 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              {currentData && (
                  <WordCard
                    word={currentWord}
                    data={currentData}
                    isFlipped={isFlipped}
                    onFlip={() => setIsFlipped(!isFlipped)}
                  />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-8">
           <Button 
             variant="outline" 
             size="lg" 
             className="h-14 border-destructive/20 text-destructive hover:text-destructive hover:bg-destructive/10 hover:border-destructive/50"
             onClick={() => handleNext(false)}
           >
             <XCircle className="w-5 h-5 mr-2" />
             まだ覚える
           </Button>
           
           <Button 
             variant="outline" 
             size="lg" 
             className="h-14 border-primary/20 text-primary hover:text-primary hover:bg-primary/10 hover:border-primary/50"
             onClick={() => handleNext(true)}
           >
             <CheckCircle2 className="w-5 h-5 mr-2" />
             覚えた
           </Button>
        </div>
        
        <div className="text-center text-xs text-muted-foreground">
          Spaceキーで裏返す、矢印キーで移動
        </div>
      </div>
    </Layout>
  );
}
