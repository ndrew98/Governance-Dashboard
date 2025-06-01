import { useState, useRef } from "react";
import { useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";

export default function Header({ user, onSidebarToggle }) {
  const dispatch = useDispatch();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  function handleClickOutside(e) {
    if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
      setDropdownOpen(false);
    }
  }

  // Attach event listener for outside click
  if (typeof window !== "undefined") {
    window.onclick = handleClickOutside;
  }

  return (
    <header className="bg-white shadow-md px-6 py-3 flex items-center justify-between relative z-10">
      <div className="flex items-center">
        <button
          onClick={onSidebarToggle}
          className="mr-4 text-gray-800 hover:text-accent focus:outline-none"
          aria-label="Toggle sidebar"
        >
          <i className="fas fa-bars text-2xl"></i>
        </button>
        <img
          src="/src/assets/react.svg"
          alt="Logo"
          className="w-10 h-10 mr-3"
        />
        <h1 className="text-2xl font-bold text-gray-900 tracking-wide">
          IT Governance Dashboard
        </h1>
      </div>

      <div className="flex items-center space-x-4">
        <button
          className="relative p-2 text-gray-700 hover:text-accent hover:bg-gray-100 rounded-full transition-colors duration-150 focus:outline-none"
          aria-label="Notifications"
        >
          <i className="fas fa-bell text-xl"></i>
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <button
          className="relative p-2 text-gray-700 hover:text-accent hover:bg-gray-100 rounded-full transition-colors duration-150 focus:outline-none"
          aria-label="Messages"
        >
          <i className="fas fa-envelope text-xl"></i>
          <span className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full border-2 border-white"></span>
        </button>
        <div className="relative flex items-center" ref={dropdownRef}>
          <button
            className="flex items-center focus:outline-none"
            onClick={() => setDropdownOpen((open) => !open)}
            aria-label="User menu"
          >
            <img
              src={user?.avatar || "/avatar.png"}
              alt="User"
              className="w-9 h-9 rounded-full border-2 border-gray-200 shadow mr-2"
            />
            <span className="font-semibold text-gray-900 hidden md:inline">
              {user?.name}
            </span>
            <i className="fas fa-chevron-down ml-2 text-gray-700"></i>
          </button>
          {dropdownOpen && (
            <div className="absolute right-0 mt-20 w-44 bg-white rounded-lg shadow-lg py-2 ring-1 ring-black/10 animate-fade-in z-20">
              <a
                href="/profile"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
              >
                Profile
              </a>
              <a
                href="/settings"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
              >
                Settings
              </a>
              <button
                className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 transition"
                onClick={() => {
                  // Handle logout logic here
                  console.log("Logging out...");
                  dispatch(logout());
                }}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
