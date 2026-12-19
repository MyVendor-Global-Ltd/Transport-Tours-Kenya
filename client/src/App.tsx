import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { useEffect } from "react";
import { toast } from "sonner";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { loginErrorMessage } from "./const";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import DayExcursions from "./pages/DayExcursions";
import SignatureSafaris from "./pages/SignatureSafaris";
import KenyaTravelGuide from "./pages/KenyaTravelGuide";

function Router({ initialPath }: { initialPath?: string }) {
  if (initialPath === "/") return <Home />;
  if (initialPath === "/day-excursions") return <DayExcursions />;
  if (initialPath === "/signature-safaris") return <SignatureSafaris />;
  if (initialPath === "/kenya-travel-guide") return <KenyaTravelGuide />;
  return <Switch><Route path="/" component={Home} /><Route path="/day-excursions" component={DayExcursions} /><Route path="/signature-safaris" component={SignatureSafaris} /><Route path="/kenya-travel-guide" component={KenyaTravelGuide} /><Route path="/404" component={NotFound} /><Route component={NotFound} /></Switch>;
}

export default function App({ initialPath }: { initialPath?: string } = {}) {
  useEffect(() => { const message = loginErrorMessage(); if (message) toast.error(message); }, []);
  return <ErrorBoundary><ThemeProvider defaultTheme="light"><TooltipProvider><Toaster /><Router initialPath={initialPath} /></TooltipProvider></ThemeProvider></ErrorBoundary>;
}
