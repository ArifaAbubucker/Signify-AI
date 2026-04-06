"use client";

import { useState } from "react";

export default function Pagination() {
  const [page, setPage] = useState(1);

  return (
    <div className="flex justify-end items-center gap-2 mt-4">

      <button
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        className="px-3 py-1 border rounded-lg hover:bg-gray-100"
      >
        Previous
      </button>

      {[1, 2, 3].map((num) => (
        <button
          key={num}
          onClick={() => setPage(num)}
          className={`px-3 py-1 rounded-lg ${
            page === num
              ? "bg-blue-600 text-white"
              : "border hover:bg-gray-100"
          }`}
        >
          {num}
        </button>
      ))}

      <button
        onClick={() => setPage((p) => p + 1)}
        className="px-3 py-1 border rounded-lg hover:bg-gray-100"
      >
        Next
      </button>
    </div>
  );
}