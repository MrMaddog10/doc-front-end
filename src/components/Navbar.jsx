import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = {
    products: [
      {
        title: "Screening",
        items: [
          "Email & Phone Verification",
          "Device Intelligence",
          "Questionnaires",
          "Watchlists and PEPs",
        ],
      },
      {
        title: "Verification",
        items: [
          "User Verification",
          "Business Verification",
          "ID Verification",
          "Liveness",
          "Address Verification",
        ],
      },
      {
        title: "Monitoring",
        items: ["Transaction Monitoring", "Crypto Monitoring", "Travel Rule"],
      },
    ],
    solutions: [
      {
        title: "Compliance",
        items: [
          "KYC Compliance",
          "AML Transaction Monitoring",
          "KYB",
          "Age Verification",
        ],
      },
      {
        title: "Fraud",
        items: ["Fraud Prevention", "Digital Footprint", "Account Takeover"],
      },
      {
        title: "Industries",
        items: ["Financial Services", "Crypto", "iGaming", "Marketplaces"],
      },
    ],
    resources: [
      {
        title: "Resources",
        items: ["News", "Webinars", "Guides & Reports", "Media"],
      },
      {
        title: "Learning",
        items: ["Offline Events", "Success Stories", "Academy"],
      },
      {
        title: "Support",
        items: ["Documentation", "API Reference", "Service Status"],
      },
    ],
    company: [
      {
        title: "Company",
        items: ["About Us", "Awards", "Newsroom", "Careers"],
      },
      {
        title: "Contacts",
        items: ["Partners", "Contact Us"],
      },
      {
        title: "More",
        items: ["Trust Center", "Technologies"],
      },
    ],
  };

  const user = JSON.parse(localStorage.getItem('user'));
  const isAdminPage = location.pathname === '/admin/dashboard';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div
          onClick={() => navigate("/")}
          className="text-2xl font-bold cursor-pointer"
        >
          CodeXConquer
        </div>

        {!isAdminPage ? (
          <>
            {/* Main Menu - Only shown if NOT on admin page */}
            <div className="nav-links">
              {["products", "solutions", "resources", "company"].map((item) => (
                <div
                  key={item}
                  onMouseEnter={() => setActiveMenu(item)}
                  className="nav-item"
                >
                  {item}
                </div>
              ))}
              {user && (
                <div onClick={() => navigate("/upload")} className="nav-item cursor-pointer">
                  Upload
                </div>
              )}
              {user && user.isAdmin && (
                <div onClick={() => navigate("/admin/dashboard")} className="nav-item cursor-pointer">
                  Dashboard
                </div>
              )}
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              {!user ? (
                <>
                  <button
                    onClick={() => navigate("/login")}
                    className="text-gray-700 font-medium"
                  >
                    Login
                  </button>

                  <button
                    onClick={() => navigate("/register")}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                  >
                    Sign Up
                  </button>
                </>
              ) : (
                <button
                  onClick={handleLogout}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                >
                  Logout
                </button>
              )}
            </div>
          </>
        ) : (
          /* Simplified Admin Navbar - ONLY LOGOUT */
          <div className="flex items-center gap-6">
            <span className="text-gray-500 font-medium hidden sm:inline">Admin Mode</span>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-6 py-2 rounded-full font-bold hover:bg-red-700 transition-all shadow-md"
            >
              LOGOUT
            </button>
          </div>
        )}
      </div>

      {/* Mega Menu - Only shown if NOT on admin page */}
      {!isAdminPage && activeMenu && (
        <div onMouseLeave={() => setActiveMenu(null)} className="mega-menu">
          {menuItems[activeMenu].map((section, i) => (
            <div key={i}>
              <h3 className="text-black font-bold text-xl mb-4">
                {section.title}
              </h3>
              <div className="space-y-2">
                {section.items.map((item, idx) => (
                  <p
                    key={idx}
                    className="text-gray-700 hover:text-black hover:translate-x-2 transition-all duration-200 cursor-pointer"
                  >
                    {item}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
