import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { WordCard } from "@/components/WordCard";
import { WORD_DATABASE, WordData } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Learn() {
  // Convert object to array for easier navigation
  const wordList = Object.entries(WORD_DATABASE);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [sessionStats, setSessionStats] = useState({ correct: 0, incorrect: 0 });

  const [currentWord, currentData] = wordList[currentIndex];
  const progress = ((currentIndex + 1) / wordList.length) * 100;

  const handleNext = (known: boolean) => {
    setDirection(1);
    setIsFlipped(false);
    
    // Small delay to allow flip animation to reset if needed
    setTimeout(() => {
      if (currentIndex < wordList.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setSessionStats(prev => ({
          ...prev,
          [known ? 'correct' : 'incorrect']: prev[known ? 'correct' : 'incorrect'] + 1
        }));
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
  }, [currentIndex]);

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-8 flex flex-col min-h-[80vh]">
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Word {currentIndex + 1} of {wordList.length}</span>
            <span>{Math.round(progress)}% Complete</span>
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
              <WordCard
                word={currentWord}
                data={currentData as WordData}
                isFlipped={isFlipped}
                onFlip={() => setIsFlipped(!isFlipped)}
              />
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
             Still learning
           </Button>
           
           <Button 
             variant="outline" 
             size="lg" 
             className="h-14 border-primary/20 text-primary hover:text-primary hover:bg-primary/10 hover:border-primary/50"
             onClick={() => handleNext(true)}
           >
             <CheckCircle2 className="w-5 h-5 mr-2" />
             Got it
           </Button>
        </div>
        
        <div className="text-center text-xs text-muted-foreground">
          Press <kbd className="px-1 py-0.5 rounded bg-muted border font-mono">Space</kbd> to flip, <kbd className="px-1 py-0.5 rounded bg-muted border font-mono">Arrows</kbd> to navigate
        </div>
      </div>
    </Layout>
  );
}
