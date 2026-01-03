import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import WordList from "@/pages/WordList";
import MyWordbook from "@/pages/MyWordbook";
import Study from "@/pages/Study";
import Quiz from "@/pages/Quiz";
import WordRegistration from "@/pages/WordRegistration";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/words" component={WordList} />
      <Route path="/my-words" component={MyWordbook} />
      <Route path="/study" component={Study} />
      <Route path="/quiz" component={Quiz} />
      <Route path="/add-word" component={WordRegistration} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
