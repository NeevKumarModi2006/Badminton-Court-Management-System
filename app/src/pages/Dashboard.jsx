import { useEffect, useState } from "react";
import { User, Calendar, MapPin } from "lucide-react";

export default function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    document.title = "User Dashboard - Badminton Court Management System";

    // Optional: fetch user info to show on dashboard
    async function fetchUser() {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/me`, {
          credentials: "include",
        });
        if (!res.ok) throw new Error("Unauthorized");
        const data = await res.json();
        setUser(data);
      } catch {
        setUser(null);
      }
    }

    fetchUser();
  }, []);

  const handleNavigation = (path) => {
    // You can use react-router's useNavigate or window.location
    window.location.href = path;
  };

  return (
    <div className="container">
      <div className="hero" style={{ marginTop: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', justifyContent: 'center', marginBottom: '12px' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'rgba(99, 102, 241, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <User size={32} style={{ color: '#6366f1' }} />
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: '32px', fontWeight: '700' }}>
              Welcome Back
            </h1>
          </div>
        </div>
        {user && (
          <p style={{ margin: '16px 0 0 0', fontSize: '18px' }}>
            Logged in as: <b style={{ fontWeight: '600' }}>USER</b>
          </p>
        )}
        <p style={{ margin: '8px 0 0 0' }}>
          This is your user dashboard.
        </p>
      </div>

      <div className="grid" style={{ maxWidth: '800px', margin: '32px auto 0' }}>
        <button
          onClick={() => handleNavigation('/book')}
          className="card"
          style={{
            cursor: 'pointer',
            textAlign: 'left',
            border: 'none',
            padding: '32px'
          }}>
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px'
          }}>
            <MapPin size={28} color="white" />
          </div>
          <h3 style={{ margin: '0 0 8px 0', fontSize: '20px', fontWeight: '700', color: 'var(--text)' }}>
            Book a Court
          </h3>
          <p style={{ margin: 0, fontSize: '15px', color: 'var(--muted)' }}>
            Check court availability and make a new booking
          </p>
        </button>

        <button
          onClick={() => handleNavigation('/my')}
          className="card"
          style={{
            cursor: 'pointer',
            textAlign: 'left',
            border: 'none',
            padding: '32px'
          }}>
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px'
          }}>
            <Calendar size={28} color="white" />
          </div>
          <h3 style={{ margin: '0 0 8px 0', fontSize: '20px', fontWeight: '700', color: 'var(--text)' }}>
            My Bookings
          </h3>
          <p style={{ margin: 0, fontSize: '15px', color: 'var(--muted)' }}>
            View and manage your court reservations
          </p>
        </button>
      </div>
    </div>
  );
}