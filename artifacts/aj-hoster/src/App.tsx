import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ContentProvider } from "@/contexts/ContentContext";
import { CurrencyProvider } from "@/contexts/CurrencyContext";
import HomePage from "@/pages/HomePage";
import SharedHostingPage from "@/pages/SharedHostingPage";
import VPSHostingPage from "@/pages/VPSHostingPage";
import WordPressHostingPage from "@/pages/WordPressHostingPage";
import ResellerHostingPage from "@/pages/ResellerHostingPage";
import ContactPage from "@/pages/ContactPage";
import AboutPage from "@/pages/AboutPage";
import PrivacyPolicyPage from "@/pages/PrivacyPolicyPage";
import RefundPolicyPage from "@/pages/RefundPolicyPage";
import TermsPage from "@/pages/TermsPage";
import AdminPage from "@/pages/AdminPage";
import DomainsPage from "@/pages/DomainsPage";
import NotFound from "@/pages/not-found";
import ChatBot from "@/components/chat/ChatBot";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/hosting/shared" component={SharedHostingPage} />
      <Route path="/hosting/vps" component={VPSHostingPage} />
      <Route path="/hosting/wordpress" component={WordPressHostingPage} />
      <Route path="/hosting/reseller" component={ResellerHostingPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/privacy" component={PrivacyPolicyPage} />
      <Route path="/refund" component={RefundPolicyPage} />
      <Route path="/terms" component={TermsPage} />
      <Route path="/admin" component={AdminPage} />
      <Route path="/domains" component={DomainsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ContentProvider>
          <CurrencyProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
            </WouterRouter>
            <ChatBot />
            <Toaster />
          </CurrencyProvider>
        </ContentProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
