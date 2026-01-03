import { useState, useMemo } from "react";
import { Layout } from "@/components/Layout";
import { getAllWords, getWordProgress, updateWordProgress } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Trophy, 
  Brain, 
  RefreshCcw, 
  AlertCircle, 
  Layers, 
  ArrowRight,
  CheckCircle2,
  XCircle,
  Clock
} from "lucide-react";
import confetti from "canvas-confetti";

type QuizMode = "all" | "weak" | "missed" | "low_accuracy" | "etymology";

export default function StudyQuiz() {
  const [mode, setMode] = useState<QuizMode | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const allWords = getAllWords();
  const progress = getWordProgress();

  const quizWords = useMemo(() => {
    const words = Object.entries(allWords);
    if (!mode) return [];

    let filtered = words;
    switch (mode) {
      case "weak":
        filtered = words.filter(([word]) => (progress[word]?.stabilityScore || 0) < 50);
        break;
      case "missed":
        filtered = words.filter(([word]) => progress[word]?.history.some(h => !h.isCorrect));
        break;
      case "low_accuracy":
        filtered = words.filter(([word]) => (progress[word]?.recentSuccessRate || 0) <= 50);
        break;
      case "etymology":
        filtered = words.filter(([_, data]) => !!data.etymology);
        break;
    }

    return filtered.sort(() => Math.random() - 0.5).slice(0, 10);
  }, [mode, allWords, progress]);

  const currentWord = quizWords[currentIndex];

  const handleAnswer = (isCorrect: boolean) => {
    if (!currentWord) return;
    updateWordProgress(currentWord[0], isCorrect);
    if (isCorrect) setScore(s => s + 1);
    
    if (currentIndex + 1 < quizWords.length) {
      setCurrentIndex(currentIndex + 1);
      setShowAnswer(false);
    } else {
      setCompleted(true);
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }
  };

  if (!mode) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold font-serif">理解を深める学習</h1>
            <p className="text-muted-foreground text-lg italic">
              「覚える」のではなく「なぜそうなるか」を掴む。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <QuizOption 
              icon={<Brain className="w-8 h-8 text-blue-500" />}
              title="総合復習"
              description="全単語からランダムに出題。基礎を固めます。"
              onClick={() => setMode("all")}
            />
            <QuizOption 
              icon={<AlertCircle className="w-8 h-8 text-orange-500" />}
              title="苦手克服"
              description="定着度が低い単語を重点的に。紙の単語帳の付箋と同じ感覚。"
              onClick={() => setMode("weak")}
            />
            <QuizOption 
              icon={<RefreshCcw className="w-8 h-8 text-red-500" />}
              title="前回ミス復習"
              description="直近で間違えた単語のみ。記憶の鮮度が良いうちに。"
              onClick={() => setMode("missed")}
            />
            <QuizOption 
              icon={<Layers className="w-8 h-8 text-purple-500" />}
              title="語構造マスター"
              description="接頭辞・語根で分類。未知の単語も推測できる力を。"
              onClick={() => setMode("etymology")}
            />
          </div>
        </div>
      </Layout>
    );
  }

  if (completed) {
    return (
      <Layout>
        <Card className="max-w-xl mx-auto border-2 border-primary/20 shadow-xl">
          <CardContent className="pt-10 text-center space-y-6">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <Trophy className="w-10 h-10 text-primary" />
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-bold font-serif">学習完了！</h2>
              <p className="text-muted-foreground">
                理解がまた一歩深まりました。
              </p>
            </div>
            <div className="text-5xl font-bold text-primary">
              {score} <span className="text-2xl text-muted-foreground">/ {quizWords.length}</span>
            </div>
            <Button className="w-full text-lg" onClick={() => {
              setMode(null);
              setCompleted(false);
              setCurrentIndex(0);
              setScore(0);
            }}>
              メニューに戻る
            </Button>
          </CardContent>
        </Card>
      </Layout>
    );
  }

  if (quizWords.length === 0) {
    return (
      <Layout>
        <div className="text-center py-20 space-y-4">
          <p className="text-xl text-muted-foreground">条件に合う単語がまだありません。</p>
          <Button onClick={() => setMode(null)}>メニューに戻る</Button>
        </div>
      </Layout>
    );
  }

  const [word, data] = currentWord;
  const wordProg = progress[word];

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex justify-between items-center px-2">
          <Badge variant="secondary" className="px-3 py-1">
            {currentIndex + 1} / {quizWords.length}
          </Badge>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>直近正答率: {wordProg?.recentSuccessRate || 0}%</span>
          </div>
        </div>
        
        <Progress value={((currentIndex + 1) / quizWords.length) * 100} className="h-2" />

        <Card className="border-2 shadow-lg min-h-[400px] flex flex-col justify-between overflow-hidden">
          <CardHeader className="text-center pb-0">
            <div className="text-6xl font-serif font-bold text-primary tracking-tight mb-4">{word}</div>
            <CardDescription className="text-lg italic">"{data.example}"</CardDescription>
          </CardHeader>

          <CardContent className="pt-8">
            {!showAnswer ? (
              <Button 
                variant="outline" 
                className="w-full h-24 text-xl border-dashed border-2 hover:bg-primary/5 transition-colors"
                onClick={() => setShowAnswer(true)}
              >
                意味と語源を確認する
              </Button>
            ) : (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
                  <div className="text-sm font-bold text-primary mb-1">意味</div>
                  <div className="text-2xl font-bold">{data.meaning}</div>
                </div>

                {data.etymology && (
                  <div className="p-4 bg-emerald-50/50 rounded-lg border border-emerald-100">
                    <div className="text-sm font-bold text-emerald-700 mb-2 flex items-center gap-2">
                      <Layers className="w-4 h-4" />
                      語源の仕組み
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {data.etymology.prefix && <Badge variant="outline" className="bg-white">{data.etymology.prefix}</Badge>}
                      {data.etymology.root && <Badge variant="outline" className="bg-white">{data.etymology.root}</Badge>}
                      {data.etymology.suffix && <Badge variant="outline" className="bg-white">{data.etymology.suffix}</Badge>}
                    </div>
                    <p className="text-sm leading-relaxed text-emerald-900">
                      {data.etymology.explanation}
                    </p>
                  </div>
                )}

                {wordProg?.userNotes && (
                  <div className="p-4 bg-amber-50/50 rounded-lg border border-amber-100 italic text-sm text-amber-900">
                    <span className="font-bold not-italic mr-2">あなたのメモ:</span>
                    "{wordProg.userNotes}"
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <Button 
                    variant="outline" 
                    className="h-14 gap-2 border-red-200 text-red-700 hover:bg-red-50"
                    onClick={() => handleAnswer(false)}
                  >
                    <XCircle className="w-5 h-5" />
                    まだ不安
                  </Button>
                  <Button 
                    className="h-14 gap-2 bg-emerald-600 hover:bg-emerald-700"
                    onClick={() => handleAnswer(true)}
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    理解した！
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

function QuizOption({ icon, title, description, onClick }: { icon: React.ReactNode, title: string, description: string, onClick: () => void }) {
  return (
    <Card 
      className="group cursor-pointer hover:border-primary transition-all hover:shadow-md"
      onClick={onClick}
    >
      <CardHeader className="flex flex-row items-center gap-4">
        <div className="p-3 bg-muted rounded-xl group-hover:bg-primary/10 transition-colors">
          {icon}
        </div>
        <div>
          <CardTitle className="font-serif">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
      </CardHeader>
    </Card>
  );
}
