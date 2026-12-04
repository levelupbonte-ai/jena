import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkDetailPage, WorkPage } from './pages/WorkPage';
import { AppRoute, parsePathname } from './utils/navigation';
import { installMediaProtection } from './utils/mediaProtection';
import { parseStoredTheme, SiteTheme, THEME_STORAGE_KEY } from './utils/theme';

function getCurrentRoute(): AppRoute {
  return parsePathname(window.location.pathname, window.location.search);
}

function getInitialTheme(): SiteTheme {
  try {
    return parseStoredTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return 'noir';
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => getCurrentRoute());
  const [theme, setTheme] = useState<SiteTheme>(() => getInitialTheme());

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  const navigate = useCallback((path: string) => {
    const targetUrl = new URL(path, window.location.origin);
    window.history.pushState({}, '', `${targetUrl.pathname}${targetUrl.search}`);
    setRoute(parsePathname(targetUrl.pathname, targetUrl.search));
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(getCurrentRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    return installMediaProtection();
  }, []);

  return (
    <div className="min-h-screen bg-[var(--theme-canvas)] text-[var(--theme-ink)] selection:bg-[#0A0A0A] selection:text-[var(--theme-accent)] flex flex-col transition-colors duration-200">
      <Navbar route={route} theme={theme} onThemeChange={setTheme} onNavigate={navigate} />

      <div className="flex-1">
        {route.page === 'home' && <HomePage theme={theme} onNavigate={navigate} />}
        {route.page === 'work' && <WorkPage onNavigate={navigate} />}
        {route.page === 'work-detail' && (
          <WorkDetailPage projectId={route.id} onNavigate={navigate} />
        )}
        {route.page === 'services' && (
          <ServicesPage highlightService={route.highlight} onNavigate={navigate} />
        )}
        {route.page === 'about' && <AboutPage />}
        {route.page === 'contact' && (
          <ContactPage theme={theme} initialTopic={route.topic} onNavigate={navigate} />
        )}
      </div>

      <Footer theme={theme} onNavigate={navigate} />
    </div>
  );
}
