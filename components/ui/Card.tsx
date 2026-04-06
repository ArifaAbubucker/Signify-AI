"use client";

export default function Card({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl shadow p-5">
      {children}
    </div>
  );
}