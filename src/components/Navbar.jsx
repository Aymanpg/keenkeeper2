import { Link, useLocation } from "react-router-dom";
import { Home, Clock, BarChart3 } from "lucide-react";
import logo from "../assets/logo.png";   // your logo.png

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    { href: "/", label: "Home", icon: Home },
    { href: "/timeline", label: "Timeline", icon: Clock },
    { href: "/stats", label: "Stats", icon: BarChart3 },
  ];

  return (
    <nav className="bg-white border-b border-[#1a8862] px-8 py-3 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <img src={logo} alt="KeenKeeper" className="h-10" />
      </div>

      <div className="flex items-center gap-2">
        {navLinks.map((link) => {
          const isActive = location.pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              to={link.href}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-base font-medium transition-all ${
                isActive
                  ? "bg-[#f0f7f4] text-[#244d3f]"
                  : "text-[#64748b] hover:text-[#244d3f]"
              }`}
            >
              <Icon className="w-5 h-5" />
              {link.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}