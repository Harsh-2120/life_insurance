import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import AllPlans from './pages/AllPlans';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Calculators from './pages/Calculators';
import ChildEducation from './pages/ChildEducation';
import Retirement from './pages/Retirement';
import FinancialSecurity from './pages/FinancialSecurity';
import FamilyProtection from './pages/FamilyProtection';
import WealthCreation from './pages/WealthCreation';
import PlanDetailPage from './pages/PlanDetailPage';
import ClaimsInfo from './pages/ClaimsInfo';
import ContactUs from './pages/ContactUs';
import AboutUs from './pages/AboutUs';
import AdminDashboard from './pages/AdminDashboard';

// Scroll to Top Hook
import useScrollToTop from './hooks/useScrollToTop';

const ScrollToTop = () => {
    useScrollToTop();
    return null;
};

const AppContent = () => {
    const location = useLocation();
    const hideHeaderFooter = [
        '/login',
        '/register',
        '/admin/dashboard'
    ].includes(location.pathname);

    return (
        <div className="flex flex-col min-h-screen">
            {!hideHeaderFooter && <Header />}
            <main className="flex-grow">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/plans" element={<AllPlans />} />
                    <Route path="/plans/:id" element={<PlanDetailPage />} />
                    <Route path="/calculators" element={<Calculators />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/about" element={<AboutUs />} />
                    <Route path="/claims" element={<ClaimsInfo />} />
                    <Route path="/contact" element={<ContactUs />} />

                    {/* Category Pages */}
                    <Route path="/child-education" element={<ChildEducation />} />
                    <Route path="/retirement" element={<Retirement />} />
                    <Route path="/financial-security" element={<FinancialSecurity />} />
                    <Route path="/family-protection" element={<FamilyProtection />} />
                    <Route path="/wealth-creation" element={<WealthCreation />} />

                    {/* Admin Portal */}
                    <Route path="/admin/dashboard" element={<AdminDashboard />} />

                    {/* Fallback */}
                    <Route path="*" element={<div className="py-24 text-center"><h1 className="text-3xl font-bold">404 - Not Found</h1></div>} />
                </Routes>
            </main>
            {!hideHeaderFooter && <Footer />}
        </div>
    );
};

function App() {
    return (
        <Router>
            <ScrollToTop />
            <AppContent />
        </Router>
    );
}

export default App;
