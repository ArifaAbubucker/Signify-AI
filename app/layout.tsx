import "@/styles/globals.css";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <div className="flex h-screen">

          {/* 🔹 Sidebar */}
          <Sidebar />

          {/* 🔹 Main Content */}
          <div className="flex-1 flex flex-col">

            {/* 🔹 Topbar */}
            <Topbar />

            {/* 🔹 Page Content */}
            <main className="flex-1 overflow-y-auto p-6">
              {children}
            </main>

          </div>
        </div>
      </body>
    </html>
  );
}