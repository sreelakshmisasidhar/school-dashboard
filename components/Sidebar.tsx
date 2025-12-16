import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-4">
      <h2 className="text-xl font-bold mb-6">School Dashboard</h2>

      <nav className="space-y-3">
        <Link href="/dashboard" className="block hover:text-gray-300">
          Dashboard
        </Link>
        <Link href="/dashboard/departments" className="block hover:text-gray-300">
          Departments
        </Link>
        <Link href="/dashboard/students" className="block hover:text-gray-300">
          Students
        </Link>
        <Link href="/dashboard/teachers" className="block hover:text-gray-300">
          Teachers
        </Link>
      </nav>
    </aside>
  );
}