import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Sparkles, Bot, User, Calendar, MapPin, DollarSign, Users, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const suggestedQuestions = [
  "Help me plan a wedding for 150 guests",
  "What's the average budget for a corporate event?",
  "Find photographers in Los Angeles",
  "Suggest vendors for a birthday party",
];

export default function AIPlannerPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content: "Hello! I'm your AI Event Planner. I can help you discover the perfect vendors, create event timelines, manage budgets, and answer any questions about planning your special occasion. What would you like to plan today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const responses: Record<string, string> = {
      wedding: `I'd love to help you plan your dream wedding! For 150 guests, here's what I recommend:

**Budget Estimate**: $30,000 - $75,000

**Key Vendors Needed**:
• Venue - 40% of budget
• Catering - 25% of budget  
• Photography - 10% of budget
• Decorations & Flowers - 10%
• Entertainment - 8%
• Other - 7%

Would you like me to find specific vendors in your area? Just tell me your location and preferred style!`,
      budget: `Great question! Here's a quick budget guide:

**Small Events (50 guests)**: $5,000 - $15,000
**Medium Events (100 guests)**: $15,000 - $35,000
**Large Events (200+ guests)**: $35,000 - $100,000+

For corporate events specifically, expect to spend:
• Venue rental: $1,000 - $5,000
• Catering: $50 - $150 per person
• A/V equipment: $500 - $3,000
• Entertainment: $500 - $5,000

What type of corporate event are you planning?`,
      photographer: `I found some amazing photographers in Los Angeles! Here are my top recommendations:

1. **Capture Dreams Studio** ⭐ 4.8 - $$$
   Specializes in candid moments and storytelling
   
2. **Golden Hour Photography** ⭐ 4.9 - $$$$
   Luxury wedding and event photography
   
3. **Urban Lens Co.** ⭐ 4.7 - $$
   Modern, editorial style photos

Would you like me to check their availability or compare their packages?`,
      birthday: `How exciting! Let me suggest the perfect vendors for your birthday celebration:

🎂 **Sweet Celebrations Bakery** - Custom cakes
🎵 **Harmony Entertainment** - DJs & live music
🎈 **Elegant Decor Studio** - Party decorations
📸 **Capture Dreams Studio** - Photography

**Quick Tips**:
• Book vendors 4-6 weeks in advance
• Consider a theme to tie everything together
• Don't forget about lighting for photos!

What age group is this party for? I can give more specific recommendations!`,
    };

    let aiResponse = "I'd be happy to help with that! Could you tell me more about your event? For example:\n\n• What type of event is it?\n• How many guests are you expecting?\n• What's your approximate budget?\n• Where will it be located?";

    if (input.toLowerCase().includes("wedding")) {
      aiResponse = responses.wedding;
    } else if (input.toLowerCase().includes("budget") || input.toLowerCase().includes("cost")) {
      aiResponse = responses.budget;
    } else if (input.toLowerCase().includes("photographer") || input.toLowerCase().includes("photo")) {
      aiResponse = responses.photographer;
    } else if (input.toLowerCase().includes("birthday")) {
      aiResponse = responses.birthday;
    }

    const assistantMessage: Message = {
      id: messages.length + 2,
      role: "assistant",
      content: aiResponse,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, assistantMessage]);
    setIsTyping(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-display font-bold text-gradient">EventHub</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link to="/vendors" className="text-foreground/80 hover:text-primary transition-colors">Vendors</Link>
            <Link to="/ai-planner" className="text-primary font-medium">AI Planner</Link>
            <Link to="/about" className="text-foreground/80 hover:text-primary transition-colors">About</Link>
          </div>
          
          <div className="flex items-center gap-3">
            <Link to="/auth">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link to="/auth?mode=register">
              <Button variant="hero" size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 pt-20 flex">
        {/* Sidebar */}
        <aside className="hidden lg:block w-80 border-r border-border bg-card p-6">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                <Bot className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h2 className="font-semibold">AI Event Planner</h2>
                <p className="text-sm text-muted-foreground">Powered by AI</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Your intelligent assistant for planning perfect events. Ask me anything about vendors, budgets, or event planning!
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-medium flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-primary" />
              Quick Actions
            </h3>
            <div className="space-y-2">
              <button className="w-full p-3 rounded-xl bg-muted/50 hover:bg-accent text-left text-sm transition-colors flex items-center gap-3">
                <Calendar className="w-4 h-4 text-primary" />
                Create Event Timeline
              </button>
              <button className="w-full p-3 rounded-xl bg-muted/50 hover:bg-accent text-left text-sm transition-colors flex items-center gap-3">
                <DollarSign className="w-4 h-4 text-primary" />
                Budget Calculator
              </button>
              <button className="w-full p-3 rounded-xl bg-muted/50 hover:bg-accent text-left text-sm transition-colors flex items-center gap-3">
                <Users className="w-4 h-4 text-primary" />
                Guest List Manager
              </button>
              <button className="w-full p-3 rounded-xl bg-muted/50 hover:bg-accent text-left text-sm transition-colors flex items-center gap-3">
                <MapPin className="w-4 h-4 text-primary" />
                Find Local Vendors
              </button>
            </div>
          </div>
        </aside>

        {/* Chat Area */}
        <main className="flex-1 flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="max-w-3xl mx-auto space-y-6">
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex gap-4 ${message.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center ${
                    message.role === "assistant" ? "gradient-primary" : "bg-secondary"
                  }`}>
                    {message.role === "assistant" ? (
                      <Bot className="w-5 h-5 text-primary-foreground" />
                    ) : (
                      <User className="w-5 h-5 text-secondary-foreground" />
                    )}
                  </div>
                  <div className={`flex-1 max-w-[80%] ${message.role === "user" ? "text-right" : ""}`}>
                    <div className={`inline-block p-4 rounded-2xl ${
                      message.role === "assistant" 
                        ? "bg-card shadow-soft text-left" 
                        : "gradient-primary text-primary-foreground"
                    }`}>
                      <p className="whitespace-pre-wrap">{message.content}</p>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-4"
                >
                  <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                    <Bot className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div className="bg-card shadow-soft rounded-2xl p-4">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-primary animate-bounce" />
                      <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0.1s" }} />
                      <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0.2s" }} />
                    </div>
                  </div>
                </motion.div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Suggested Questions */}
          {messages.length === 1 && (
            <div className="px-6 pb-4">
              <div className="max-w-3xl mx-auto">
                <p className="text-sm text-muted-foreground mb-3">Suggested questions:</p>
                <div className="flex flex-wrap gap-2">
                  {suggestedQuestions.map((question) => (
                    <button
                      key={question}
                      onClick={() => setInput(question)}
                      className="px-4 py-2 rounded-full bg-accent/50 text-accent-foreground text-sm hover:bg-accent transition-colors"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="p-6 border-t border-border bg-card">
            <div className="max-w-3xl mx-auto">
              <div className="flex gap-3">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask me anything about planning your event..."
                  className="flex-1 h-12"
                />
                <Button 
                  onClick={handleSend} 
                  variant="hero" 
                  size="icon" 
                  className="h-12 w-12"
                  disabled={!input.trim()}
                >
                  <Send className="w-5 h-5" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-3 text-center">
                AI responses are suggestions. Always verify vendor availability and pricing directly.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
