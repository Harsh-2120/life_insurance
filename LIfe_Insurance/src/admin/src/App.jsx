import React, { useState } from 'react';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import InsuranceTable from './components/InsuranceTable';
import Dashboard from './components/Dashboard';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [currentPage, setCurrentPage] = useState('Dashboard');
    const [currentType, setCurrentType] = useState('dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const handleLogin = (email, password) => {
        // Mock authentication
        if (email && password) {
            setIsLoggedIn(true);
        }
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
    };

    const navigateTo = (page, type) => {
        setCurrentPage(page);
        setCurrentType(type);
        setIsSidebarOpen(false); // Close sidebar on mobile after navigation
    };

    if (!isLoggedIn) {
        return <Login onLogin={handleLogin} />;
    }

    return (
        <div className="flex min-h-screen bg-slate-50 relative overflow-x-hidden">
            {/* Mobile Overlay backdrop */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-30 lg:hidden transition-opacity"
                    onClick={() => setIsSidebarOpen(false)}
                ></div>
            )}

            <Sidebar
                onNavigate={navigateTo}
                onLogout={handleLogout}
                currentPage={currentPage}
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />
            <div className="flex-1 flex flex-col min-w-0 w-full overflow-hidden">
                <Navbar
                    title={currentPage}
                    onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
                />
                <main className="p-4 md:p-6 overflow-auto">
                    {currentPage === 'Dashboard' ? (
                        <Dashboard />
                    ) : (
                        <InsuranceTable category={currentType} title={currentPage} />
                    )}
                </main>
            </div>
        </div>
    );
}

export default App;
