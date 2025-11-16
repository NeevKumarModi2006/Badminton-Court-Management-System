// app/src/components/NavbarAdmin.jsx
import { Link, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { 
 LayoutDashboard, 
 Shield,
 UserCog,
 FileText,
 LogOut, 
 Sun, 
 Moon,
 Menu,
 X,
  CalendarDays, // New icon for Bookings
  LayoutGrid,   // New icon for Blocks (Courts)
  Contact       // New icon for Users
} from "lucide-react";

export default function NavbarAdmin() {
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
          <Shield
            size={22}
            strokeWidth={2.2}
            className="nav-icon"
            style={{
              color: theme === "dark" ? "#a5b4fc" : "#6366f1",
            }}
          />
          <span style={{ marginLeft: "8px"}}>Admin Panel</span>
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
              <Shield size={20} color="white" strokeWidth={2.5} />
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
                Admin Panel
              </h3>
              <p style={{ 
                margin: 0, 
                fontSize: '11px', 
                color: theme === "dark" ? '#a5b4fc' : '#6b7280',
                fontWeight: '500'
              }}>
                Management System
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
          <NavLink 
            to="/admin/dashboard" 
            onClick={closeSidebar}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              marginBottom: '8px',
              borderRadius: '10px',
              color: isActive 
                ? (theme === "dark" ? '#ffffff' : '#6366f1')
                : (theme === "dark" ? '#e0e7ff' : '#374151'),
              background: isActive
                ? (theme === "dark" ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)')
                : 'transparent',
              textDecoration: 'none',
              fontWeight: isActive ? '700' : '600',
              fontSize: '15px',
              transition: 'all 0.2s ease',
              border: `1px solid ${isActive 
                ? (theme === "dark" ? 'rgba(99, 102, 241, 0.4)' : 'rgba(99, 102, 241, 0.3)')
                : 'transparent'}`
            })}
          >
            <LayoutDashboard size={20} strokeWidth={2} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink 
            to="/admin/bookings" 
            onClick={closeSidebar}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              marginBottom: '8px',
              borderRadius: '10px',
              color: isActive 
                ? (theme === "dark" ? '#ffffff' : '#6366f1')
                : (theme === "dark" ? '#e0e7ff' : '#374151'),
              background: isActive
                ? (theme === "dark" ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)')
                : 'transparent',
              textDecoration: 'none',
              fontWeight: isActive ? '700' : '600',
              fontSize: '15px',
              transition: 'all 0.2s ease',
              border: `1px solid ${isActive 
                ? (theme === "dark" ? 'rgba(99, 102, 241, 0.4)' : 'rgba(99, 102, 241, 0.3)')
                : 'transparent'}`
            })}
          >
            <CalendarDays size={20} strokeWidth={2} />
            <span>Bookings</span>
          </NavLink>

          <NavLink 
            to="/admin/blocks" 
            onClick={closeSidebar}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              marginBottom: '8px',
              borderRadius: '10px',
              color: isActive 
                ? (theme === "dark" ? '#ffffff' : '#6366f1')
                : (theme === "dark" ? '#e0e7ff' : '#374151'),
              background: isActive
                ? (theme === "dark" ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)')
                : 'transparent',
              textDecoration: 'none',
              fontWeight: isActive ? '700' : '600',
              fontSize: '15px',
              transition: 'all 0.2s ease',
              border: `1px solid ${isActive 
                ? (theme === "dark" ? 'rgba(99, 102, 241, 0.4)' : 'rgba(99, 102, 241, 0.3)')
                : 'transparent'}`
            })}
          >
            <LayoutGrid size={20} strokeWidth={2} />
            <span>Blocks</span>
          </NavLink>

          <NavLink 
            to="/admin/users" 
            onClick={closeSidebar}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              marginBottom: '8px',
              borderRadius: '10px',
              color: isActive 
                ? (theme === "dark" ? '#ffffff' : '#6366f1')
                : (theme === "dark" ? '#e0e7ff' : '#374151'),
              background: isActive
                ? (theme === "dark" ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)')
                : 'transparent',
              textDecoration: 'none',
              fontWeight: isActive ? '700' : '600',
              fontSize: '15px',
              transition: 'all 0.2s ease',
              border: `1px solid ${isActive 
                ? (theme === "dark" ? 'rgba(99, 102, 241, 0.4)' : 'rgba(99, 102, 241, 0.3)')
                : 'transparent'}`
            })}
          >
            {/* <Users size={20} strokeWidth={2} />  <-- Original icon */}
            <Contact size={20} strokeWidth={2} />  {/* <-- New icon */}
            <span>Users</span>
          </NavLink>

          <NavLink 
            to="/admin/admins" 
            onClick={closeSidebar}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              marginBottom: '8px',
              borderRadius: '10px',
              color: isActive 
                ? (theme === "dark" ? '#ffffff' : '#6366f1')
                : (theme === "dark" ? '#e0e7ff' : '#374151'),
              background: isActive
                ? (theme === "dark" ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)')
                : 'transparent',
              textDecoration: 'none',
              fontWeight: isActive ? '700' : '600',
              fontSize: '15px',
              transition: 'all 0.2s ease',
              border: `1px solid ${isActive 
                ? (theme === "dark" ? 'rgba(99, 102, 241, 0.4)' : 'rgba(99, 102, 241, 0.3)')
                : 'transparent'}`
            })}
          >
            <UserCog size={20} strokeWidth={2} />
            <span>Admins</span>
          </NavLink>
{/* 
          <NavLink 
            to="/admin/audit" 
            onClick={closeSidebar}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              marginBottom: '8px',
              borderRadius: '10px',
              color: isActive 
                ? (theme === "dark" ? '#ffffff' : '#6366f1')
                : (theme === "dark" ? '#e0e7ff' : '#374151'),
              background: isActive
                ? (theme === "dark" ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)')
                : 'transparent',
              textDecoration: 'none',
              fontWeight: isActive ? '700' : '600',
              fontSize: '15px',
              transition: 'all 0.2s ease',
              border: `1px solid ${isActive 
                ? (theme === "dark" ? 'rgba(99, 102, 241, 0.4)' : 'rgba(99, 102, 241, 0.3)')
                : 'transparent'}`
            })}
          >
            <FileText size={20} strokeWidth={2} />
            <span>Audit</span>
          </NavLink> */}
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