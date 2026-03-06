"use client";

import { useState } from "react";
import Sidebar from "@/components/shared/Sidebar";
import { useAppSelector } from "@/redux/hooks";
import { Menu, Bell, User } from "lucide-react"; 
interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout = ({ children }: AdminLayoutProps) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { user } = useAppSelector((state) => state.auth);

  return (
    <div className="flex min-h-screen bg-gray-50 overflow-hidden">
      {/* sidebar component */}
      <Sidebar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />

      {/* main component */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <header className="h-[70px] bg-white border-b flex items-center justify-between px-6 shrink-0 z-20 shadow-sm">
          
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>

            <h1 className="text-lg font-semibold text-gray-700 hidden md:block">
              Welcome back,{" "}
              <span className="text-green-600">{user?.name || "Admin"}</span>
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:text-green-600 transition">
              <Bell size={20} />
            </button>
            <div className="flex items-center gap-3 pl-4 border-l">
              <div className="text-right hidden sm:block">
                <p className="text-xm font-bold text-gray-800 leading-none">
                  {user?.name}
                </p>
                <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-bold border border-green-200">
                {user?.name?.charAt(0) || <User size={20} />}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#F9FAFB] no-scrollbar">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;