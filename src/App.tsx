import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import StatusPage from "./pages/StatusPage";
import MinecraftPricing from "./pages/MinecraftPricing";
import MinecraftBudget from "./pages/MinecraftBudget";
import MinecraftBDIXBudget from "./pages/MinecraftBDIXBudget";
import MinecraftIndia from "./pages/MinecraftIndia";
import VPSPricing from "./pages/VPSPricing";
import WebHostingPricing from "./pages/WebHostingPricing";
import DomainPricing from "./pages/DomainPricing";
import GameServers from "./pages/GameServers";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/status" element={<StatusPage />} />
          <Route path="/games" element={<GameServers />} />
          <Route path="/minecraft-pricing" element={<MinecraftPricing />} />
          <Route path="/pricing/minecraft" element={<MinecraftPricing />} />
          <Route path="/pricing/minecraft-budget" element={<MinecraftBudget />} />
          <Route path="/pricing/minecraft-bdix-budget" element={<MinecraftBDIXBudget />} />
          <Route path="/pricing/minecraft-india" element={<MinecraftIndia />} />
          <Route path="/vps-pricing" element={<VPSPricing />} />
          <Route path="/web-hosting-pricing" element={<WebHostingPricing />} />
          <Route path="/domain-pricing" element={<DomainPricing />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
