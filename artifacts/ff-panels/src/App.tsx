import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, ProtectedRoute } from "@/lib/auth";
import NotFound from "@/pages/not-found";

// Pages
import LandingPage from "@/pages/Landing";
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import Dashboard from "@/pages/Dashboard";
import Store from "@/pages/Store";
import MyKeys from "@/pages/MyKeys";
import Deposit from "@/pages/Deposit";
import History from "@/pages/History";
import Profile from "@/pages/Profile";
import Referral from "@/pages/Referral";

// Admin Pages
import AdminLogin from "@/pages/admin/AdminLogin";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminPanels from "@/pages/admin/AdminPanels";
import AdminPanelKeys from "@/pages/admin/AdminPanelKeys";
import AdminDeposits from "@/pages/admin/AdminDeposits";
import AdminUsers from "@/pages/admin/AdminUsers";
import AdminOrders from "@/pages/admin/AdminOrders";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      
      <Route path="/dashboard"><ProtectedRoute><Dashboard /></ProtectedRoute></Route>
      <Route path="/store"><ProtectedRoute><Store /></ProtectedRoute></Route>
      <Route path="/my-keys"><ProtectedRoute><MyKeys /></ProtectedRoute></Route>
      <Route path="/deposit"><ProtectedRoute><Deposit /></ProtectedRoute></Route>
      <Route path="/history"><ProtectedRoute><History /></ProtectedRoute></Route>
      <Route path="/profile"><ProtectedRoute><Profile /></ProtectedRoute></Route>
      <Route path="/referral"><ProtectedRoute><Referral /></ProtectedRoute></Route>
      
      <Route path="/admin" component={AdminLogin} />
      <Route path="/admin/dashboard"><ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute></Route>
      <Route path="/admin/panels"><ProtectedRoute adminOnly><AdminPanels /></ProtectedRoute></Route>
      <Route path="/admin/panels/:id/keys"><ProtectedRoute adminOnly><AdminPanelKeys /></ProtectedRoute></Route>
      <Route path="/admin/deposits"><ProtectedRoute adminOnly><AdminDeposits /></ProtectedRoute></Route>
      <Route path="/admin/users"><ProtectedRoute adminOnly><AdminUsers /></ProtectedRoute></Route>
      <Route path="/admin/orders"><ProtectedRoute adminOnly><AdminOrders /></ProtectedRoute></Route>
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AuthProvider>
            <div className="dark min-h-screen bg-background text-foreground font-sans">
              <Router />
              <Toaster />
            </div>
          </AuthProvider>
        </WouterRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
