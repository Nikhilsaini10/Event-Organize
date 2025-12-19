import { motion } from "framer-motion";
import { 
  Users, Building, Calendar, DollarSign, TrendingUp, TrendingDown,
  ArrowUpRight, ArrowDownRight, CheckCircle, XCircle, Clock, Eye
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const stats = [
  { 
    title: "Total Revenue", 
    value: "$124,500", 
    change: "+12.5%", 
    trend: "up",
    icon: DollarSign,
    color: "from-rose to-rose-dark"
  },
  { 
    title: "Total Vendors", 
    value: "1,247", 
    change: "+8.2%", 
    trend: "up",
    icon: Building,
    color: "from-lavender to-lavender-dark"
  },
  { 
    title: "Total Users", 
    value: "45,892", 
    change: "+23.1%", 
    trend: "up",
    icon: Users,
    color: "from-rose-light to-lavender"
  },
  { 
    title: "Active Bookings", 
    value: "892", 
    change: "-2.4%", 
    trend: "down",
    icon: Calendar,
    color: "from-lavender-dark to-rose-dark"
  },
];

const pendingVendors = [
  { id: 1, name: "Sunset Photography", category: "Photography", date: "2024-01-15", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop" },
  { id: 2, name: "Elite Catering Co.", category: "Catering", date: "2024-01-14", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop" },
  { id: 3, name: "Dream Decor", category: "Decorations", date: "2024-01-13", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop" },
];

const recentBookings = [
  { id: 1, customer: "Sarah Johnson", vendor: "Bloom & Petal", amount: "$2,500", status: "completed" },
  { id: 2, customer: "Mike Chen", vendor: "Capture Dreams", amount: "$1,800", status: "pending" },
  { id: 3, customer: "Emily Davis", vendor: "Gourmet Delights", amount: "$4,200", status: "confirmed" },
  { id: 4, customer: "James Wilson", vendor: "Harmony Entertainment", amount: "$950", status: "cancelled" },
];

export default function AdminDashboard() {
  return (
    <DashboardLayout role="admin" userName="Admin User">
      <div className="space-y-6 pb-20 lg:pb-0">
        {/* Welcome */}
        <div>
          <h2 className="text-2xl font-display font-bold">Welcome back, Admin!</h2>
          <p className="text-muted-foreground">Here's what's happening on the platform today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="relative overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                      <p className="text-3xl font-display font-bold">{stat.value}</p>
                      <div className={`flex items-center gap-1 mt-2 text-sm ${
                        stat.trend === "up" ? "text-green-600" : "text-destructive"
                      }`}>
                        {stat.trend === "up" ? (
                          <TrendingUp className="w-4 h-4" />
                        ) : (
                          <TrendingDown className="w-4 h-4" />
                        )}
                        {stat.change}
                      </div>
                    </div>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                      <stat.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Pending Vendor Approvals */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Pending Vendor Approvals</CardTitle>
              <Button variant="outline" size="sm">View All</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingVendors.map((vendor) => (
                  <div key={vendor.id} className="flex items-center justify-between p-4 rounded-xl bg-muted/50">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={vendor.avatar} />
                        <AvatarFallback>{vendor.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{vendor.name}</p>
                        <p className="text-sm text-muted-foreground">{vendor.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-green-600 hover:text-green-700 hover:bg-green-50">
                        <CheckCircle className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive hover:bg-destructive/10">
                        <XCircle className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Bookings */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Recent Bookings</CardTitle>
              <Button variant="outline" size="sm">View All</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentBookings.map((booking) => (
                  <div key={booking.id} className="flex items-center justify-between p-4 rounded-xl bg-muted/50">
                    <div>
                      <p className="font-medium">{booking.customer}</p>
                      <p className="text-sm text-muted-foreground">{booking.vendor}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{booking.amount}</p>
                      <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
                        booking.status === "completed" ? "bg-green-100 text-green-700" :
                        booking.status === "pending" ? "bg-yellow-100 text-yellow-700" :
                        booking.status === "confirmed" ? "bg-blue-100 text-blue-700" :
                        "bg-red-100 text-red-700"
                      }`}>
                        {booking.status === "completed" && <CheckCircle className="w-3 h-3" />}
                        {booking.status === "pending" && <Clock className="w-3 h-3" />}
                        {booking.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button variant="outline" className="h-auto py-4 flex-col gap-2">
                <Building className="w-6 h-6 text-primary" />
                <span>Add Vendor</span>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex-col gap-2">
                <Users className="w-6 h-6 text-primary" />
                <span>Manage Users</span>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex-col gap-2">
                <Calendar className="w-6 h-6 text-primary" />
                <span>View Bookings</span>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex-col gap-2">
                <DollarSign className="w-6 h-6 text-primary" />
                <span>Payment Reports</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
