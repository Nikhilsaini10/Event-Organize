import { useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Filter, Star, Heart, Grid, List, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

const vendors = [
  {
    id: 1,
    name: "Bloom & Petal Events",
    category: "Wedding Planning",
    rating: 4.9,
    reviews: 128,
    price: "$$$$",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop",
    location: "New York, NY",
    description: "Full-service wedding planning and coordination for your dream celebration.",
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
    description: "Professional photography capturing every precious moment.",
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
    description: "Exquisite culinary experiences for any occasion.",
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
    description: "Live music and DJs for unforgettable parties.",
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
    description: "Transform any venue into a magical space.",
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
    description: "Custom cakes and desserts for any celebration.",
  },
];

const categories = ["All", "Wedding Planning", "Photography", "Catering", "Entertainment", "Decorations", "Birthday Parties"];

export default function VendorsPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredVendors = vendors.filter(vendor => {
    const matchesCategory = selectedCategory === "All" || vendor.category === selectedCategory;
    const matchesSearch = vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vendor.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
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
            <Link to="/vendors" className="text-primary font-medium">Vendors</Link>
            <Link to="/ai-planner" className="text-foreground/80 hover:text-primary transition-colors">AI Planner</Link>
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

      {/* Header */}
      <section className="pt-28 pb-8 gradient-hero">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Find Your Perfect <span className="text-gradient">Vendors</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Browse thousands of verified event professionals
            </p>
          </motion.div>
          
          {/* Search Bar */}
          <div className="glass-strong rounded-2xl p-4 max-w-4xl mx-auto shadow-card">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input 
                  placeholder="Search vendors..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 border-0 bg-transparent"
                />
              </div>
              <div className="flex-1 relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input 
                  placeholder="Location" 
                  className="pl-12 h-12 border-0 bg-transparent"
                />
              </div>
              <Button variant="hero" className="h-12 px-8">
                <Search className="w-5 h-5 mr-2" /> Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Results */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 mb-6">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? "gradient-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-accent"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-muted-foreground">
              <span className="font-semibold text-foreground">{filteredVendors.length}</span> vendors found
            </p>
            
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" /> Filters
              </Button>
              
              <div className="flex rounded-lg border border-border overflow-hidden">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "bg-background"}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 ${viewMode === "list" ? "bg-primary text-primary-foreground" : "bg-background"}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
              
              <Button variant="outline" size="sm">
                Sort by <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
          
          {/* Vendor Grid */}
          <div className={viewMode === "grid" 
            ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6" 
            : "space-y-4"
          }>
            {filteredVendors.map((vendor, index) => (
              <motion.div
                key={vendor.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link 
                  to={`/vendors/${vendor.id}`}
                  className={`group block rounded-2xl overflow-hidden bg-card shadow-soft hover:shadow-card transition-all duration-300 ${
                    viewMode === "list" ? "flex" : ""
                  }`}
                >
                  <div className={`relative overflow-hidden ${viewMode === "list" ? "w-64 h-48" : "h-48"}`}>
                    <img 
                      src={vendor.image} 
                      alt={vendor.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <button className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-rose-light transition-colors">
                      <Heart className="w-5 h-5 text-primary" />
                    </button>
                    <div className="absolute bottom-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-medium">
                        {vendor.category}
                      </span>
                    </div>
                  </div>
                  <div className={`p-5 ${viewMode === "list" ? "flex-1" : ""}`}>
                    <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">{vendor.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{vendor.description}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <MapPin className="w-4 h-4" />
                      {vendor.location}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-primary text-primary" />
                        <span className="font-medium">{vendor.rating}</span>
                        <span className="text-muted-foreground">({vendor.reviews})</span>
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
    </div>
  );
}
