"use client";
import React, { useState } from "react";
import HospitalHomePage from "./Components/home";
import Login from "./Components/Registration/login";
import SignUp from "./Components/Registration/signup";
import UserDashboard from "./Components/dashboard";
import AdminDashboard from "./Components/admindashboard";

function App(): React.JSX.Element {
  const [currentPage, setCurrentPage] = useState<string>("home");
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);

  const handleNavigation = (page: string): void => {
    setCurrentPage(page);
  };

  const handleLogin = (): void => {
    setIsLoggedIn(true);
    setCurrentPage("dashboard");
  };

  const handleAdminLogin = (): void => {
    setIsAdminLoggedIn(true);
    setCurrentPage("admin-dashboard");
  };

  const handleLogout = (): void => {
    setIsLoggedIn(false);
    setCurrentPage("home");
  };

  const handleAdminLogout = (): void => {
    setIsAdminLoggedIn(false);
    setCurrentPage("home");
  };

  // Render the appropriate page
  const renderPage = () => {
    switch (currentPage) {
      case "login":
        return (
          <Login 
            onNavigate={handleNavigation} 
            onLogin={handleLogin}
            onAdminLogin={handleAdminLogin}
          />
        );
      case "signup":
        return <SignUp onNavigate={handleNavigation} onLogin={handleLogin} />;
      case "dashboard":
        return <UserDashboard onLogout={handleLogout} />;
      case "admin-dashboard":
        return <AdminDashboard onLogout={handleAdminLogout} />;
      case "home":
      default:
        return (
          <HospitalHomePage 
            onNavigate={handleNavigation} 
            isLoggedIn={isLoggedIn} 
            onLogout={handleLogout} 
          />
        );
    }
  };

  return <div className="App">{renderPage()}</div>;
}

export default App;