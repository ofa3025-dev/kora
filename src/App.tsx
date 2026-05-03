/**
 * Project Signature: koraplus
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Header } from './components/layout/Header';
import { Navbar } from './components/layout/Navbar';
import { BreakingNewsBar } from './components/layout/BreakingNewsBar';
import { Footer } from './components/layout/Footer';

// Pages
import Home from './pages/Home';
import NewsDetail from './pages/NewsDetail';
import CategoryPage from './pages/CategoryPage';
import Videos from './pages/Videos';
import Authors from './pages/Authors';
import Search from './pages/Search';
import About from './pages/About';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import Privacy from './pages/Privacy';
import Matches from './pages/Matches';
import LeagueTable from './pages/LeagueTable';
import { DataProvider } from './context/DataContext';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function MainLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin');

  if (isAdminPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex flex-col min-h-screen font-sans" dir="rtl">
      <Header />
      <Navbar />
      <BreakingNewsBar />
      <main className="flex-grow bg-gray-50/50">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <DataProvider>
      <HashRouter> {/* Using HashRouter for better compatibility with GitHub Pages */}
        <ScrollToTop />
        <MainLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/news/:id" element={<NewsDetail />} />
            <Route path="/category/videos" element={<Videos />} />
            <Route path="/category/:slug" element={<CategoryPage />} />
            <Route path="/authors" element={<Authors />} />
            <Route path="/search" element={<Search />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/matches" element={<Matches />} />
            <Route path="/league-table" element={<LeagueTable />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </MainLayout>
      </HashRouter>
    </DataProvider>
  );
}
