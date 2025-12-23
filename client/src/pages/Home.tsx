import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { WORD_DATABASE } from "@/lib/data";
import { ArrowRight, Trophy, Clock, Target, Flame } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Home() {
  const totalWords = Object.keys(WORD_DATABASE).length;
  // Mock data for dashboard
  const wordsLearned = 42;
  const streakDays = 5;
  const accuracy = 87;

  return (
    <Layout>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Market-Simとは？</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            市場の仕組みを操作しながら学ぶシミュレーターです。
            価格・需要・利益がどう変化するかを体感できます。
          </p>
          <Button onClick={() => setScenario("basic")}>
            まずは基本シナリオを試す
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-8">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-serif text-foreground mb-2">
              お帰りなさい、学習者さん
            </h1>
            <p className="text-muted-foreground">
              今日も語彙力を高めましょう！
            </p>
          </div>
          <Link href="/learn">
            <Button size="lg" className="group">
              今日の学習を始める
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            icon={Target}
            label="習得した単語"
            value={wordsLearned}
            subValue={`全 ${totalWords} 語中`}
            color="text-blue-600"
            bgColor="bg-blue-50 dark:bg-blue-900/20"
          />
          <StatsCard
            icon={Flame}
            label="連続学習日数"
            value={streakDays}
            subValue="その調子！"
            color="text-orange-600"
            bgColor="bg-orange-50 dark:bg-orange-900/20"
          />
          <StatsCard
            icon={Trophy}
            label="正答率"
            value={`${accuracy}%`}
            subValue="過去7日間"
            color="text-yellow-600"
            bgColor="bg-yellow-50 dark:bg-yellow-900/20"
          />
          <StatsCard
            icon={Clock}
            label="学習時間"
            value="2.5h"
            subValue="今週"
            color="text-purple-600"
            bgColor="bg-purple-50 dark:bg-purple-900/20"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Chart Area (Mock) */}
          <Card className="lg:col-span-2 border-none shadow-md bg-white/50 backdrop-blur-sm dark:bg-card/50">
            <CardHeader>
              <CardTitle>学習の進捗</CardTitle>
              <CardDescription>過去30日間のアクティビティ</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-end justify-between gap-2 pt-4">
                {[35, 45, 30, 60, 75, 50, 65, 80, 70, 45, 55, 60].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                    className="w-full bg-primary/20 hover:bg-primary/40 rounded-t-sm transition-colors cursor-pointer relative group"
                  >
                     <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground text-xs py-1 px-2 rounded shadow-sm whitespace-nowrap z-10 pointer-events-none transition-opacity">
                        {h} words
                     </div>
                  </motion.div>
                ))}
              </div>
              <div className="flex justify-between mt-4 text-xs text-muted-foreground">
                <span>30日前</span>
                <span>今日</span>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions / Recommendations */}
          <div className="space-y-6">
            <Card className="border-none shadow-md bg-gradient-to-br from-primary to-primary/90 text-primary-foreground overflow-hidden relative">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
              <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
              
              <CardHeader>
                <CardTitle className="text-lg">今日の目標</CardTitle>
                <CardDescription className="text-primary-foreground/80">
                  連続記録を維持するために20語復習しましょう
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2 font-medium">
                    <span>進捗</span>
                    <span>5 / 20</span>
                  </div>
                  <div className="h-2 bg-black/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white/90 w-1/4 rounded-full"></div>
                  </div>
                </div>
                <Link href="/learn">
                  <Button variant="secondary" className="w-full font-semibold shadow-none border-0">
                    学習を続ける
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">苦手な単語</CardTitle>
                <CardDescription>これらを重点的に復習しましょう</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { word: "ambiguous", meaning: "open to more than one interpretation" },
                  { word: "benevolent", meaning: "well meaning and kindly" },
                  { word: "candid", meaning: "truthful and straightforward" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors group cursor-pointer">
                    <div className="w-1.5 h-1.5 rounded-full bg-destructive mt-2 shrink-0 group-hover:scale-125 transition-transform" />
                    <div>
                      <p className="font-semibold font-serif leading-none mb-1">{item.word}</p>
                      <p className="text-xs text-muted-foreground line-clamp-1">{item.meaning}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}

function StatsCard({ icon: Icon, label, value, subValue, color, bgColor }: any) {
  return (
    <Card className="border-none shadow-sm hover:shadow-md transition-all duration-200">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
            <h3 className="text-2xl font-bold mt-2 font-serif">{value}</h3>
            <p className="text-xs text-muted-foreground mt-1">{subValue}</p>
          </div>
          <div className={cn("p-3 rounded-xl", bgColor)}>
            <Icon className={cn("w-5 h-5", color)} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
