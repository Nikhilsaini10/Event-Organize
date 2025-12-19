import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, MapPin, Calendar, Star, Heart, ArrowRight, Sparkles, Users, Building, 
  Camera, Cake, Gift, Music, Utensils, CheckCircle, Play, ChevronRight, 
  Shield, Clock, Award, TrendingUp, MessageCircle, CreditCard, Zap, 
  Globe, Phone, Mail, ChevronDown, Lightbulb, Target, Briefcase,
  PartyPopper, GraduationCap, Baby, Gem, TreePine, Megaphone
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";

const categories = [
  { name: "Wedding Planning", icon: Heart, color: "from-rose to-rose-light", count: "2,500+" },
  { name: "Birthday Parties", icon: Cake, color: "from-lavender to-lavender-light", count: "1,800+" },
  { name: "Corporate Events", icon: Building, color: "from-rose-dark to-rose", count: "950+" },
  { name: "Photography", icon: Camera, color: "from-lavender-dark to-lavender", count: "3,200+" },
  { name: "Catering", icon: Utensils, color: "from-rose to-lavender", count: "2,100+" },
  { name: "Entertainment", icon: Music, color: "from-lavender to-rose", count: "1,500+" },
  { name: "Decorations", icon: Gift, color: "from-rose-light to-lavender-light", count: "1,900+" },
  { name: "Venue Booking", icon: MapPin, color: "from-lavender-dark to-rose-dark", count: "800+" },
];

const eventTypes = [
  { name: "Weddings", icon: Gem, description: "Create your dream wedding" },
  { name: "Birthdays", icon: PartyPopper, description: "Celebrate in style" },
  { name: "Corporate", icon: Briefcase, description: "Professional events" },
  { name: "Baby Showers", icon: Baby, description: "Welcome new arrivals" },
  { name: "Graduations", icon: GraduationCap, description: "Honor achievements" },
  { name: "Holidays", icon: TreePine, description: "Seasonal celebrations" },
];

const featuredVendors = [
  {
    id: 1,
    name: "Bloom & Petal Events",
    category: "Wedding Planning",
    rating: 4.9,
    reviews: 128,
    price: "$$$$",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop",
    location: "New York, NY",
    verified: true,
    featured: true,
  },
  {
    id: 2,
    name: "Capture Dreams Studio",
    category: "Photography",
    rating: 4.8,
    reviews: 89,
    price: "$$$",
    image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=400&h=300&fit=crop",
    location: "Los Angeles, CA",
    verified: true,
    featured: false,
  },
  {
    id: 3,
    name: "Gourmet Delights Catering",
    category: "Catering",
    rating: 4.9,
    reviews: 156,
    price: "$$$",
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=400&h=300&fit=crop",
    location: "Chicago, IL",
    verified: true,
    featured: true,
  },
  {
    id: 4,
    name: "Harmony Entertainment",
    category: "Entertainment",
    rating: 4.7,
    reviews: 67,
    price: "$$",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop",
    location: "Miami, FL",
    verified: true,
    featured: false,
  },
  {
    id: 5,
    name: "Elegant Decor Studio",
    category: "Decorations",
    rating: 4.8,
    reviews: 94,
    price: "$$$",
    image: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=400&h=300&fit=crop",
    location: "San Francisco, CA",
    verified: true,
    featured: true,
  },
  {
    id: 6,
    name: "Sweet Celebrations Bakery",
    category: "Birthday Parties",
    rating: 4.9,
    reviews: 112,
    price: "$$",
    image: "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=400&h=300&fit=crop",
    location: "Austin, TX",
    verified: true,
    featured: false,
  },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Bride",
    content: "EventHub made planning my dream wedding so easy! Found the perfect vendors within days. The AI planner suggested options I never would have found on my own.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    rating: 5,
    event: "Wedding",
  },
  {
    name: "Michael Chen",
    role: "Corporate Event Manager",
    content: "The AI recommendations saved us hours of research. We planned our entire company retreat in just one week. Highly recommend for any business event!",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    rating: 5,
    event: "Corporate Retreat",
  },
  {
    name: "Emily Rodriguez",
    role: "Party Planner",
    content: "Best platform for finding unique vendors. My clients are always impressed with the quality of services I find here. The booking system is seamless!",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    rating: 5,
    event: "Multiple Events",
  },
  {
    name: "David Thompson",
    role: "Father of the Bride",
    content: "We were overwhelmed with wedding planning until we found EventHub. The budget calculator and vendor comparison tools were lifesavers!",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    rating: 5,
    event: "Wedding",
  },
  {
    name: "Jessica Lee",
    role: "Event Coordinator",
    content: "I use EventHub for all my client events now. The vendor response time is amazing and the quality is always top-notch. Great platform!",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    rating: 5,
    event: "Various Events",
  },
  {
    name: "Robert Martinez",
    role: "CEO",
    content: "Organized our annual gala through EventHub. From venue to catering to entertainment, everything was perfect. Will definitely use again!",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    rating: 5,
    event: "Corporate Gala",
  },
];

const howItWorks = [
  {
    step: 1,
    title: "Tell Us About Your Event",
    description: "Share your event details, preferences, and budget. Our smart form helps you define exactly what you need.",
    icon: MessageCircle,
  },
  {
    step: 2,
    title: "Get AI-Powered Recommendations",
    description: "Our intelligent AI analyzes thousands of vendors to find the perfect matches for your unique event.",
    icon: Sparkles,
  },
  {
    step: 3,
    title: "Compare & Connect",
    description: "Review detailed profiles, read reviews, compare prices, and chat directly with your top vendor picks.",
    icon: Users,
  },
  {
    step: 4,
    title: "Book with Confidence",
    description: "Secure your vendors with our protected payment system and enjoy your perfectly planned event!",
    icon: CheckCircle,
  },
];

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Planning",
    description: "Our intelligent assistant learns your preferences and suggests the perfect vendors for your event.",
  },
  {
    icon: Shield,
    title: "Verified Vendors",
    description: "Every vendor is thoroughly vetted. Background checks, license verification, and quality assurance.",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Protected transactions with escrow service. Your payment is safe until the event is complete.",
  },
  {
    icon: Clock,
    title: "Save Time",
    description: "Plan events 3x faster with our streamlined process. No more endless searching and calling.",
  },
  {
    icon: Award,
    title: "Best Price Guarantee",
    description: "Find a lower price elsewhere? We will match it. Quality service at competitive rates.",
  },
  {
    icon: MessageCircle,
    title: "Direct Communication",
    description: "Chat directly with vendors through our platform. Quick responses, no middlemen.",
  },
];

const stats = [
  { value: "10K+", label: "Verified Vendors", icon: Building },
  { value: "50K+", label: "Events Planned", icon: Calendar },
  { value: "4.9", label: "Average Rating", icon: Star },
  { value: "98%", label: "Customer Satisfaction", icon: Heart },
  { value: "$2M+", label: "Saved by Customers", icon: TrendingUp },
  { value: "24/7", label: "Customer Support", icon: Phone },
];

const pricingPlans = [
  {
    name: "Basic",
    price: "Free",
    description: "Perfect for small personal events",
    features: [
      "Browse all vendors",
      "Read reviews & ratings",
      "Basic search filters",
      "Email support",
      "Up to 3 vendor contacts/month",
    ],
    popular: false,
  },
  {
    name: "Premium",
    price: "$29",
    period: "/month",
    description: "Best for frequent event planners",
    features: [
      "Everything in Basic",
      "AI-powered recommendations",
      "Unlimited vendor contacts",
      "Priority support",
      "Budget calculator",
      "Event timeline planner",
      "Exclusive vendor discounts",
    ],
    popular: true,
  },
  {
    name: "Professional",
    price: "$99",
    period: "/month",
    description: "For professional event planners",
    features: [
      "Everything in Premium",
      "Multi-event management",
      "Team collaboration",
      "Advanced analytics",
      "Dedicated account manager",
      "Custom branding options",
      "API access",
      "White-label solutions",
    ],
    popular: false,
  },
];

const faqs = [
  {
    question: "How do I find the right vendor for my event?",
    answer: "Simply use our search feature to browse vendors by category, location, and budget. You can also use our AI Planner which analyzes your requirements and suggests the best matches. Each vendor profile includes detailed information, photos, reviews, and pricing.",
  },
  {
    question: "Are all vendors verified?",
    answer: "Yes! Every vendor on EventHub goes through a rigorous verification process including business license verification, background checks, portfolio review, and customer reference checks. Look for the verified badge on vendor profiles.",
  },
  {
    question: "How does the payment protection work?",
    answer: "We use an escrow-style payment system. Your payment is held securely until the event is completed. If there are any issues, our support team mediates and ensures fair resolution. You will never lose your money to an unfulfilled booking.",
  },
  {
    question: "Can I cancel or modify my booking?",
    answer: "Cancellation and modification policies vary by vendor. Each vendor lists their specific policies on their profile. Generally, you can modify bookings up to 14 days before the event. For cancellations, refunds depend on the timing and vendor policy.",
  },
  {
    question: "What is the AI Planner and how does it work?",
    answer: "The AI Planner is our intelligent assistant that helps you plan your entire event. Tell it about your event type, date, budget, and preferences, and it will create a customized plan with vendor recommendations, timeline, and budget breakdown.",
  },
  {
    question: "How do I become a vendor on EventHub?",
    answer: "Click the 'Register as Vendor' button and complete our application form. You will need to provide business documents, portfolio samples, and references. Our team reviews applications within 3-5 business days.",
  },
];

const trustedBy = [
  "Google", "Microsoft", "Amazon", "Meta", "Apple", "Netflix", "Spotify", "Airbnb"
];

export default function HomePage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [wizardStep, setWizardStep] = useState(0);
  const [eventType, setEventType] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [budget, setBudget] = useState("");

  const handleWizardNext = () => {
    if (wizardStep < 3) {
      setWizardStep(wizardStep + 1);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 gradient-hero overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-rose-light/30 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-lavender/30 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/50 text-accent-foreground text-sm mb-6 border border-accent"
            >
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span>AI-Powered Event Planning</span>
              <Badge variant="success" className="ml-2">New</Badge>
            </motion.div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight">
              Create <span className="text-gradient">Unforgettable</span> Events with Perfect Vendors
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Discover, compare, and book the best event vendors from a network of 10,000+ verified professionals. Let our AI assistant help you plan your dream celebration.
            </p>
            
            {/* Search Bar */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-strong rounded-2xl p-3 md:p-4 max-w-4xl mx-auto shadow-card-hover"
            >
              <div className="flex flex-col md:flex-row gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input 
                    placeholder="What are you planning?" 
                    className="pl-12 h-12 md:h-14 border-0 bg-transparent text-base md:text-lg"
                  />
                </div>
                <div className="flex-1 relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input 
                    placeholder="Location" 
                    className="pl-12 h-12 md:h-14 border-0 bg-transparent text-base md:text-lg"
                  />
                </div>
                <div className="flex-1 relative hidden lg:block">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input 
                    placeholder="Event Date" 
                    className="pl-12 h-12 md:h-14 border-0 bg-transparent text-base md:text-lg"
                  />
                </div>
                <Button variant="hero" size="lg" className="h-12 md:h-14 px-6 md:px-8">
                  <Search className="w-5 h-5 md:mr-2" />
                  <span className="hidden md:inline">Search Vendors</span>
                </Button>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap justify-center gap-2 mt-6 text-sm"
            >
              <span className="text-muted-foreground">Popular:</span>
              {["Wedding Venues", "Photographers", "Caterers", "DJs", "Florists"].map((item) => (
                <Link 
                  key={item} 
                  to={`/vendors?q=${encodeURIComponent(item)}`}
                  className="text-primary hover:text-primary/80 hover:underline transition-colors"
                >
                  {item}
                </Link>
              ))}
            </motion.div>
            
            {/* Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-12 md:mt-16"
            >
              {stats.slice(0, 4).map((stat, index) => (
                <motion.div 
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="text-center p-4 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/30"
                >
                  <div className="text-3xl md:text-4xl font-display font-bold text-gradient">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-8 bg-muted/30 border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
            <span className="text-sm text-muted-foreground font-medium">Trusted by teams at:</span>
            <div className="flex flex-wrap justify-center gap-6 md:gap-10">
              {trustedBy.map((company) => (
                <span key={company} className="text-muted-foreground/60 font-semibold text-sm md:text-base hover:text-muted-foreground transition-colors">
                  {company}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Event Planning Wizard */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge variant="default" className="mb-4">Interactive Wizard</Badge>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Plan Your Event in Minutes</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Answer a few questions and get personalized vendor recommendations instantly
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <div className="bg-card rounded-3xl shadow-card-hover p-6 md:p-10 border border-border/50">
              {/* Progress Bar */}
              <div className="flex items-center gap-2 mb-8">
                {[0, 1, 2, 3].map((step) => (
                  <div key={step} className="flex-1 flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                      wizardStep >= step 
                        ? "bg-primary text-primary-foreground" 
                        : "bg-muted text-muted-foreground"
                    }`}>
                      {wizardStep > step ? <CheckCircle className="w-5 h-5" /> : step + 1}
                    </div>
                    {step < 3 && (
                      <div className={`flex-1 h-1 mx-2 rounded-full transition-all ${
                        wizardStep > step ? "bg-primary" : "bg-muted"
                      }`} />
                    )}
                  </div>
                ))}
              </div>

              {/* Wizard Steps */}
              <AnimatePresence mode="wait">
                {wizardStep === 0 && (
                  <motion.div
                    key="step0"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <h3 className="text-xl font-semibold">What type of event are you planning?</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {eventTypes.map((type) => (
                        <button
                          key={type.name}
                          onClick={() => setEventType(type.name)}
                          className={`p-4 rounded-xl border-2 text-left transition-all hover:shadow-md ${
                            eventType === type.name 
                              ? "border-primary bg-accent" 
                              : "border-border hover:border-primary/50"
                          }`}
                        >
                          <type.icon className={`w-6 h-6 mb-2 ${eventType === type.name ? "text-primary" : "text-muted-foreground"}`} />
                          <div className="font-medium text-sm">{type.name}</div>
                          <div className="text-xs text-muted-foreground">{type.description}</div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {wizardStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <h3 className="text-xl font-semibold">How many guests are you expecting?</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {["1-25", "25-50", "50-100", "100-200", "200-500", "500+"].map((count) => (
                        <button
                          key={count}
                          onClick={() => setGuestCount(count)}
                          className={`p-4 rounded-xl border-2 text-center transition-all hover:shadow-md ${
                            guestCount === count 
                              ? "border-primary bg-accent" 
                              : "border-border hover:border-primary/50"
                          }`}
                        >
                          <Users className={`w-6 h-6 mx-auto mb-2 ${guestCount === count ? "text-primary" : "text-muted-foreground"}`} />
                          <div className="font-medium">{count}</div>
                          <div className="text-xs text-muted-foreground">guests</div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {wizardStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <h3 className="text-xl font-semibold">What is your estimated budget?</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {[
                        { range: "$1K - $5K", label: "Budget Friendly" },
                        { range: "$5K - $15K", label: "Moderate" },
                        { range: "$15K - $30K", label: "Premium" },
                        { range: "$30K - $50K", label: "Luxury" },
                        { range: "$50K+", label: "Elite" },
                        { range: "Flexible", label: "Not Sure Yet" },
                      ].map((item) => (
                        <button
                          key={item.range}
                          onClick={() => setBudget(item.range)}
                          className={`p-4 rounded-xl border-2 text-center transition-all hover:shadow-md ${
                            budget === item.range 
                              ? "border-primary bg-accent" 
                              : "border-border hover:border-primary/50"
                          }`}
                        >
                          <CreditCard className={`w-6 h-6 mx-auto mb-2 ${budget === item.range ? "text-primary" : "text-muted-foreground"}`} />
                          <div className="font-medium text-sm">{item.range}</div>
                          <div className="text-xs text-muted-foreground">{item.label}</div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {wizardStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="text-center space-y-6"
                  >
                    <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto">
                      <CheckCircle className="w-10 h-10 text-success" />
                    </div>
                    <h3 className="text-xl font-semibold">Perfect! We are ready to find your vendors</h3>
                    <p className="text-muted-foreground">
                      Based on your {eventType} with {guestCount} guests and a budget of {budget}, 
                      we have found <span className="text-primary font-semibold">247 matching vendors</span> for you.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                      <Link to="/vendors">
                        <Button variant="hero" size="lg">
                          View Recommended Vendors
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </Button>
                      </Link>
                      <Link to="/ai-planner">
                        <Button variant="outline" size="lg">
                          <Sparkles className="w-5 h-5 mr-2" />
                          Use AI Planner
                        </Button>
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Buttons */}
              {wizardStep < 3 && (
                <div className="flex justify-between mt-8 pt-6 border-t border-border">
                  <Button 
                    variant="ghost" 
                    onClick={() => setWizardStep(Math.max(0, wizardStep - 1))}
                    disabled={wizardStep === 0}
                  >
                    Back
                  </Button>
                  <Button 
                    variant="hero" 
                    onClick={handleWizardNext}
                    disabled={
                      (wizardStep === 0 && !eventType) ||
                      (wizardStep === 1 && !guestCount) ||
                      (wizardStep === 2 && !budget)
                    }
                  >
                    Continue
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge variant="default" className="mb-4">Categories</Badge>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Explore Vendor Categories</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Find the perfect vendors for every aspect of your event across 20+ categories
            </p>
          </motion.div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link 
                  to={`/vendors?category=${encodeURIComponent(category.name)}`}
                  className="group block p-5 md:p-6 rounded-2xl bg-card shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 border border-border/30"
                >
                  <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-button`}>
                    <category.icon className="w-6 h-6 md:w-7 md:h-7 text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{category.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{category.count} vendors</p>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/vendors">
              <Button variant="outline" size="lg">
                View All Categories
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="default" className="mb-4">How It Works</Badge>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Plan Your Event in 4 Simple Steps</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our streamlined process makes event planning effortless and enjoyable
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {howItWorks.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                {index < 3 && (
                  <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] border-t-2 border-dashed border-primary/30" />
                )}
                <div className="bg-card rounded-2xl p-6 shadow-card border border-border/30 relative">
                  <div className="absolute -top-3 -left-3 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold shadow-button">
                    {item.step}
                  </div>
                  <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-4 mt-2">
                    <item.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Vendors */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
          >
            <div>
              <Badge variant="default" className="mb-4">Featured Vendors</Badge>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-2">Top-Rated Professionals</h2>
              <p className="text-muted-foreground">Hand-picked vendors with exceptional reviews and service</p>
            </div>
            <Link to="/vendors">
              <Button variant="outline">
                View All Vendors <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredVendors.map((vendor, index) => (
              <motion.div
                key={vendor.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link 
                  to={`/vendors/${vendor.id}`}
                  className="group block rounded-2xl overflow-hidden bg-card shadow-card hover:shadow-card-hover transition-all duration-300 border border-border/30"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={vendor.image} 
                      alt={vendor.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <button className="absolute top-3 right-3 w-9 h-9 rounded-full glass flex items-center justify-center hover:bg-rose-light transition-colors">
                      <Heart className="w-4 h-4 text-primary" />
                    </button>
                    {vendor.featured && (
                      <div className="absolute top-3 left-3">
                        <Badge variant="warning" className="shadow-sm">
                          <Star className="w-3 h-3 mr-1" />
                          Featured
                        </Badge>
                      </div>
                    )}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <Badge className="bg-card/90 text-foreground backdrop-blur-sm">
                        {vendor.category}
                      </Badge>
                      {vendor.verified && (
                        <Badge variant="success" className="shadow-sm">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">{vendor.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <MapPin className="w-4 h-4" />
                      {vendor.location}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-primary text-primary" />
                        <span className="font-semibold">{vendor.rating}</span>
                        <span className="text-muted-foreground text-sm">({vendor.reviews} reviews)</span>
                      </div>
                      <span className="text-primary font-semibold">{vendor.price}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="default" className="mb-4">Why Choose Us</Badge>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Everything You Need for Perfect Events</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We have built the most comprehensive event planning platform with features that make your life easier
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="p-6 rounded-2xl bg-card shadow-card hover:shadow-card-hover transition-all duration-300 border border-border/30 group"
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Planner CTA */}
      <section className="py-16 md:py-24 gradient-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center text-primary-foreground"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="w-20 h-20 rounded-2xl bg-primary-foreground/20 flex items-center justify-center mx-auto mb-6"
            >
              <Sparkles className="w-10 h-10" />
            </motion.div>
            <Badge className="bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30 mb-6">
              AI-Powered
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
              Let AI Plan Your Perfect Event
            </h2>
            <p className="text-lg md:text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Our intelligent assistant helps you discover the right vendors, create timelines, manage your budget, and more – all in one conversation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/ai-planner">
                <Button variant="glass" size="xl">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Start AI Planner
                </Button>
              </Link>
              <Button variant="glass" size="xl" className="opacity-75 hover:opacity-100">
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </Button>
            </div>
            <div className="flex flex-wrap justify-center gap-6 mt-10 text-sm opacity-80">
              <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Free to use</span>
              <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Instant recommendations</span>
              <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Budget optimization</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Extended Stats Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge variant="default" className="mb-4">By The Numbers</Badge>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Trusted by Thousands</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Join the growing community of event planners and vendors
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-card rounded-2xl p-5 text-center shadow-card border border-border/30"
              >
                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="text-2xl md:text-3xl font-display font-bold text-gradient">{stat.value}</div>
                <div className="text-xs md:text-sm text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge variant="default" className="mb-4">Testimonials</Badge>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Loved by Event Planners</h2>
            <p className="text-muted-foreground">See what our happy customers have to say</p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="p-6 rounded-2xl bg-card shadow-card border border-border/30"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground mb-6 text-sm leading-relaxed">&ldquo;{testimonial.content}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-border"
                  />
                  <div>
                    <div className="font-semibold text-sm">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                    <Badge variant="muted" className="mt-1 text-2xs">{testimonial.event}</Badge>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge variant="default" className="mb-4">Pricing</Badge>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Choose Your Plan</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Flexible plans for every event planner, from individuals to professionals
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`rounded-2xl p-6 md:p-8 ${
                  plan.popular 
                    ? "bg-card shadow-card-hover border-2 border-primary relative" 
                    : "bg-card shadow-card border border-border/30"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="default" className="shadow-button">Most Popular</Badge>
                  </div>
                )}
                <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-display font-bold">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                </div>
                <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  variant={plan.popular ? "hero" : "outline"} 
                  className="w-full"
                >
                  {plan.price === "Free" ? "Get Started" : "Start Free Trial"}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge variant="default" className="mb-4">FAQ</Badge>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">Got questions? We have got answers</p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-card rounded-xl border border-border/50 overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-muted/30 transition-colors"
                >
                  <span className="font-medium pr-4">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform ${
                    activeFaq === index ? "rotate-180" : ""
                  }`} />
                </button>
                <AnimatePresence>
                  {activeFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-5 pb-5 text-sm text-muted-foreground">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <p className="text-muted-foreground mb-4">Still have questions?</p>
            <Link to="/contact">
              <Button variant="outline">
                <MessageCircle className="w-4 h-4 mr-2" />
                Contact Support
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Become a Vendor CTA */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl gradient-accent p-8 md:p-12 lg:p-16 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-lavender/20 rounded-full blur-3xl" />
            
            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              <div className="flex-1 text-center lg:text-left">
                <Badge className="bg-accent-foreground/10 text-accent-foreground border-accent-foreground/20 mb-4">
                  <Megaphone className="w-3 h-3 mr-1" />
                  For Vendors
                </Badge>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4 text-accent-foreground">
                  Grow Your Event Business
                </h2>
                <p className="text-lg text-accent-foreground/80 mb-6 max-w-xl">
                  Join thousands of successful vendors and reach more customers than ever before. 
                  Get access to premium tools, analytics, and a steady stream of quality leads.
                </p>
                <ul className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8 text-sm text-accent-foreground/80">
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Free to join</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4" /> No hidden fees</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Premium leads</li>
                </ul>
                <Link to="/auth?mode=register&role=vendor">
                  <Button variant="hero" size="xl">
                    Register as Vendor <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </div>
              <div className="flex-shrink-0 grid grid-cols-2 gap-4">
                {[
                  { value: "45%", label: "More Bookings" },
                  { value: "10K+", label: "Active Vendors" },
                  { value: "3.2M", label: "Monthly Visitors" },
                  { value: "4.8★", label: "Vendor Rating" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-card/80 backdrop-blur-sm rounded-xl p-4 text-center">
                    <div className="text-2xl font-display font-bold text-gradient">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-4">Stay Updated</h2>
            <p className="text-muted-foreground mb-6">
              Get the latest event planning tips, vendor spotlights, and exclusive offers delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input 
                placeholder="Enter your email" 
                type="email"
                className="flex-1"
              />
              <Button variant="hero">
                Subscribe
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 md:py-16 bg-plum text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
            <div className="sm:col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-display font-bold">EventHub</span>
              </div>
              <p className="text-primary-foreground/70 text-sm mb-6">
                Your one-stop platform for discovering and booking the perfect event vendors. Plan your dream events with AI-powered assistance.
              </p>
              <div className="flex gap-3">
                {["Twitter", "Facebook", "Instagram", "LinkedIn"].map((social) => (
                  <button key={social} className="w-9 h-9 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors">
                    <Globe className="w-4 h-4" />
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-3 text-sm text-primary-foreground/70">
                <li><Link to="/vendors" className="hover:text-primary-foreground transition-colors">Find Vendors</Link></li>
                <li><Link to="/ai-planner" className="hover:text-primary-foreground transition-colors">AI Planner</Link></li>
                <li><Link to="/auth?mode=register&role=vendor" className="hover:text-primary-foreground transition-colors">Become a Vendor</Link></li>
                <li><Link to="/pricing" className="hover:text-primary-foreground transition-colors">Pricing</Link></li>
                <li><Link to="/blog" className="hover:text-primary-foreground transition-colors">Blog</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-primary-foreground/70">
                <li><Link to="/about" className="hover:text-primary-foreground transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-primary-foreground transition-colors">Contact</Link></li>
                <li><Link to="/careers" className="hover:text-primary-foreground transition-colors">Careers</Link></li>
                <li><Link to="/press" className="hover:text-primary-foreground transition-colors">Press</Link></li>
                <li><Link to="/partners" className="hover:text-primary-foreground transition-colors">Partners</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-3 text-sm text-primary-foreground/70">
                <li><Link to="/help" className="hover:text-primary-foreground transition-colors">Help Center</Link></li>
                <li><Link to="/privacy" className="hover:text-primary-foreground transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-primary-foreground transition-colors">Terms of Service</Link></li>
                <li><Link to="/cookies" className="hover:text-primary-foreground transition-colors">Cookie Policy</Link></li>
                <li><Link to="/security" className="hover:text-primary-foreground transition-colors">Security</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-primary-foreground/20 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/50">
            <p>&copy; {new Date().getFullYear()} EventHub. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link to="/privacy" className="hover:text-primary-foreground transition-colors">Privacy</Link>
              <Link to="/terms" className="hover:text-primary-foreground transition-colors">Terms</Link>
              <Link to="/cookies" className="hover:text-primary-foreground transition-colors">Cookies</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
