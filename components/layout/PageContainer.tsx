"use client";

export default function PageContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {children}
    </div>
  );
}