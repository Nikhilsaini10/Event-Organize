import { motion } from "framer-motion";
import { 
  DollarSign, Calendar, Eye, Star, TrendingUp, MessageSquare,
  Package, Clock, CheckCircle, ArrowUpRight, Plus
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const stats = [
  { 
    title: "Total Earnings", 
    value: "$12,450", 
    change: "+18.2%", 
    icon: DollarSign,
    color: "from-rose to-rose-dark"
  },
  { 
    title: "Active Bookings", 
    value: "23", 
    change: "+5", 
    icon: Calendar,
    color: "from-lavender to-lavender-dark"
  },
  { 
    title: "Profile Views", 
    value: "1,892", 
    change: "+12.5%", 
    icon: Eye,
    color: "from-rose-light to-lavender"
  },
  { 
    title: "Avg. Rating", 
    value: "4.9", 
    change: "+0.2", 
    icon: Star,
    color: "from-lavender-dark to-rose-dark"
  },
];

const upcomingBookings = [
  { id: 1, client: "Sarah Johnson", event: "Wedding Photography", date: "Jan 20, 2024", time: "2:00 PM", status: "confirmed" },
  { id: 2, client: "Mike Chen", event: "Corporate Event", date: "Jan 22, 2024", time: "10:00 AM", status: "pending" },
  { id: 3, client: "Emily Davis", event: "Birthday Party", date: "Jan 25, 2024", time: "4:00 PM", status: "confirmed" },
];

const recentMessages = [
  { id: 1, from: "Amanda White", message: "Hi! I'm interested in your wedding package...", time: "2 min ago", unread: true },
  { id: 2, from: "David Brown", message: "Can you provide a quote for a corporate event?", time: "1 hour ago", unread: true },
  { id: 3, from: "Lisa Green", message: "Thank you for the amazing photos!", time: "3 hours ago", unread: false },
];

const services = [
  { id: 1, name: "Wedding Package", views: 456, bookings: 12, rating: 4.9 },
  { id: 2, name: "Corporate Events", views: 234, bookings: 8, rating: 4.8 },
  { id: 3, name: "Birthday Celebrations", views: 189, bookings: 5, rating: 4.7 },
];

export default function VendorDashboard() {
  return (
    <DashboardLayout role="vendor" userName="Bloom & Petal Events">
      <div className="space-y-6 pb-20 lg:pb-0">
        {/* Welcome */}
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-display font-bold">Welcome back!</h2>
            <p className="text-muted-foreground">Here's your business overview for today.</p>
          </div>
          <Button variant="hero">
            <Plus className="w-4 h-4 mr-2" />
            Add Service
          </Button>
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
                      <div className="flex items-center gap-1 mt-2 text-sm text-green-600">
                        <TrendingUp className="w-4 h-4" />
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

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Upcoming Bookings */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Upcoming Bookings</CardTitle>
              <Button variant="outline" size="sm">View All</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingBookings.map((booking) => (
                  <div key={booking.id} className="flex items-center justify-between p-4 rounded-xl bg-muted/50">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                        <Calendar className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{booking.event}</p>
                        <p className="text-sm text-muted-foreground">{booking.client}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{booking.date}</p>
                      <p className="text-sm text-muted-foreground">{booking.time}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      booking.status === "confirmed" 
                        ? "bg-green-100 text-green-700" 
                        : "bg-yellow-100 text-yellow-700"
                    }`}>
                      {booking.status}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Messages */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Messages</CardTitle>
              <Button variant="ghost" size="icon">
                <MessageSquare className="w-4 h-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentMessages.map((msg) => (
                  <div key={msg.id} className={`p-3 rounded-xl ${msg.unread ? "bg-accent/50" : "bg-muted/30"}`}>
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium text-sm">{msg.from}</p>
                      <span className="text-xs text-muted-foreground">{msg.time}</span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{msg.message}</p>
                    {msg.unread && (
                      <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Service Performance */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Service Performance</CardTitle>
            <Button variant="outline" size="sm">Manage Services</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {services.map((service) => (
                <div key={service.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Package className="w-5 h-5 text-primary" />
                      <span className="font-medium">{service.name}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" /> {service.views}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" /> {service.bookings}
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-primary text-primary" /> {service.rating}
                      </span>
                    </div>
                  </div>
                  <Progress value={(service.bookings / 15) * 100} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
