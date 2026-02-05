import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/admin/Sidebar';
import Navbar from '../components/admin/Navbar';
import InsuranceTable from '../components/admin/InsuranceTable';
import Dashboard from '../components/admin/Dashboard';

const AdminDashboard = () => {
    const [currentPage, setCurrentPage] = useState('Dashboard');
    const [currentType, setCurrentType] = useState('dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        // Simple auth check
        const isAuthenticated = localStorage.getItem('admin_authenticated');
        if (isAuthenticated !== 'true') {
            navigate('/login');
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('admin_authenticated');
        navigate('/login');
    };

    const navigateTo = (page, type) => {
        setCurrentPage(page);
        setCurrentType(type);
        setIsSidebarOpen(false); // Close sidebar on mobile after navigation
    };

    return (
        <div className="flex h-screen bg-slate-50 relative overflow-hidden">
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
                <main className="flex-1 p-4 md:p-8 overflow-y-auto bg-slate-50">
                    <div className="max-w-7xl mx-auto h-full">
                        {currentPage === 'Dashboard' ? (
                            <Dashboard />
                        ) : (
                            <InsuranceTable category={currentType} title={currentPage} />
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;
