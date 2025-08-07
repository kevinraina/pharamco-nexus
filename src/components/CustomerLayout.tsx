import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  FileText,
  LogOut,
} from "lucide-react";
import { Outlet, NavLink, Link } from "react-router-dom";
import { useAuth } from "@/lib/auth.tsx";

const customerLinks = [
  { to: "/customer-dashboard", icon: <LayoutDashboard size={20} />, label: "Dashboard" },
  { to: "/request-prescription", icon: <FileText size={20} />, label: "Request Prescription" },
];

export const CustomerLayout = () => {
  const { logout } = useAuth();

  const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 p-2 rounded-lg text-sm w-full ${
      isActive
        ? "bg-primary text-primary-foreground"
        : "text-muted-foreground hover:bg-muted"
    }`;

  return (
    <div className="flex h-screen w-full bg-background">
      <Sidebar>
        <SidebarHeader>
          <Link to="/customer-dashboard" className="text-xl font-bold">PharmacoNexus</Link>
        </SidebarHeader>
        <SidebarMenu className="flex-1">
          {customerLinks.map((link) => (
            <SidebarMenuItem key={link.to}>
              <NavLink to={link.to} end>
                {({ isActive }) => (
                  <SidebarMenuButton
                    className={getNavLinkClass({ isActive })}
                    icon={link.icon}
                  >
                    {link.label}
                  </SidebarMenuButton>
                )}
              </NavLink>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={logout}
                className="flex items-center gap-2 p-2 rounded-lg text-sm w-full text-muted-foreground hover:bg-muted"
                icon={<LogOut size={20} />}
              >
                Logout
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          <SidebarTrigger />
        </SidebarFooter>
      </Sidebar>
      <main className="flex-1 min-w-0 overflow-y-auto p-4 sm:p-6 md:p-8">
        <Outlet />
      </main>
    </div>
  );
};
