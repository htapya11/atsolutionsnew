import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Home } from "@/pages/Home";
import { Booking } from "@/pages/Booking";
import { Articles } from "@/pages/Articles";
import { Privacy } from "@/pages/Privacy";
import { Security } from "@/pages/Security";
import { TermsOfService } from "@/pages/TermsOfService";
import { ScrollToTop } from "@/components/ScrollToTop";

function Router() {
  return (
    <>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/book" component={Booking} />
        <Route path="/articles" component={Articles} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/security" component={Security} />
        <Route path="/terms" component={TermsOfService} />
        <Route path="/solutions" component={Home} /> {/* For now, route back to home anchor in real app */}
        <Route component={NotFound} />
      </Switch>
    </>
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
