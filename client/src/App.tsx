import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Learn from "@/pages/Study";
import QuizPage from "@/pages/QuizPage";
import WordList from "@/pages/WordList";
import MyWordbook from "@/pages/MyWordbook";
import WordRegistration from "@/pages/WordRegistration";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/learn" component={Learn} />
      <Route path="/quiz" component={QuizPage} />
      <Route path="/words" component={WordList} />
      <Route path="/my-words" component={MyWordbook} />
      <Route path="/add-word" component={WordRegistration} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
