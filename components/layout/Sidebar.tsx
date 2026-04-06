"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menu = [
  { name: "Dashboard", path: "/dashboard" },
  { name: "Live Capture", path: "/live-capture" },
  { name: "Transcripts", path: "/transcripts" },
  { name: "Domain Mode", path: "/domain-mode" },
  { name: "Settings", path: "/settings" },
  { name: "Upgrade", path: "/upgrade" },
  { name: "Caregiver", path: "/caregiver" }, // 🔥 ADD THIS
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 bg-white border-r p-4 flex flex-col">

      {/* 🔹 Logo */}
      <h1 className="text-xl font-bold mb-6">Signify AI</h1>

      {/* 🔹 Menu */}
      <nav className="space-y-2">
        {menu.map((item) => {
          const isActive = pathname === item.path;

          return (
            <Link
              key={item.name}
              href={item.path}
              className={`block px-4 py-2 rounded-lg transition ${
                isActive
                  ? "bg-blue-100 text-blue-600 font-medium"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>

    </div>
  );
}