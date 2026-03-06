"use client";

import { useAppSelector } from "@/redux/hooks";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch } from "react-redux";
import Cookies from "js-cookie";
import Link from "next/link";
import * as LucideIcons from "lucide-react";
import Swal from "sweetalert2";
import { logout } from "@/redux/features/auth/authSlice";
import {
  adminNavLinks,
  doctorNavLinks,
  staffNavLink,
} from "@/constants/navigation";
import { NavLink } from "@/app/types/sidebar";
import { ComponentType } from "react";

interface SidebarProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: (open: boolean) => void;
}

const Sidebar = ({ isSidebarOpen, setIsSidebarOpen }: SidebarProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const role = user?.role ?? Cookies.get("role") ?? null;

  const sideBarItems: NavLink[] = (() => {
    switch (role) {
      case "admin":
        return adminNavLinks;
      case "doctor":
        return doctorNavLinks;
      case "staff":
        return staffNavLink;
      default:
        return [];
    }
  })();

  const [openParent, setOpenParent] = useState<string | null>(null);

  const handleLogout = () => {
    Swal.fire({
      title: "Logout?",
      text: "Are you sure you want to exit?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Logout",
    }).then((result) => {
      if (result.isConfirmed) {
        Cookies.remove("token");
        Cookies.remove("role");
        localStorage.removeItem("user");
        dispatch(logout());
        router.push("/login");
      }
    });
  };

  const renderIcon = (iconName: string) => {
    if (!iconName)
      return <LucideIcons.HelpCircle size={20} className="min-w-[20px]" />;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const Icons = LucideIcons as unknown as Record<string, ComponentType<any>>;
    const IconComponent = Icons[iconName];
    if (IconComponent) {
      return <IconComponent size={20} className="min-w-[20px]" />;
    }
    return <LucideIcons.HelpCircle size={20} />;
  };

  return (
    <>
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 transition-opacity duration-300"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-white border-r transition-all duration-300 shadow-xl 
          ${isSidebarOpen ? "translate-x-0 w-64" : "-translate-x-full w-0"} 
          lg:static lg:translate-x-0 lg:block ${
            isSidebarOpen ? "lg:w-64" : "lg:w-20"
          }
          
          overflow-hidden`}
      >
        <div className="flex flex-col h-full">
          <div className="p-5 flex items-center justify-between border-b h-[70px]">
            <div className="flex items-center gap-3 overflow-hidden">
              {isSidebarOpen && (
                <div className="flex items-center gap-3 animate-in fade-in duration-300">
                  <div className="bg-green-100 p-2 rounded-lg shrink-0">
                    <LucideIcons.Activity
                      className="text-green-600"
                      size={24}
                    />
                  </div>
                  <span className="font-bold text-xl text-gray-800 tracking-tight whitespace-nowrap">
                    Hospital<span className="text-green-600">Care</span>
                  </span>
                </div>
              )}
            </div>

            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
            >
              {isSidebarOpen ? (
                <LucideIcons.X size={20} />
              ) : (
                <LucideIcons.Menu size={20} />
              )}
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto p-3 space-y-1 no-scrollbar mt-4">
            {sideBarItems.map((item) => {
              const isActive = pathname === item.href;
              const isParent = item.type === "parent";
              const isOpen = openParent === item.name;

              if (isParent) {
                return (
                  <div key={item.name} className="space-y-1">
                    <button
                      onClick={() => setOpenParent(isOpen ? null : item.name)}
                      className={`w-full flex items-center p-3 rounded-xl transition-all duration-200 ${
                        isOpen
                          ? "bg-green-50 text-green-700"
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      {renderIcon(item.icon)}
                      {isSidebarOpen && (
                        <>
                          <span className="ml-3 flex-1 text-left font-medium">
                            {item.name}
                          </span>
                          <LucideIcons.ChevronDown
                            size={16}
                            className={`transition-transform ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </>
                      )}
                    </button>

                    {/* Sub Links */}
                    {isOpen && isSidebarOpen && item.SubLink && (
                      <div className="ml-9 border-l-2 border-green-100 pl-2 space-y-1 animate-in slide-in-from-top-1">
                        {item.SubLink.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.href || "#"}
                            className={`flex items-center p-2.5 text-sm rounded-lg transition-all ${
                              pathname === sub.href
                                ? "text-green-700 bg-green-50 font-semibold"
                                : "text-gray-500 hover:bg-gray-50"
                            }`}
                          >
                            <span className="mr-2">{renderIcon(sub.icon)}</span>
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  href={item.href || "#"}
                  className={`flex items-center p-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? "bg-green-600 text-white shadow-md shadow-green-200"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {renderIcon(item.icon)}
                  {isSidebarOpen && (
                    <span className="ml-3 font-medium whitespace-nowrap">
                      {item.name}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          <button
            onClick={handleLogout}
            className="p-4 flex items-center gap-3 text-red-600 hover:bg-red-50 border-t transition w-full"
          >
            <div className="shrink-0">
              <LucideIcons.LogOut size={20} />
            </div>
            {isSidebarOpen && <span className="font-bold">Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
