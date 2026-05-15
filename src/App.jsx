import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { BabyProvider } from './context/BabyContext'
import { ThemeProvider } from './context/ThemeContext'
import { AudioProvider } from './context/AudioContext'
import { ToastProvider } from './components/ui/Toast'
import AppLayout from './components/layout/AppLayout'

// Lazy-loaded pages
const Splash = lazy(() => import('./pages/Splash'))
const Welcome = lazy(() => import('./pages/onboarding/Welcome'))
const Baby = lazy(() => import('./pages/onboarding/Baby'))
const Role = lazy(() => import('./pages/onboarding/Role'))
const Notifications = lazy(() => import('./pages/onboarding/Notifications'))
const Ready = lazy(() => import('./pages/onboarding/Ready'))
const Home = lazy(() => import('./pages/Home'))
const Journey = lazy(() => import('./pages/Journey'))
const Phase = lazy(() => import('./pages/Phase'))
const Milestones = lazy(() => import('./pages/Milestones'))
const TummyTime = lazy(() => import('./pages/TummyTime'))
const Achievements = lazy(() => import('./pages/Achievements'))
const Library = lazy(() => import('./pages/Library'))
const Article = lazy(() => import('./pages/Article'))
const Audios = lazy(() => import('./pages/Audios'))
const Glossary = lazy(() => import('./pages/Glossary'))
const Worry = lazy(() => import('./pages/Worry'))
const Profile = lazy(() => import('./pages/Profile'))
const BabyEdit = lazy(() => import('./pages/BabyEdit'))
const Premium = lazy(() => import('./pages/Premium'))
const About = lazy(() => import('./pages/About'))

function PageFallback() {
  return (
    <div className="flex items-center justify-center min-h-[100dvh]">
      <div
        className="w-8 h-8 rounded-full border-2 animate-spin"
        style={{ borderColor: 'var(--divider)', borderTopColor: 'var(--brand-primary)' }}
      />
    </div>
  )
}

function NoTabLayout({ children }) {
  return <div className="app-container">{children}</div>
}

export default function App() {
  return (
    <ThemeProvider>
      <BabyProvider>
        <AudioProvider>
          <ToastProvider>
            <BrowserRouter>
              <Suspense fallback={<PageFallback />}>
                <Routes>
                  {/* Splash — no layout */}
                  <Route path="/splash" element={<NoTabLayout><Splash /></NoTabLayout>} />

                  {/* Onboarding — no tab bar */}
                  <Route path="/onboarding/welcome" element={<NoTabLayout><Welcome /></NoTabLayout>} />
                  <Route path="/onboarding/baby" element={<NoTabLayout><Baby /></NoTabLayout>} />
                  <Route path="/onboarding/role" element={<NoTabLayout><Role /></NoTabLayout>} />
                  <Route path="/onboarding/notifications" element={<NoTabLayout><Notifications /></NoTabLayout>} />
                  <Route path="/onboarding/ready" element={<NoTabLayout><Ready /></NoTabLayout>} />

                  {/* Main app — with tab bar */}
                  <Route element={<AppLayout />}>
                    <Route path="/home" element={<Home />} />
                    <Route path="/journey" element={<Journey />} />
                    <Route path="/phase/:id" element={<Phase />} />
                    <Route path="/milestones" element={<Milestones />} />
                    <Route path="/tummy-time" element={<TummyTime />} />
                    <Route path="/achievements" element={<Achievements />} />
                    <Route path="/library" element={<Library />} />
                    <Route path="/article/:id" element={<Article />} />
                    <Route path="/audios" element={<Audios />} />
                    <Route path="/glossary" element={<Glossary />} />
                    <Route path="/worry" element={<Worry />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/profile/baby-edit" element={<BabyEdit />} />
                    <Route path="/premium" element={<Premium />} />
                    <Route path="/about" element={<About />} />
                  </Route>

                  {/* Default redirect */}
                  <Route path="/" element={<Navigate to="/splash" replace />} />
                  <Route path="*" element={<Navigate to="/splash" replace />} />
                </Routes>
              </Suspense>
            </BrowserRouter>
          </ToastProvider>
        </AudioProvider>
      </BabyProvider>
    </ThemeProvider>
  )
}
