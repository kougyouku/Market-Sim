import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { WordData } from "@/lib/data";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface WordCardProps {
  word: string;
  data: WordData;
  isFlipped: boolean;
  onFlip: () => void;
}

export function WordCard({ word, data, isFlipped, onFlip }: WordCardProps) {
  return (
    <div className="w-full max-w-xl mx-auto h-[400px] perspective-1000 group">
      <motion.div
        className="w-full h-full relative transform-style-3d transition-all duration-500"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
      >

        {/* Front Face */}
    
        <div
          className="absolute inset-0 w-full h-full bg-card rounded-2xl shadow-xl border border-border/50 p-8 flex flex-col items-center justify-center backface-hidden cursor-pointer"
          onClick={onFlip}
        >
          <div className="absolute top-6 right-6">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
              <Volume2 className="w-5 h-5" />
            </Button>
          </div>
          
          <div className="text-center space-y-4">
             <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium tracking-wider uppercase">
               英語
             </span>
            <h2 className="text-5xl md:text-6xl font-bold font-serif text-foreground tracking-tight">
              <Tooltip>
                <TooltipTrigger asChild>
                  <span className="underline decoration-dotted cursor-help">
                    {word}
                  </span>
                </TooltipTrigger>
                <TooltipContent className="max-w-xs">
                  <p className="text-sm italic">
                    {data.example}
                  </p>
                </TooltipContent>

              </Tooltip>
            </h2>

            <p className="text-muted-foreground text-sm italic">
              クリック：意味を表示
            </p>
            <p className="text-muted-foreground text-sm italic">
              ホバー：例文ヒント
            </p>
          </div>
          
          <div className="absolute bottom-6 w-full flex justify-center">
             <div className="w-12 h-1 rounded-full bg-muted"></div>
          </div>
        </div>

        {/* Back Face */}
        <div
          className="absolute inset-0 w-full h-full bg-card rounded-2xl shadow-xl border border-border/50 p-8 flex flex-col backface-hidden rotate-y-180 cursor-pointer overflow-y-auto"
          onClick={onFlip}
        >
          <div className="absolute top-6 right-6">
            <RotateCw className="w-5 h-5 text-muted-foreground" />
          </div>

          <div className="flex-1 flex flex-col justify-center space-y-6">
            <div>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">意味</span>
              <p className="text-2xl font-medium font-serif text-primary mt-1">
                {data.meaning}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                 <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">名詞形</span>
                 <p className="text-lg font-mono text-foreground mt-1">
                   {data.noun !== "-" ? data.noun : <span className="text-muted-foreground">-</span>}
                 </p>
              </div>
              <div>
                 <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">形容詞形</span>
                 <p className="text-lg font-mono text-foreground mt-1">
                   {data.adjective !== "-" ? data.adjective : <span className="text-muted-foreground">-</span>}
                 </p>
              </div>
            </div>

            <div className="bg-muted/30 p-4 rounded-lg border border-border/50">
               <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">例文</span>
               <p className="text-lg text-foreground italic font-serif leading-relaxed">
                 "{data.example}"
               </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
