import { ReactNode, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Home, Users, Calendar, Settings, LogOut, Bell, Search,
  Menu, X, ChevronDown, BarChart3, Package, MessageSquare, CreditCard,
  FileText, ShieldCheck, HelpCircle, Building, Ticket
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type UserRole = "admin" | "vendor" | "customer" | "staff";

interface DashboardLayoutProps {
  children: ReactNode;
  role: UserRole;
  userName?: string;
  userAvatar?: string;
}

const roleConfig = {
  admin: {
    title: "Admin Dashboard",
    gradient: "from-rose-dark to-lavender-dark",
    navItems: [
      { name: "Overview", icon: Home, path: "/dashboard/admin" },
      { name: "Analytics", icon: BarChart3, path: "/dashboard/admin/analytics" },
      { name: "Vendors", icon: Building, path: "/dashboard/admin/vendors" },
      { name: "Users", icon: Users, path: "/dashboard/admin/users" },
      { name: "Bookings", icon: Calendar, path: "/dashboard/admin/bookings" },
      { name: "Payments", icon: CreditCard, path: "/dashboard/admin/payments" },
      { name: "Content", icon: FileText, path: "/dashboard/admin/content" },
      { name: "Settings", icon: Settings, path: "/dashboard/admin/settings" },
    ],
  },
  vendor: {
    title: "Vendor Dashboard",
    gradient: "from-rose to-lavender",
    navItems: [
      { name: "Overview", icon: Home, path: "/dashboard/vendor" },
      { name: "My Services", icon: Package, path: "/dashboard/vendor/services" },
      { name: "Bookings", icon: Calendar, path: "/dashboard/vendor/bookings" },
      { name: "Messages", icon: MessageSquare, path: "/dashboard/vendor/messages" },
      { name: "Earnings", icon: CreditCard, path: "/dashboard/vendor/earnings" },
      { name: "Analytics", icon: BarChart3, path: "/dashboard/vendor/analytics" },
      { name: "Settings", icon: Settings, path: "/dashboard/vendor/settings" },
    ],
  },
  customer: {
    title: "My Dashboard",
    gradient: "from-lavender to-rose-light",
    navItems: [
      { name: "Overview", icon: Home, path: "/dashboard/customer" },
      { name: "My Bookings", icon: Calendar, path: "/dashboard/customer/bookings" },
      { name: "Wishlist", icon: Package, path: "/dashboard/customer/wishlist" },
      { name: "Messages", icon: MessageSquare, path: "/dashboard/customer/messages" },
      { name: "AI Planner", icon: Sparkles, path: "/ai-planner" },
      { name: "Settings", icon: Settings, path: "/dashboard/customer/settings" },
    ],
  },
  staff: {
    title: "Staff Dashboard",
    gradient: "from-lavender-dark to-rose",
    navItems: [
      { name: "Overview", icon: Home, path: "/dashboard/staff" },
      { name: "Tickets", icon: Ticket, path: "/dashboard/staff/tickets" },
      { name: "Disputes", icon: ShieldCheck, path: "/dashboard/staff/disputes" },
      { name: "Messages", icon: MessageSquare, path: "/dashboard/staff/messages" },
      { name: "Tasks", icon: FileText, path: "/dashboard/staff/tasks" },
      { name: "Help Center", icon: HelpCircle, path: "/dashboard/staff/help" },
    ],
  },
};

export default function DashboardLayout({ children, role, userName = "User", userAvatar }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const config = roleConfig[role];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Mobile Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-foreground/30 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={cn(
        "fixed lg:static inset-y-0 left-0 z-50 w-72 bg-card border-r border-border/50 transform transition-transform duration-300 shadow-soft-lg lg:shadow-none",
        sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-5 border-b border-border/50">
            <Link to="/" className="flex items-center gap-2.5">
              <div className={cn("w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center shadow-button", config.gradient)}>
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-display font-bold text-gradient">EventHub</span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 overflow-y-auto">
            <ul className="space-y-1">
              {config.navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                        isActive
                          ? "bg-primary text-primary-foreground shadow-button"
                          : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                      )}
                    >
                      <item.icon className="w-5 h-5" />
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* User Section */}
          <div className="p-4 border-t border-border/50">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
              <Avatar className="h-10 w-10 ring-2 ring-primary/20">
                <AvatarImage src={userAvatar} />
                <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                  {userName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{userName}</p>
                <Badge variant="muted" className="mt-0.5 capitalize text-2xs">{role}</Badge>
              </div>
              <Button variant="ghost" size="icon-sm" className="flex-shrink-0">
                <ChevronDown className="w-4 h-4" />
              </Button>
            </div>
            
            <Button variant="ghost" className="w-full justify-start mt-2 text-muted-foreground hover:text-destructive">
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-border/50">
          <div className="flex items-center justify-between p-4 gap-4">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="icon-sm"
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>
              
              <div>
                <h1 className="text-lg font-display font-semibold">{config.title}</h1>
                <p className="text-xs text-muted-foreground hidden sm:block">Welcome back, {userName}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden md:block relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search..." 
                  className="pl-10 w-56 h-10 bg-muted/50 border-0"
                />
              </div>

              <Button variant="ghost" size="icon-sm" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive status-pulse" />
              </Button>

              <Avatar className="w-9 h-9 ring-2 ring-border">
                <AvatarImage src={userAvatar} />
                <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                  {userName.charAt(0)}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 lg:hidden bg-card/95 backdrop-blur-xl border-t border-border/50 z-30 safe-area-pb">
        <div className="flex justify-around py-2 px-2">
          {config.navItems.slice(0, 5).map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "flex flex-col items-center py-2 px-3 rounded-xl transition-colors",
                  isActive ? "text-primary bg-accent" : "text-muted-foreground"
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-2xs mt-1 font-medium">{item.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
