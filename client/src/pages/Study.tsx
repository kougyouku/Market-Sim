import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { WordCard } from "@/components/WordCard";
import { getAllWords, WordData, updateWordProgress } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, Play, Layers, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import confetti from "canvas-confetti";

export default function Study() {
  const [sessionState, setSessionState] = useState<"setup" | "learning" | "complete">("setup");
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [learningWords, setLearningWords] = useState<[string, WordData][]>([]);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [direction, setDirection] = useState(0);
  const [sessionStats, setSessionStats] = useState({ understood: 0, needsReview: 0 });

  const startSession = () => {
    const allWords = getAllWords();
    let filtered = Object.entries(allWords);
    
    if (selectedLevel !== "all") {
      filtered = filtered.filter(([_, data]) => data.level === selectedLevel);
    }
    
    filtered = filtered.sort(() => Math.random() - 0.5).slice(0, 15);
    
    if (filtered.length === 0) {
        alert("選択されたレベルの単語が見つかりませんでした。");
        return;
    }

    setLearningWords(filtered);
    setCurrentIndex(0);
    setSessionStats({ understood: 0, needsReview: 0 });
    setSessionState("learning");
  };

  const currentWordEntry = learningWords[currentIndex];
  const currentWord = currentWordEntry ? currentWordEntry[0] : "";
  const currentData = currentWordEntry ? currentWordEntry[1] : null;
  
  const progressValue = learningWords.length > 0 ? ((currentIndex + 1) / learningWords.length) * 100 : 0;

  const handleNext = (understood: boolean) => {
    if (!currentWord) return;

    updateWordProgress(currentWord, understood);

    setDirection(1);
    setIsFlipped(false);
    
    setSessionStats(prev => ({
      understood: prev.understood + (understood ? 1 : 0),
      needsReview: prev.needsReview + (understood ? 0 : 1)
    }));
    
    setTimeout(() => {
      if (currentIndex < learningWords.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        setSessionState("complete");
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      }
    }, 150);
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
        handleNext(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, sessionState, currentWord]);

  if (sessionState === "complete") {
    return (
      <Layout>
        <div className="max-w-xl mx-auto mt-10">
          <Card className="border-2 border-primary/20 shadow-xl">
            <CardContent className="pt-10 text-center space-y-6">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <BookOpen className="w-10 h-10 text-primary" />
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-bold font-serif">学習セッション完了！</h2>
                <p className="text-muted-foreground">
                  語源を理解すると、未知の単語も推測できるようになります。
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 py-4">
                <div className="bg-emerald-50 p-4 rounded-lg">
                  <div className="text-3xl font-bold text-emerald-600">{sessionStats.understood}</div>
                  <div className="text-sm text-emerald-700">理解した</div>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <div className="text-3xl font-bold text-orange-600">{sessionStats.needsReview}</div>
                  <div className="text-sm text-orange-700">復習が必要</div>
                </div>
              </div>
              <Button className="w-full text-lg" onClick={() => {
                setSessionState("setup");
                setCurrentIndex(0);
              }}>
                メニューに戻る
              </Button>
            </CardContent>
          </Card>
        </div>
      </Layout>
    );
  }

  if (sessionState === "setup") {
    return (
        <Layout>
            <div className="max-w-2xl mx-auto mt-10 space-y-8">
              <div className="text-center space-y-2">
                <h1 className="text-4xl font-bold font-serif">学習モード</h1>
                <p className="text-muted-foreground text-lg">
                  語源から「なぜその意味になるのか」を理解する
                </p>
              </div>

              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Layers className="w-5 h-5 text-primary" />
                    語源学習のポイント
                  </CardTitle>
                  <CardDescription>
                    接頭辞・語根・接尾辞を理解すると、初見の単語も意味を推測できます
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-3 text-center text-sm">
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <div className="font-bold text-blue-700">un-, in-, dis-</div>
                      <div className="text-blue-600 text-xs">否定</div>
                    </div>
                    <div className="bg-emerald-50 p-3 rounded-lg">
                      <div className="font-bold text-emerald-700">re-, pre-, post-</div>
                      <div className="text-emerald-600 text-xs">時間・順序</div>
                    </div>
                    <div className="bg-purple-50 p-3 rounded-lg">
                      <div className="font-bold text-purple-700">-able, -tion, -ment</div>
                      <div className="text-purple-600 text-xs">品詞変化</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
                
              <Card>
                <CardContent className="p-6 space-y-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">学習レベルを選択</label>
                      <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                          <SelectTrigger className="w-full">
                              <SelectValue placeholder="レベルを選択" />
                          </SelectTrigger>
                          <SelectContent>
                              <SelectItem value="all">すべてのレベル</SelectItem>
                              <SelectItem value="A1">A1 (初級)</SelectItem>
                              <SelectItem value="A2">A2 (初級後半)</SelectItem>
                              <SelectItem value="B1">B1 (中級)</SelectItem>
                              <SelectItem value="B2">B2 (中級後半) ← 語源データ多数</SelectItem>
                              <SelectItem value="C1">C1 (上級)</SelectItem>
                              <SelectItem value="C2">C2 (熟達)</SelectItem>
                          </SelectContent>
                      </Select>
                    </div>

                    <Button size="lg" onClick={startSession} className="w-full h-14 text-lg">
                        <Play className="w-5 h-5 mr-2" />
                        学習を開始する
                    </Button>
                </CardContent>
              </Card>
            </div>
        </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-6 flex flex-col min-h-[80vh]">
        <div className="space-y-4">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
                <Button variant="ghost" size="sm" onClick={() => setSessionState("setup")} className="p-0 h-auto hover:bg-transparent hover:text-primary">
                    ← 戻る
                </Button>
                <span>{learningWords.length} 語中 {currentIndex + 1} 語目</span>
                <span>{Math.round(progressValue)}% 完了</span>
            </div>
            <Progress value={progressValue} className="h-2" />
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

        <div className="grid grid-cols-2 gap-4 pt-4">
           <Button 
             variant="outline" 
             size="lg" 
             className="h-14 border-orange-200 text-orange-700 hover:text-orange-800 hover:bg-orange-50 hover:border-orange-300"
             onClick={() => handleNext(false)}
           >
             <XCircle className="w-5 h-5 mr-2" />
             まだ不安
           </Button>
           
           <Button 
             size="lg" 
             className="h-14 bg-emerald-600 hover:bg-emerald-700"
             onClick={() => handleNext(true)}
           >
             <CheckCircle2 className="w-5 h-5 mr-2" />
             理解した！
           </Button>
        </div>
        
        <div className="text-center text-xs text-muted-foreground">
          Spaceキーで裏返す、矢印キーで回答
        </div>
      </div>
    </Layout>
  );
}
