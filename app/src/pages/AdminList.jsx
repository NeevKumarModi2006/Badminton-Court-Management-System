import { useState, useEffect } from "react";
import { CheckCircle } from "lucide-react";



export default function AdminList() {
  const [admins, setAdmins] = useState([]);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  async function loadAdmins() {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/admin/admins`, {
      credentials: "include",
    });
    const data = await res.json();
    setAdmins(data.admins || []);
  }

  async function addAdmin() {
  if (!email.trim()) return alert("Enter an email");
  setLoading(true);
  setSuccessMsg(""); // Clear previous message
  try {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/admin/admins`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed");
    
    
    setSuccessMsg("Admin added successfully");
    setEmail("");
    loadAdmins();
    
    // Auto-clear message after 4 seconds
    setTimeout(() => setSuccessMsg(""), 4000);
  } catch (err) {
    alert(err.message);
  } finally {
    setLoading(false);
  }
}

  async function removeAdmin(id) {
    if (!confirm("Are you sure?")) return;
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/admin/admins/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      alert("Admin removed");
      loadAdmins();
    } catch (err) {
      alert(err.message);
    }
  }

  useEffect(() => {
    loadAdmins();
  }, []);

  return (
    <div className="container" style={{ padding: "20px 15px" }}>
      <div className="card">
        <h2 style={{ marginBottom: "24px" }}>Manage Admins</h2>

        <div className="form-group" style={{ marginBottom: "32px" }}>
          <label style={{ marginBottom: "8px", display: "block" }}>Add New Admin (Email)</label>
          <input
            type="email"
            placeholder="example@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ marginBottom: "12px" }}
          />
          <button 
            className="btn btn-primary" 
            onClick={addAdmin} 
            disabled={loading}
            style={{ width: "100%", maxWidth: "200px" }}
          >
            {loading ? "Adding..." : "Add Admin"}
          </button>
          
            {successMsg && (
              <div
                style={{
                  background: "#d4edda",
                  color: "#155724",
                  padding: "12px 16px",
                  borderRadius: "8px",
                  marginTop: "16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <CheckCircle size={18} style={{ flexShrink: 0 }} />
                <span>{successMsg}</span>
              </div>
            )}
        </div>

        <h3 style={{ marginBottom: "16px" }}>Current Admins</h3>
        
        <div style={{ 
          overflowX: "auto", 
          WebkitOverflowScrolling: "touch",
          marginTop: "10px",
          marginBottom: "10px"
        }}>
          <table className="admin-table" style={{ 
            width: "100%", 
            minWidth: "500px",
            borderCollapse: "collapse"
          }}>
            <thead>
              <tr>
                <th style={{ padding: "12px 8px", textAlign: "left" }}>Email</th>
                <th style={{ padding: "12px 8px", textAlign: "left" }}>Created At</th>
                <th style={{ padding: "12px 8px", textAlign: "center" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {admins.map((a) => (
                <tr key={a.id}>
                  <td style={{ padding: "12px 8px" }}>{a.email}</td>
                  <td style={{ padding: "12px 8px", whiteSpace: "nowrap" }}>
                    {new Date(a.created_at).toLocaleString()}
                  </td>
                  <td style={{ padding: "12px 8px", textAlign: "center" }}>
                    <button 
                      className="btn btn-danger" 
                      onClick={() => removeAdmin(a.id)}
                      style={{ 
                        padding: "6px 16px",
                        fontSize: "14px"
                      }}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {admins.length === 0 && (
          <p style={{ 
            textAlign: "center", 
            color: "#666", 
            padding: "20px",
            fontStyle: "italic"
          }}>
            No admins found
          </p>
        )}
      </div>
    </div>
  );
}