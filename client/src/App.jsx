import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AboutLeadership from './pages/AboutLeadership';
import AcademicsPage from './pages/AcademicsPage';
import AdmissionsPage from './pages/AdmissionsPage';
import InfrastructurePage from './pages/InfrastructurePage';
import FacilitiesPage from './pages/FacilitiesPage';
import StudentLifePage from './pages/StudentLifePage';
import EventsPage from './pages/EventsPage';
import GalleryPage from './pages/GalleryPage';
import NewsPage from './pages/NewsPage';
import ParentCorner from './pages/ParentCorner';
import StudentCorner from './pages/StudentCorner';
import CareersPage from './pages/CareersPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import PayFeesPage from './pages/PayFeesPage';
// import './App.css';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/about/leadership" element={<AboutLeadership />} />
            <Route path="/academics" element={<AcademicsPage />} />
            <Route path="/admissions" element={<AdmissionsPage />} />
            <Route path="/infrastructure" element={<InfrastructurePage />} />
            <Route path="/facilities" element={<FacilitiesPage />} />
            <Route path="/student-life" element={<StudentLifePage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/parent-corner" element={<ParentCorner />} />
            <Route path="/student-corner" element={<StudentCorner />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login/:role" element={<LoginPage />} />
            <Route path="/pay-fees" element={<PayFeesPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
