import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Research from "./pages/Research";
import Methodology from "./pages/Methodology";
import Publications from "./pages/Publications";
import Contact from "./pages/Contact";
import Scorecards from "./pages/Scorecards";
import BuildingType from "./pages/scorecards/BuildingType";
import BuildingSubtype from "./pages/scorecards/BuildingSubtype";
import BuildingRegion from "./pages/scorecards/BuildingRegion";
import BuildingSettlement from "./pages/scorecards/BuildingSettlement";
import FinalScorecard from "./pages/scorecards/FinalScorecard";
import NotFound from "./pages/NotFound";
import ApartmentBlockList from "./pages/scorecards/ApartmentBlockList";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/research" element={<Research />} />
          <Route path="/methodology" element={<Methodology />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/contact" element={<Contact />} />
          
          <Route path="/scorecards" element={<Scorecards />} />
          <Route path="/scorecards/:type" element={<BuildingType />} />
          <Route path="/scorecards/:type/:subtype" element={<BuildingSubtype />} />
          <Route path="/scorecards/:type/:subtype/:region" element={<BuildingRegion />} />
          <Route 
            path="/scorecards/residential/apartment-blocks/:region" 
            element={<ApartmentBlockList />} 
          />
          <Route path="/scorecards/:type/:subtype/:region/:settlement" element={<BuildingSettlement />} />
          <Route path="/scorecards/:type/:subtype/:region/:settlement/:growth" element={<FinalScorecard />} />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
