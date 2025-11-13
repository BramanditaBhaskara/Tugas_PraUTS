import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Content */}
      <main className="flex-1 max-w-6xl mx-auto p-6">
        <Outlet /> {/* Ganti {children} dengan <Outlet /> */}
      </main>

      {/* Footer */}
      <footer className="bg-blue-600 border-t text-center py-4">
        <p>© 2025 MyToko | Version 1.0</p>
      </footer>
    </div>
  );
}
