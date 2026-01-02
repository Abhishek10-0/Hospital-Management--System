import React, { useEffect, useState } from "react";
import ViewPatientTable from "../components/tables/ViewPatientTable";
import ViewDoctorTable from "../components/tables/ViewDoctorTable";
import ViewAppointmentTable from "../components/tables/ViewAppointmentTable";
import LogoutButton from "./LogoutButton";
import { useNavigate } from "react-router-dom";
import { fetchAdminData } from "../services/adminService";
import "./AdminProfile.css";

function AdminProfile() {
  const [userData, setUserData] = useState({});
  const [activeComponent, setActiveComponent] = useState("manage-patients");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const getAdminData = async () => {
    try {
      const data = await fetchAdminData();
      setUserData(data);
      setLoading(false);
    } catch (err) {
      setError("Failed to load admin data. Please log in again.");
      sessionStorage.clear();
      navigate("/login");
    }
  };

  useEffect(() => {
    getAdminData();
  }, []);

  const handleSidebarClick = (component) => {
    setActiveComponent(component);
  };

  if (loading) return <div className="admin-main">Loading...</div>;
  if (error) return <div className="admin-main" style={{color:'#e53935'}}>{error}</div>;

  return (
    <div className="admin-root">
      {/* Top Navbar */}
      <div className="admin-navbar">
        <div className="admin-navbar-toolbar">
          <span className="admin-navbar-title">LifeBridge Hospital - Admin</span>
          <div className="admin-navbar-user">
            <img
              src="https://cdn1.iconfinder.com/data/icons/doctor-5/100/01-1Patient_1-1024.png"
              alt="Admin"
              className="admin-navbar-user-img"
            />
            <span style={{color:'#fff',fontWeight:500}}>
              {userData.firstName} {userData.lastName}
            </span>
            <LogoutButton />
          </div>
        </div>
      </div>

      {/* Sidebar and Main Content Layout */}
      <div className="admin-layout">
        {/* Sidebar */}
        <aside className="admin-sidebar">
          <div className="sidebar-title">Admin Panel</div>
          <nav>
            <ul>
              <li>
                <button
                  className={`sidebar-link${activeComponent === "dashboard" ? " active" : ""}`}
                  onClick={() => handleSidebarClick("dashboard")}
                >
                  Dashboard
                </button>
              </li>
              <li>
                <button
                  className={`sidebar-link${activeComponent === "manage-doctors" ? " active" : ""}`}
                  onClick={() => handleSidebarClick("manage-doctors")}
                >
                  Doctors
                </button>
              </li>
              <li>
                <button
                  className={`sidebar-link${activeComponent === "manage-patients" ? " active" : ""}`}
                  onClick={() => handleSidebarClick("manage-patients")}
                >
                  Patients
                </button>
              </li>
              <li>
                <button
                  className={`sidebar-link${activeComponent === "manage-appointments" ? " active" : ""}`}
                  onClick={() => handleSidebarClick("manage-appointments")}
                >
                  Appointments
                </button>
              </li>
              <li>
                <div className="sidebar-logout">
                  <LogoutButton />
                </div>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="admin-main">
          {/* Render content based on activeComponent */}
          {activeComponent === "dashboard" && (
            <div> {/* Dashboard cards or content here */} </div>
          )}
          {activeComponent === "manage-patients" && <ViewPatientTable />}
          {activeComponent === "manage-doctors" && <ViewDoctorTable />}
          {activeComponent === "manage-appointments" && <ViewAppointmentTable />}
        </main>
      </div>
    </div>
  );
}

export default AdminProfile;
