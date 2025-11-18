import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function MainLayout({ children, rightControls }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex dark:bg-gray-900 min-h-screen">
      <Sidebar isOpen={sidebarOpen} toggle={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col">
        <Navbar toggleSidebar={() => setSidebarOpen(true)}>
          {rightControls}
        </Navbar>

        <main className="p-4">
          {children}
        </main>
      </div>
    </div>
  );
}
