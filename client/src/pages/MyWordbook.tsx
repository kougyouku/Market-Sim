import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { getMyWords, removeFromMyWords, addToMyWords, mockFetchWordDetails, WordData, WORD_DATABASE } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trash2, Plus, Search, Loader2, Sparkles, BookMarked } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function MyWordbook() {
  const [myWords, setMyWords] = useState<string[]>([]);
  const [newWordInput, setNewWordInput] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setMyWords(getMyWords());
  }, []);

  const handleAddWord = async () => {
    const word = newWordInput.trim().toLowerCase();
    if (!word) return;

    if (myWords.includes(word)) {
      toast({
        title: "既に追加されています",
        description: `"${word}" は既にmy単語帳にあります。`,
        variant: "destructive",
      });
      return;
    }

    setIsAdding(true);
    try {
      // Simulate fetching details
      const details = await mockFetchWordDetails(word);
      
      // Add to local storage
      addToMyWords(word);
      
      // If the word isn't in our static DB, we might want to temporarily add it 
      // to the runtime WORD_DATABASE so it displays correctly in the list.
      // (For this prototype, we'll just force a re-render and rely on the detail fetcher in the list item)
      if (!WORD_DATABASE[word]) {
         WORD_DATABASE[word] = details; 
      }

      setMyWords(getMyWords());
      setNewWordInput("");
      toast({
        title: "単語を追加しました",
        description: `"${word}" をmy単語帳に追加しました。自動入力完了！`,
      });
    } catch (error) {
      toast({
        title: "エラー",
        description: "単語の追加に失敗しました。",
        variant: "destructive",
      });
    } finally {
      setIsAdding(false);
    }
  };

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
        <div>
          <h1 className="text-3xl font-bold font-serif mb-2 flex items-center gap-2">
            <BookMarked className="w-8 h-8 text-primary" />
            my単語帳
          </h1>
          <p className="text-muted-foreground">
            クイズで気になった単語や、自分で追加した単語を管理しましょう。
          </p>
        </div>

        {/* Add New Word Section */}
        <Card className="border-dashed border-2 bg-muted/30">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              新しい単語を追加
            </h2>
            <div className="flex gap-3">
              <Input
                placeholder="追加したい英単語を入力..."
                value={newWordInput}
                onChange={(e) => setNewWordInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddWord()}
                className="bg-background"
              />
              <Button onClick={handleAddWord} disabled={isAdding || !newWordInput.trim()}>
                {isAdding ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    検索中...
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 mr-2" />
                    追加 (自動入力)
                  </>
                )}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              ※ 単語を入力するだけで、意味・品詞・例文を自動で取得して登録します。
            </p>
          </CardContent>
        </Card>

        {/* Word List */}
        <div className="grid gap-4">
          {myWords.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground bg-muted/20 rounded-xl border border-dashed">
              <BookMarked className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p>まだ単語が登録されていません。</p>
              <p className="text-sm">クイズの結果画面や上のフォームから追加してください。</p>
            </div>
          ) : (
            myWords.map((word) => (
              <WordListItem key={word} word={word} onRemove={() => handleRemoveWord(word)} />
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}

function WordListItem({ word, onRemove }: { word: string; onRemove: () => void }) {
  // In a real app, this data would come from the store or API. 
  // Here we grab it from our DB (which might have been updated by the "Add" function).
  const data = WORD_DATABASE[word] || {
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
