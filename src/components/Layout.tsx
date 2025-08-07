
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
  Box,
  FileText,
  Users,
  ShoppingCart,
  LogOut,
  Settings,
  Bell,
} from "lucide-react";
import { Outlet, NavLink, Link } from "react-router-dom";
import { useAuth } from "@/lib/auth.tsx";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { getUserNotifications, markNotificationRead, Notification } from "@/lib/dataStore";
import { useState, useEffect } from "react";

const pharmacistLinks = [
  { to: "/", icon: <LayoutDashboard size={20} />, label: "Dashboard" },
  { to: "/inventory", icon: <Box size={20} />, label: "Inventory" },
  { to: "/prescriptions", icon: <FileText size={20} />, label: "Prescriptions" },
  { to: "/patients", icon: <Users size={20} />, label: "Patients" },
  { to: "/pos", icon: <ShoppingCart size={20} />, label: "Point of Sale" },
];

const adminLinks = [
  { to: "/admin/dashboard", icon: <LayoutDashboard size={20} />, label: "Overview" },
  { to: "/admin/users", icon: <Users size={20} />, label: "User Management" },
  { to: "/admin/settings", icon: <Settings size={20} />, label: "System Settings" },
];

export const Layout = () => {
  const { user, logout } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    if (user) {
      const userNotifications = getUserNotifications(user.id);
      setNotifications(userNotifications);
    }
  }, [user]);

  const handleNotificationClick = (notificationId: string) => {
    markNotificationRead(notificationId);
    // Refresh notifications
    if (user) {
      const userNotifications = getUserNotifications(user.id);
      setNotifications(userNotifications);
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 p-2 rounded-lg text-sm w-full ${
      isActive
        ? "bg-primary text-primary-foreground"
        : "text-muted-foreground hover:bg-muted"
    }`;

  const links = user?.role === "admin" ? adminLinks : pharmacistLinks;
  const homeLink = user?.role === "admin" ? "/admin/dashboard" : "/";

  return (
    <div className="flex h-screen w-full bg-background">
      <Sidebar>
        <SidebarHeader>
          <Link to={homeLink} className="text-xl font-bold">PharmacoNexus</Link>
        </SidebarHeader>
        <SidebarMenu className="flex-1">
          {links.map((link) => (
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
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header with notifications */}
        <header className="flex items-center justify-between p-4 border-b bg-background">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold">Welcome back, {user?.name}</h2>
          </div>
          <div className="flex items-center gap-4">
            {/* Notification Bell */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="relative">
                  <Bell className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <Badge 
                      variant="destructive" 
                      className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
                    >
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </Badge>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel>
                  Notifications ({unreadCount} unread)
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {notifications.length === 0 ? (
                  <DropdownMenuItem disabled>
                    No notifications
                  </DropdownMenuItem>
                ) : (
                  notifications.slice(0, 10).map((notification) => (
                    <DropdownMenuItem
                      key={notification.id}
                      onClick={() => handleNotificationClick(notification.id)}
                      className={`flex flex-col items-start p-3 ${
                        !notification.read ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
                      }`}
                    >
                      <div className="font-medium text-sm">{notification.title}</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {notification.message}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {new Date(notification.createdAt).toLocaleString()}
                      </div>
                    </DropdownMenuItem>
                  ))
                )}
                {notifications.length > 10 && (
                  <DropdownMenuItem disabled>
                    + {notifications.length - 10} more...
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
