import { useState, useMemo } from "react";
import { Layout } from "@/components/Layout";
import { getAllWords } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function WordList() {
  const [search, setSearch] = useState("");
  const allWords = getAllWords();
  
  const filteredWords = useMemo(() => {
    const term = search.toLowerCase();
    return Object.entries(allWords).filter(([word, data]) => {
      return (
        word.toLowerCase().includes(term) ||
        data.meaning.includes(term)
      );
    });
  }, [search, allWords]);

  const getLevelColor = (level: string) => {
    switch (level) {
      case "A1": return "bg-green-100 text-green-700 border-green-200";
      case "A2": return "bg-emerald-100 text-emerald-700 border-emerald-200";
      case "B1": return "bg-blue-100 text-blue-700 border-blue-200";
      case "B2": return "bg-indigo-100 text-indigo-700 border-indigo-200";
      case "C1": return "bg-purple-100 text-purple-700 border-purple-200";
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
              全単語データベースの閲覧・検索 ({Object.keys(allWords).length}語)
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
                <TableHead className="w-[100px] font-semibold">品詞</TableHead>
                <TableHead className="font-semibold">意味</TableHead>
                <TableHead className="hidden md:table-cell font-semibold">例文</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredWords.length > 0 ? (
                filteredWords.map(([word, data]) => (
                  <TableRow key={word} className="group hover:bg-muted/30">
                    <TableCell>
                      <Badge variant="outline" className={`${getLevelColor(data.level)} border font-mono`}>
                        {data.level}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium font-serif text-lg text-primary">
                      {word}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="font-mono text-xs">
                        {data.noun !== "-" ? "名詞" : "形容詞"}
                      </Badge>
                    </TableCell>
                    <TableCell>{data.meaning}</TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground italic">
                      "{data.example}"
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                    "{search}" に一致する単語が見つかりませんでした
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        
        <div className="text-sm text-muted-foreground text-center">
          全 {Object.keys(allWords).length} 語中 {filteredWords.length} 語を表示
        </div>
      </div>
    </Layout>
  );
}
