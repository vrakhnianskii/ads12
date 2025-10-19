import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Provider } from "react-redux";
import { store } from "@/store";
import DashboardLayout from "@/components/DashboardLayout";
import SelectionPage from "@/pages/SelectionPage";
import ProjectsPage from "@/pages/ProjectsPage";
import AnalyticsPage from "@/pages/AnalyticsPage";
import ActivesPermissionsPage from "@/pages/ActivesPermissionsPage";
import NotesPage from "@/pages/NotesPage";
import NotFound from "@/pages/not-found";

function Router() {
  const [location] = useLocation();
  const hideSidebar = location === '/' || location === '/projects' || location === '/settings' || location === '/notes';

  return (
    <DashboardLayout hideSidebar={hideSidebar}>
      <Switch>
        <Route path="/" component={ProjectsPage} />
        <Route path="/projects" component={ProjectsPage} />
        <Route path="/selection" component={SelectionPage} />
        <Route path="/analytics" component={AnalyticsPage} />
        <Route path="/notes" component={NotesPage} />
        <Route path="/settings" component={ActivesPermissionsPage} />
        <Route component={NotFound} />
      </Switch>
    </DashboardLayout>
  );
}

function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider defaultTheme="light">
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </Provider>
  );
}

export default App;
