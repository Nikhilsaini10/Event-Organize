import { motion } from "framer-motion";
import { 
  Calendar, Heart, MessageSquare, Sparkles, Star, Clock,
  MapPin, ArrowRight, ChevronRight
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const upcomingEvents = [
  { 
    id: 1, 
    name: "Wedding Celebration", 
    date: "Feb 14, 2024", 
    time: "3:00 PM",
    vendor: "Bloom & Petal Events",
    location: "Grand Ballroom, NYC",
    status: "confirmed",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=100&h=100&fit=crop"
  },
  { 
    id: 2, 
    name: "Birthday Party", 
    date: "Feb 28, 2024", 
    time: "5:00 PM",
    vendor: "Sweet Celebrations",
    location: "Home",
    status: "pending",
    image: "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=100&h=100&fit=crop"
  },
];

const wishlistItems = [
  {
    id: 1,
    name: "Capture Dreams Studio",
    category: "Photography",
    rating: 4.8,
    price: "$$$",
    image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=200&h=150&fit=crop"
  },
  {
    id: 2,
    name: "Gourmet Delights Catering",
    category: "Catering",
    rating: 4.9,
    price: "$$$",
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=200&h=150&fit=crop"
  },
  {
    id: 3,
    name: "Harmony Entertainment",
    category: "Entertainment",
    rating: 4.7,
    price: "$$",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=150&fit=crop"
  },
];

const recentMessages = [
  { id: 1, from: "Bloom & Petal Events", message: "Your booking has been confirmed! We're excited to...", time: "1 hour ago", unread: true },
  { id: 2, from: "Capture Dreams Studio", message: "Thank you for your inquiry. We have availability on...", time: "3 hours ago", unread: false },
];

const quickStats = [
  { label: "Upcoming Events", value: "2", icon: Calendar, color: "from-rose to-rose-dark" },
  { label: "Wishlist Items", value: "5", icon: Heart, color: "from-lavender to-lavender-dark" },
  { label: "Messages", value: "3", icon: MessageSquare, color: "from-rose-light to-lavender" },
];

export default function CustomerDashboard() {
  return (
    <DashboardLayout role="customer" userName="Sarah Johnson">
      <div className="space-y-6 pb-20 lg:pb-0">
        {/* Welcome */}
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-display font-bold">Welcome back, Sarah!</h2>
            <p className="text-muted-foreground">Ready to plan your next event?</p>
          </div>
          <Link to="/ai-planner">
            <Button variant="hero">
              <Sparkles className="w-4 h-4 mr-2" />
              AI Planner
            </Button>
          </Link>
        </div>

        {/* Quick Stats */}
        <div className="grid sm:grid-cols-3 gap-4">
          {quickStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="p-6 flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-3xl font-display font-bold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Upcoming Events */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Upcoming Events</CardTitle>
              <Button variant="outline" size="sm">View All</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="flex gap-4 p-4 rounded-xl bg-muted/50">
                    <img 
                      src={event.image} 
                      alt={event.name}
                      className="w-20 h-20 rounded-xl object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold">{event.name}</h3>
                          <p className="text-sm text-muted-foreground">{event.vendor}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          event.status === "confirmed" 
                            ? "bg-green-100 text-green-700" 
                            : "bg-yellow-100 text-yellow-700"
                        }`}>
                          {event.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" /> {event.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" /> {event.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" /> {event.location}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
                
                {upcomingEvents.length === 0 && (
                  <div className="text-center py-8">
                    <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No upcoming events</p>
                    <Link to="/vendors">
                      <Button variant="link" className="mt-2">
                        Browse Vendors <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Messages */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Messages</CardTitle>
              <Button variant="ghost" size="icon">
                <ChevronRight className="w-4 h-4" />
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

        {/* Wishlist */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <Heart className="w-5 h-5 text-primary" />
              My Wishlist
            </CardTitle>
            <Button variant="outline" size="sm">View All</Button>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {wishlistItems.map((item) => (
                <Link 
                  key={item.id}
                  to={`/vendors/${item.id}`}
                  className="group flex gap-4 p-4 rounded-xl bg-muted/50 hover:bg-accent/50 transition-colors"
                >
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium truncate group-hover:text-primary transition-colors">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">{item.category}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Star className="w-3 h-3 fill-primary text-primary" />
                      <span className="text-sm">{item.rating}</span>
                      <span className="text-sm text-muted-foreground">{item.price}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Planner CTA */}
        <Card className="gradient-primary">
          <CardContent className="p-8 text-center text-primary-foreground">
            <Sparkles className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-2xl font-display font-bold mb-2">Need Help Planning?</h3>
            <p className="opacity-90 mb-6">Let our AI assistant help you find the perfect vendors and create your event timeline.</p>
            <Link to="/ai-planner">
              <Button variant="glass" size="lg">
                Start AI Planner
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
