"use client";

export default function Topbar() {
  return (
    <div className="h-16 bg-white border-b flex items-center justify-between px-6">

      {/* 🔹 Search */}
      <input
        type="text"
        placeholder="Search..."
        className="w-1/3 px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
      />

      {/* 🔹 User */}
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-600">User</span>
        <div className="w-8 h-8 bg-blue-500 text-white flex items-center justify-center rounded-full">
          U
        </div>
      </div>

    </div>
  );
}