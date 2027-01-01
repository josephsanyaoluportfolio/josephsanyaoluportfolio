import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PondLife from "@/components/PondLife";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/Navbar";
import ScrollToTop from "@/components/ScrollToTop";
import Footer from "@/components/Footer";
import Index from "./pages/Index";
import Work from "./pages/Work";
import ProjectDetail from "./pages/ProjectDetail";
import About from "./pages/About";
import JooiCaseStudy from "./pages/JooiCaseStudy";
import Contact from "./pages/Contact";
import GraphicDesign from "./pages/GraphicDesign";
import ScrollProgress from "@/components/ScrollProgress";
import MediaGuard from "@/components/MediaGuard";
import ClickFeedback from "@/components/ClickFeedback";
import PageTransition from "@/components/PageTransition";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <PondLife />
      <BrowserRouter>
        <ScrollToTop />
        <MediaGuard />
        <ClickFeedback />
        <ScrollProgress />
        <div className="min-h-screen flex flex-col overflow-x-clip">
          <Navbar />
          <div className="flex-1 pt-20">
            <PageTransition>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/work" element={<Work />} />
              <Route path="/work/jooi-ai" element={<JooiCaseStudy />} />
              <Route path="/work/:slug" element={<ProjectDetail />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/graphic-design" element={<GraphicDesign />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            </PageTransition>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
