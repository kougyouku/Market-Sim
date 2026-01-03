import { useState, useMemo } from "react";
import { Layout } from "@/components/Layout";
import { getAllWords, getWordProgress, updateWordNotes } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Search, BookOpen, MessageSquare, History } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

export default function WordList() {
  const [search, setSearch] = useState("");
  const [editingWord, setEditingWord] = useState<string | null>(null);
  const [tempNotes, setTempNotes] = useState("");

  const allWords = getAllWords();
  const progress = getWordProgress();
  
  const filteredWords = useMemo(() => {
    const term = search.toLowerCase();
    return Object.entries(allWords).filter(([word, data]) => {
      return (
        word.toLowerCase().includes(term) ||
        data.meaning.includes(term)
      );
    });
  }, [search, allWords]);

  const handleSaveNotes = () => {
    if (editingWord) {
      updateWordNotes(editingWord, tempNotes);
      setEditingWord(null);
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "A1": return "bg-green-100 text-green-700 border-green-200";
      case "B2": return "bg-indigo-100 text-indigo-700 border-indigo-200";
      case "C2": return "bg-pink-100 text-pink-700 border-pink-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-serif">単語ライブラリ</h1>
            <p className="text-muted-foreground">
              「丸暗記」から「理解」へ。語源と自分のメモで深める。
            </p>
          </div>
          
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="単語や意味を検索..." 
              className="pl-9 bg-background"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="border rounded-lg bg-card shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-[80px] font-semibold">レベル</TableHead>
                <TableHead className="w-[180px] font-semibold">単語</TableHead>
                <TableHead className="font-semibold">意味・語源</TableHead>
                <TableHead className="w-[150px] font-semibold">学習状況</TableHead>
                <TableHead className="w-[100px] font-semibold text-right">メモ</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredWords.map(([word, data]) => {
                const wordProgress = progress[word];
                return (
                  <TableRow key={word} className="group hover:bg-muted/30">
                    <TableCell>
                      <Badge variant="outline" className={`${getLevelColor(data.level)} border font-mono`}>
                        {data.level}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="font-serif text-lg font-bold text-primary">{word}</div>
                      <div className="text-xs text-muted-foreground italic truncate max-w-[150px]">
                        {data.example}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium text-foreground">{data.meaning}</div>
                      {data.etymology && (
                        <div className="mt-1 text-xs text-muted-foreground bg-muted/50 p-2 rounded">
                          <span className="font-bold text-primary">語源: </span>
                          {data.etymology.prefix && <span className="text-blue-600">{data.etymology.prefix} + </span>}
                          {data.etymology.root && <span className="text-emerald-600">{data.etymology.root}</span>}
                          {data.etymology.suffix && <span className="text-purple-600"> + {data.etymology.suffix}</span>}
                          <p className="mt-1 leading-relaxed">{data.etymology.explanation}</p>
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      {wordProgress ? (
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs">
                            <History className="w-3 h-3" />
                            <span>定着度: {wordProgress.stabilityScore}%</span>
                          </div>
                          <div className="w-full bg-secondary h-1 rounded-full overflow-hidden">
                            <div 
                              className="bg-primary h-full transition-all" 
                              style={{ width: `${wordProgress.stabilityScore}%` }}
                            />
                          </div>
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground">未学習</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => {
                              setEditingWord(word);
                              setTempNotes(wordProgress?.userNotes || "");
                            }}
                          >
                            <MessageSquare className={`w-4 h-4 ${wordProgress?.userNotes ? "text-primary fill-primary/10" : "text-muted-foreground"}`} />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle className="font-serif text-2xl">{word} の学習メモ</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4 py-4">
                            <p className="text-sm text-muted-foreground">
                              紙の単語帳の余白のように、自分なりの覚え方や気づきを自由に書き込んでください。
                            </p>
                            <Textarea 
                              value={tempNotes}
                              onChange={(e) => setTempNotes(e.target.value)}
                              placeholder="例：接頭辞un-は「否定」だから、limit（制限）がないという意味。宇宙のイメージで覚える。"
                              className="min-h-[150px] font-sans text-base"
                            />
                            <Button className="w-full" onClick={handleSaveNotes}>
                              メモを保存する
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </Layout>
  );
}
