import { motion } from "framer-motion";
import { 
  Ticket, ShieldCheck, MessageSquare, FileText, CheckCircle, Clock,
  AlertTriangle, Users, TrendingUp, ArrowRight
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";

const stats = [
  { title: "Open Tickets", value: "12", icon: Ticket, color: "from-rose to-rose-dark" },
  { title: "Pending Disputes", value: "3", icon: ShieldCheck, color: "from-lavender to-lavender-dark" },
  { title: "Messages Today", value: "28", icon: MessageSquare, color: "from-rose-light to-lavender" },
  { title: "Tasks Completed", value: "15", icon: FileText, color: "from-lavender-dark to-rose-dark" },
];

const openTickets = [
  { id: 1, subject: "Booking issue - payment not processed", customer: "John Smith", priority: "high", time: "2 hours ago" },
  { id: 2, subject: "Vendor profile update request", customer: "Emily Davis", priority: "medium", time: "3 hours ago" },
  { id: 3, subject: "Refund request - event cancelled", customer: "Mike Johnson", priority: "high", time: "5 hours ago" },
  { id: 4, subject: "Account verification help", customer: "Sarah Wilson", priority: "low", time: "1 day ago" },
];

const disputes = [
  { id: 1, parties: "Customer vs Bloom & Petal", amount: "$500", status: "under_review", date: "Jan 15, 2024" },
  { id: 2, parties: "Customer vs Capture Dreams", amount: "$250", status: "pending_response", date: "Jan 14, 2024" },
  { id: 3, parties: "Customer vs Elite Catering", amount: "$1,200", status: "escalated", date: "Jan 12, 2024" },
];

const assignedTasks = [
  { id: 1, task: "Review vendor application - Dream Decor", deadline: "Today", progress: 80 },
  { id: 2, task: "Update FAQ documentation", deadline: "Tomorrow", progress: 45 },
  { id: 3, task: "Follow up on refund requests", deadline: "This week", progress: 20 },
];

export default function StaffDashboard() {
  return (
    <DashboardLayout role="staff" userName="Staff Member">
      <div className="space-y-6 pb-20 lg:pb-0">
        {/* Welcome */}
        <div>
          <h2 className="text-2xl font-display font-bold">Good morning!</h2>
          <p className="text-muted-foreground">Here's what needs your attention today.</p>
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
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                      <p className="text-3xl font-display font-bold">{stat.value}</p>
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
          {/* Open Tickets */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Open Tickets</CardTitle>
              <Button variant="outline" size="sm">View All</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {openTickets.map((ticket) => (
                  <div key={ticket.id} className="flex items-start justify-between p-4 rounded-xl bg-muted/50">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`w-2 h-2 rounded-full ${
                          ticket.priority === "high" ? "bg-destructive" :
                          ticket.priority === "medium" ? "bg-yellow-500" :
                          "bg-green-500"
                        }`} />
                        <p className="font-medium text-sm">{ticket.subject}</p>
                      </div>
                      <p className="text-sm text-muted-foreground">{ticket.customer}</p>
                      <p className="text-xs text-muted-foreground mt-1">{ticket.time}</p>
                    </div>
                    <Button variant="ghost" size="sm">
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Disputes */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Active Disputes</CardTitle>
              <Button variant="outline" size="sm">View All</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {disputes.map((dispute) => (
                  <div key={dispute.id} className="p-4 rounded-xl bg-muted/50">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium text-sm">{dispute.parties}</p>
                        <p className="text-lg font-semibold text-primary">{dispute.amount}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        dispute.status === "under_review" ? "bg-blue-100 text-blue-700" :
                        dispute.status === "pending_response" ? "bg-yellow-100 text-yellow-700" :
                        "bg-red-100 text-red-700"
                      }`}>
                        {dispute.status.replace("_", " ")}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-muted-foreground">{dispute.date}</p>
                      <Button variant="outline" size="sm">Review</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tasks */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">My Tasks</CardTitle>
            <Button variant="outline" size="sm">Add Task</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {assignedTasks.map((task) => (
                <div key={task.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        task.progress >= 80 ? "bg-green-100" :
                        task.progress >= 50 ? "bg-blue-100" :
                        "bg-yellow-100"
                      }`}>
                        {task.progress >= 80 ? (
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        ) : (
                          <Clock className="w-4 h-4 text-muted-foreground" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{task.task}</p>
                        <p className="text-sm text-muted-foreground">Deadline: {task.deadline}</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium">{task.progress}%</span>
                  </div>
                  <Progress value={task.progress} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button variant="outline" className="h-auto py-6 flex-col gap-2">
            <Ticket className="w-6 h-6 text-primary" />
            <span>New Ticket</span>
          </Button>
          <Button variant="outline" className="h-auto py-6 flex-col gap-2">
            <MessageSquare className="w-6 h-6 text-primary" />
            <span>Internal Chat</span>
          </Button>
          <Button variant="outline" className="h-auto py-6 flex-col gap-2">
            <Users className="w-6 h-6 text-primary" />
            <span>User Lookup</span>
          </Button>
          <Button variant="outline" className="h-auto py-6 flex-col gap-2">
            <ShieldCheck className="w-6 h-6 text-primary" />
            <span>Escalate Issue</span>
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
