import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
    Zap,
    LayoutDashboard,
    Calendar,
    ClipboardList,
    LogOut,
    Sun,
    Moon,
    Menu,
    X,
} from "lucide-react";

export default function NavbarUser() {
    const [theme, setTheme] = useState("light");
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem("theme") || "light";
        setTheme(saved);
        document.documentElement.setAttribute("data-theme", saved);
    }, []);

    function toggleTheme() {
        const next = theme === "dark" ? "light" : "dark";
        setTheme(next);
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("theme", next);
    }

    function toggleSidebar() {
        setIsOpen(!isOpen);
    }

    function closeSidebar() {
        setIsOpen(false);
    }

    return (
        <>
            {/* Top Navbar */}
            <nav className="navbar">
                <div className="nav-left">
                    <button 
                        className="btn-icon" 
                        onClick={toggleSidebar}
                        style={{ marginRight: '12px' }}
                    >
                        <Menu size={22} strokeWidth={2} />
                    </button>
                    <Zap
                        size={22}
                        strokeWidth={2.2}
                        className="nav-icon"
                        style={{
                            color: theme === "dark" ? "#a5b4fc" : "#6366f1",
                        }}
                    />
                    <span style={{ marginLeft: "8px" }}>BCMS</span>
                </div>

                <div className="nav-right">
                    <button className="btn-icon" onClick={toggleTheme}>
                        {theme === "dark" ? (
                            <Sun className="theme-icon" />
                        ) : (
                            <Moon className="theme-icon" />
                        )}
                    </button>
                </div>
            </nav>

            {/* Overlay */}
            {isOpen && (
                <div
                    style={{
                        position: 'fixed',
                        inset: 0,
                        background: 'rgba(0, 0, 0, 0.5)',
                        backdropFilter: 'blur(4px)',
                        zIndex: 998,
                        animation: 'fadeIn 0.3s ease'
                    }}
                    onClick={closeSidebar}
                />
            )}

            {/* Sidebar */}
            <aside
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    height: '100vh',
                    width: '280px',
                    background: theme === "dark" 
                        ? 'linear-gradient(180deg, rgba(30, 41, 59, 0.98) 0%, rgba(15, 23, 42, 0.98) 100%)'
                        : 'linear-gradient(180deg, rgba(255, 255, 255, 0.98) 0%, rgba(249, 250, 251, 0.98) 100%)',
                    backdropFilter: 'blur(20px)',
                    boxShadow: theme === "dark"
                        ? '4px 0 30px rgba(0, 0, 0, 0.5)'
                        : '4px 0 30px rgba(0, 0, 0, 0.1)',
                    zIndex: 999,
                    transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
                    transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRight: `1px solid ${theme === "dark" ? 'rgba(99, 102, 241, 0.2)' : 'rgba(0, 0, 0, 0.1)'}`
                }}
            >
                {/* Sidebar Header */}
                <div style={{
                    padding: '24px 20px',
                    borderBottom: `1px solid ${theme === "dark" ? 'rgba(99, 102, 241, 0.2)' : 'rgba(0, 0, 0, 0.1)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '10px',
                            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <Zap size={20} color="white" strokeWidth={2.5} />
                        </div>
                        <div>
                            <h3 style={{ 
                                margin: 0, 
                                fontSize: '16px', 
                                fontWeight: '700',
                                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text'
                            }}>
                                BCMS
                            </h3>
                            <p style={{ 
                                margin: 0, 
                                fontSize: '11px', 
                                color: theme === "dark" ? '#a5b4fc' : '#6b7280',
                                fontWeight: '500'
                            }}>
                                Badminton Court Management System
                            </p>
                        </div>
                    </div>
                    <button 
                        className="btn-icon" 
                        onClick={closeSidebar}
                        style={{
                            width: '32px',
                            height: '32px'
                        }}
                    >
                        <X size={20} strokeWidth={2} />
                    </button>
                </div>

                {/* Navigation Links */}
                <nav style={{ 
                    flex: 1, 
                    padding: '20px 12px',
                    overflowY: 'auto'
                }}>
                    <Link 
                        to="/dashboard" 
                        onClick={closeSidebar}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 16px',
                            marginBottom: '8px',
                            borderRadius: '10px',
                            color: theme === "dark" ? '#e0e7ff' : '#374151',
                            textDecoration: 'none',
                            fontWeight: '600',
                            fontSize: '15px',
                            transition: 'all 0.2s ease',
                            border: `1px solid transparent`
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = theme === "dark" 
                                ? 'rgba(99, 102, 241, 0.15)' 
                                : 'rgba(99, 102, 241, 0.08)';
                            e.currentTarget.style.borderColor = theme === "dark"
                                ? 'rgba(99, 102, 241, 0.3)'
                                : 'rgba(99, 102, 241, 0.2)';
                            e.currentTarget.style.transform = 'translateX(4px)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.borderColor = 'transparent';
                            e.currentTarget.style.transform = 'translateX(0)';
                        }}
                    >
                        <LayoutDashboard size={20} strokeWidth={2} />
                        <span>Dashboard</span>
                    </Link>

                    <Link 
                        to="/book" 
                        onClick={closeSidebar}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 16px',
                            marginBottom: '8px',
                            borderRadius: '10px',
                            color: theme === "dark" ? '#e0e7ff' : '#374151',
                            textDecoration: 'none',
                            fontWeight: '600',
                            fontSize: '15px',
                            transition: 'all 0.2s ease',
                            border: `1px solid transparent`
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = theme === "dark" 
                                ? 'rgba(99, 102, 241, 0.15)' 
                                : 'rgba(99, 102, 241, 0.08)';
                            e.currentTarget.style.borderColor = theme === "dark"
                                ? 'rgba(99, 102, 241, 0.3)'
                                : 'rgba(99, 102, 241, 0.2)';
                            e.currentTarget.style.transform = 'translateX(4px)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.borderColor = 'transparent';
                            e.currentTarget.style.transform = 'translateX(0)';
                        }}
                    >
                        <Calendar size={20} strokeWidth={2} />
                        <span>Book Court</span>
                    </Link>

                    <Link 
                        to="/my" 
                        onClick={closeSidebar}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 16px',
                            marginBottom: '8px',
                            borderRadius: '10px',
                            color: theme === "dark" ? '#e0e7ff' : '#374151',
                            textDecoration: 'none',
                            fontWeight: '600',
                            fontSize: '15px',
                            transition: 'all 0.2s ease',
                            border: `1px solid transparent`
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = theme === "dark" 
                                ? 'rgba(99, 102, 241, 0.15)' 
                                : 'rgba(99, 102, 241, 0.08)';
                            e.currentTarget.style.borderColor = theme === "dark"
                                ? 'rgba(99, 102, 241, 0.3)'
                                : 'rgba(99, 102, 241, 0.2)';
                            e.currentTarget.style.transform = 'translateX(4px)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.borderColor = 'transparent';
                            e.currentTarget.style.transform = 'translateX(0)';
                        }}
                    >
                        <ClipboardList size={20} strokeWidth={2} />
                        <span>My Bookings</span>
                    </Link>
                </nav>

                {/* Sidebar Footer */}
                <div style={{
                    padding: '16px 12px',
                    borderTop: `1px solid ${theme === "dark" ? 'rgba(99, 102, 241, 0.2)' : 'rgba(0, 0, 0, 0.1)'}`
                }}>
                    <Link 
                        to="/logout" 
                        onClick={closeSidebar}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 16px',
                            borderRadius: '10px',
                            color: theme === "dark" ? '#ffa3be' : '#dc2626',
                            textDecoration: 'none',
                            fontWeight: '600',
                            fontSize: '15px',
                            transition: 'all 0.2s ease',
                            border: `1px solid transparent`
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = theme === "dark" 
                                ? 'rgba(236, 72, 153, 0.15)' 
                                : 'rgba(220, 38, 38, 0.08)';
                            e.currentTarget.style.borderColor = theme === "dark"
                                ? 'rgba(236, 72, 153, 0.3)'
                                : 'rgba(220, 38, 38, 0.2)';
                            e.currentTarget.style.transform = 'translateX(4px)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.borderColor = 'transparent';
                            e.currentTarget.style.transform = 'translateX(0)';
                        }}
                    >
                        <LogOut size={20} strokeWidth={2} />
                        <span>Logout</span>
                    </Link>
                </div>
            </aside>

            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
            `}</style>
        </>
    );
}