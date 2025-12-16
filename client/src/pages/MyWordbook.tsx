import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { getMyWords, removeFromMyWords, getAllWords } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trash2, BookMarked } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

export default function MyWordbook() {
  const [myWords, setMyWords] = useState<string[]>([]);
  const { toast } = useToast();
  // Get all words so we can show details
  const allWords = getAllWords();

  useEffect(() => {
    setMyWords(getMyWords());
  }, []);

  const handleRemoveWord = (word: string) => {
    removeFromMyWords(word);
    setMyWords(getMyWords());
    toast({
      title: "削除しました",
      description: `"${word}" をmy単語帳から削除しました。`,
    });
  };

  return (
    <Layout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold font-serif mb-2 flex items-center gap-2">
                <BookMarked className="w-8 h-8 text-primary" />
                my単語帳
              </h1>
              <p className="text-muted-foreground">
                ブックマークした単語や登録した単語の一覧です。
              </p>
            </div>
            <Link href="/add-word">
                <Button>単語を追加する</Button>
            </Link>
        </div>

        {/* Word List */}
        <div className="grid gap-4">
          {myWords.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground bg-muted/20 rounded-xl border border-dashed">
              <BookMarked className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p>まだ単語が登録されていません。</p>
              <p className="text-sm">クイズの結果画面や「単語登録」から追加してください。</p>
            </div>
          ) : (
            myWords.map((word) => (
              <WordListItem key={word} word={word} allWords={allWords} onRemove={() => handleRemoveWord(word)} />
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}

function WordListItem({ word, allWords, onRemove }: { word: string; allWords: any; onRemove: () => void }) {
  const data = allWords[word] || {
    meaning: "Loading...",
    noun: "-",
    adjective: "-",
    example: "-",
    level: "??"
  };

  return (
    <Card className="group hover:shadow-md transition-all duration-200">
      <CardContent className="p-4 flex items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-baseline gap-3 mb-1">
            <h3 className="text-xl font-bold font-serif text-primary">{word}</h3>
            <Badge variant="outline" className="text-xs font-mono text-muted-foreground">
              {data.level}
            </Badge>
            <span className="text-sm text-muted-foreground font-medium">
              {data.meaning}
            </span>
          </div>
          <p className="text-sm text-muted-foreground italic">
            "{data.example}"
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onRemove}
          className="text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
