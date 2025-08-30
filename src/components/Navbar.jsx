import React from "react";
import { Link, useLocation } from "react-router-dom";
import layer1 from "../assets/Layer_1.png";

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    {
      name: "Services",
      path: "#",
      submenu: [
        { name: "Commercial & Mixed Use", path: "/service/com" },
        { name: "Residential Development", path: "/service/res" },
        { name: "Custom Homes", path: "/service/cus" },
      ],
    },
    { name: "About", path: "/about" },
  ];

  return (
    <nav className="absolute w-full top-0 bg-black/80 text-white flex justify-between items-center px-[141px] h-[120px] font-sans z-50">
      {/* Logo */}
      <div className="flex items-center">
        <img src={layer1} alt="logo" width={219} height={41} />
      </div>

      {/* Nav Items */}
      <ul className="flex items-center gap-[64px]">
        {navItems.map((item) => {
          // Determine if current nav item is active based on location
          const isActive =
            item.submenu
              ? item.submenu.some((sub) => location.pathname.startsWith(sub.path))
              : location.pathname === item.path;

          return (
            <li key={item.name} className="relative group">
              <Link
                to={item.path}
                className="flex items-center justify-center relative py-[20px] px-[10px] text-white font-medium text-base"
              >
                {item.name}

                {/* Blue underline */}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-[#1890FF] transition-all duration-300 ${
                    isActive ? "w-full" : "w-0"
                  }`}
                ></span>

                {/* Dropdown arrow for Services */}
                {item.submenu && <span className="ml-2 text-xs">▼</span>}
              </Link>

              {/* Dropdown Menu */}
              {item.submenu && (
                <div className="hidden group-hover:flex absolute top-full left-0 flex-col bg-black min-w-[240px] shadow-lg z-10">
                  {item.submenu.map((sub) => {
                    const subActive = location.pathname === sub.path;
                    return (
                      <Link
                        key={sub.name}
                        to={sub.path}
                        className={`block py-3 px-4 text-white hover:bg-gray-700 transition ${
                          subActive ? "bg-gray-800 font-semibold" : ""
                        }`}
                      >
                        {sub.name}
                      </Link>
                    );
                  })}
                </div>
              )}
            </li>
          );
        })}

        {/* Connect Button */}
        <li>
          <Link
            to="/connect"
            className="bg-[#1890FF] border border-white px-[24px] py-[12px] rounded text-[16px] font-medium leading-[24px] hover:bg-blue-700 transition"
          >
            Connect
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
