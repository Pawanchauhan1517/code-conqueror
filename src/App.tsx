import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Index from "./pages/Index";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import BlogPage from "./pages/BlogPage";
import BlogPostPage from "./pages/BlogPostPage";
import TeamPage from "./pages/TeamPage";
import PortfolioPage from "./pages/PortfolioPage";
import CareerPage from "./pages/CareerPage";
import ContactPage from "./pages/ContactPage";
import { GraphicDesignerPage, VideoEditorPage, UIUXDesignerPage, FullstackDeveloperPage, WordPressDeveloperPage } from "./pages/JobPages";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ScrollToTopComponent = () => {
  const location = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [location.pathname]);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTopComponent />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/10-ways-to-achieve-your-business-goal" element={<BlogPostPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/career" element={<CareerPage />} />
          <Route path="/career/graphic-designer" element={<GraphicDesignerPage />} />
          <Route path="/career/video-editor" element={<VideoEditorPage />} />
          <Route path="/career/ui-ux-designer" element={<UIUXDesignerPage />} />
          <Route path="/career/fullstack-developer" element={<FullstackDeveloperPage />} />
          <Route path="/career/wordpress-developer" element={<WordPressDeveloperPage />} />
          <Route path="/contactus" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
