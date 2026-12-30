import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { TickerTape } from '@/components/TickerTape';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { RouteHandoff } from '@/components/RouteHandoff';
import { LandingPage } from '@/pages/LandingPage';

export function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-[#050605] text-[#f4f7f5]">
        <TickerTape />
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route
              path="/challenges"
              element={
                <RouteHandoff
                  routeLabel="/challenges"
                  title="Challenge Explorer"
                  description="Reserved route for the existing LAKSHYA CTF Challenge Explorer (39 challenges, filtering, categories, and invite gating)."
                />
              }
            />
            <Route
              path="/challenges/:slug"
              element={
                <RouteHandoff
                  routeLabel="/challenges/:slug"
                  title="Challenge Detail"
                  description="Reserved route for individual challenge briefings, attachments, invite-code unlock gate, and server-side flag verification."
                />
              }
            />
            <Route
              path="/challenges/:slug/solution"
              element={
                <RouteHandoff
                  routeLabel="/challenges/:slug/solution"
                  title="Official Solution Viewer"
                  description="Reserved route for rendering authorized solution walkthroughs with redacted flags."
                />
              }
            />
            <Route
              path="/about"
              element={
                <RouteHandoff
                  routeLabel="/about"
                  title="About & Security Model"
                  description="Reserved route for the existing CyberCell Club / LAKSHYA CTF architecture and rules of engagement page."
                />
              }
            />
            <Route
              path="/access"
              element={
                <RouteHandoff
                  routeLabel="/access"
                  title="Admin Access Gate"
                  description="Reserved route for existing admin-only authentication (no duplicate auth system created)."
                />
              }
            />
            <Route
              path="/dashboard"
              element={
                <RouteHandoff
                  routeLabel="/dashboard"
                  title="Operator Dashboard"
                  description="Reserved route for the existing protected admin dashboard."
                />
              }
            />
            <Route
              path="/admin/import"
              element={
                <RouteHandoff
                  routeLabel="/admin/import"
                  title="Admin ZIP Importer"
                  description="Reserved route for the existing hardened challenge ZIP import panel."
                />
              }
            />
            <Route path="*" element={<LandingPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
