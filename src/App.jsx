import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider } from './lib/AuthContext';
import { ThemeProvider } from './lib/ThemeContext';

import AppLayout from './components/layout/AppLayout';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import ScanCenter from './pages/ScanCenter';
import Reports from './pages/Reports';
import Privacy from './pages/Privacy';
import Extension from './pages/Extension';
import Settings from './pages/Settings';
import FlaggedSites from './pages/FlaggedSites';
import CyberNews from './pages/CyberNews';
import AIDetector from './pages/AIDetector';
import HowItWorks from './pages/HowItWorks';
import BreachChecker from './pages/BreachChecker';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <QueryClientProvider client={queryClientInstance}>
          <Router>
            <Routes>
              <Route element={<AppLayout />}>
                <Route path="/" element={<Landing />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/scan" element={<ScanCenter />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/extension" element={<Extension />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/flagged" element={<FlaggedSites />} />
                <Route path="/news" element={<CyberNews />} />
                <Route path="/ai-detector" element={<AIDetector />} />
                <Route path="/how-it-works" element={<HowItWorks />} />
                <Route path="/breach-checker" element={<BreachChecker />} />
              </Route>
              <Route path="*" element={<PageNotFound />} />
            </Routes>
          </Router>
          <Toaster />
        </QueryClientProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
