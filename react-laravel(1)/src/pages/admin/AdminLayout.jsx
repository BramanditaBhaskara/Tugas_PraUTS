import { NavLink, Outlet } from "react-router-dom";

export default function AdminLayout() {
  const navItems = [
    { name: "Dashboard", path: "/admin" },
    { name: "Kelola Produk", path: "/admin/products" },
    { name: "Kelola Pengguna", path: "/admin/users" },
  ];

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-indigo-800 text-white flex flex-col p-6">
        <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>

        <nav className="flex flex-col space-y-3">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `block px-4 py-2 rounded transition ${
                  isActive
                    ? "bg-indigo-600 text-white font-semibold"
                    : "hover:bg-indigo-700"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-indigo-700">
          <p className="text-sm text-indigo-200">© 2025 Admin Panel</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-gray-100 p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
