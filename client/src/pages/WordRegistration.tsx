import { useState } from "react";
import { Layout } from "@/components/Layout";
import { addToMyWords, mockFetchWordDetails } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, Plus, Sparkles, PlusCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function WordRegistration() {
  const [newWordInput, setNewWordInput] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const { toast } = useToast();

  const handleAddWord = async () => {
    const word = newWordInput.trim().toLowerCase();
    if (!word) return;

    setIsAdding(true);
    try {
      // Simulate fetching details
      const details = await mockFetchWordDetails(word);
      
      // Add to local storage (both myWordbook list and userWordData for global list)
      addToMyWords(word, details);
      
      setNewWordInput("");
      toast({
        title: "単語を登録しました",
        description: `"${word}" をデータベースとmy単語帳に追加しました。`,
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

  return (
    <Layout>
      <div className="space-y-8 max-w-2xl mx-auto mt-10">
        <div className="text-center">
          <h1 className="text-3xl font-bold font-serif mb-2 flex items-center justify-center gap-2">
            <PlusCircle className="w-8 h-8 text-primary" />
            単語登録
          </h1>
          <p className="text-muted-foreground">
            新しい単語をデータベースに追加します。
            <br/>
            登録された単語は「単語リスト」や「クイズ」にも反映されます。
          </p>
        </div>

        <Card className="border-dashed border-2 bg-muted/30">
          <CardContent className="p-8">
            <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              新しい単語を追加
            </h2>
            <div className="flex flex-col gap-4">
              <div className="flex gap-3">
                <Input
                  placeholder="追加したい英単語を入力..."
                  value={newWordInput}
                  onChange={(e) => setNewWordInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddWord()}
                  className="bg-background h-12 text-lg"
                />
              </div>
              <Button 
                onClick={handleAddWord} 
                disabled={isAdding || !newWordInput.trim()}
                className="w-full h-12 text-lg"
              >
                {isAdding ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    検索して登録中...
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5 mr-2" />
                    追加 (自動入力)
                  </>
                )}
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
              ※ 単語を入力するだけで、意味・品詞・例文を自動で取得して登録します。
              登録された単語は自動的に「my単語帳」にも追加されます。
            </p>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
