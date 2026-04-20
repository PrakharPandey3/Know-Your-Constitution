import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/context/AuthContext";
import { Layout } from "@/components/Layout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Loader2 } from "lucide-react";
const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const LawSearch = lazy(() => import("./pages/LawSearch"));
const Situations = lazy(() => import("./pages/Situations"));
const ScamDetector = lazy(() => import("./pages/ScamDetector"));
const FIRGuide = lazy(() => import("./pages/FIRGuide"));
const ExplainCase = lazy(() => import("./pages/ExplainCase"));
const Feed = lazy(() => import("./pages/Feed"));
const Quiz = lazy(() => import("./pages/Quiz"));
const Templates = lazy(() => import("./pages/Templates"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const NotFound = lazy(() => import("./pages/NotFound"));
const queryClient = new QueryClient();
const Fallback = () => (<div className="flex min-h-[60vh] items-center justify-center">
    <Loader2 className="h-6 w-6 animate-spin text-primary"/>
  </div>);
const App = () => (<QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Layout>
            <Suspense fallback={<Fallback />}>
              <Routes>
                <Route path="/" element={<Home />}/>
                <Route path="/login" element={<Login />}/>
                <Route path="/signup" element={<Signup />}/>
                <Route path="/search" element={<LawSearch />}/>
                <Route path="/situations" element={<Situations />}/>
                <Route path="/scam-detector" element={<ScamDetector />}/>
                <Route path="/fir-guide" element={<FIRGuide />}/>
                <Route path="/explain" element={<ExplainCase />}/>
                <Route path="/feed" element={<Feed />}/>
                <Route path="/quiz" element={<Quiz />}/>
                <Route path="/templates" element={<Templates />}/>
                <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>}/>
                <Route path="*" element={<NotFound />}/>
              </Routes>
            </Suspense>
          </Layout>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>);
export default App;
