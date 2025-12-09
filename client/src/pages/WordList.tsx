import { useState, useMemo } from "react";
import { Layout } from "@/components/Layout";
import { WORD_DATABASE } from "@/lib/data";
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
  
  const filteredWords = useMemo(() => {
    const term = search.toLowerCase();
    return Object.entries(WORD_DATABASE).filter(([word, data]) => {
      return (
        word.toLowerCase().includes(term) ||
        data.meaning.includes(term)
      );
    });
  }, [search]);

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-serif">Word Library</h1>
            <p className="text-muted-foreground">
              Browse and search the complete vocabulary database
            </p>
          </div>
          
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search words or meanings..." 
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
                <TableHead className="w-[180px] font-semibold">Word</TableHead>
                <TableHead className="w-[100px] font-semibold">Type</TableHead>
                <TableHead className="font-semibold">Meaning</TableHead>
                <TableHead className="hidden md:table-cell font-semibold">Example</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredWords.length > 0 ? (
                filteredWords.map(([word, data]) => (
                  <TableRow key={word} className="group hover:bg-muted/30">
                    <TableCell className="font-medium font-serif text-lg text-primary">
                      {word}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="font-mono text-xs">
                        {data.noun !== "-" ? "noun" : "adj"}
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
                  <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                    No words found matching "{search}"
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        
        <div className="text-sm text-muted-foreground text-center">
          Showing {filteredWords.length} of {Object.keys(WORD_DATABASE).length} words
        </div>
      </div>
    </Layout>
  );
}
