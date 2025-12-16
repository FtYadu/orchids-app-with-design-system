"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { 
  Search, 
  Filter,
  Sparkles,
  Video,
  ImageIcon,
  Heart,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const categories = [
  { id: "all", label: "All Templates" },
  { id: "marketing", label: "Marketing" },
  { id: "social", label: "Social Media" },
  { id: "product", label: "Product" },
  { id: "corporate", label: "Corporate" },
  { id: "creative", label: "Creative" },
];

const templates = [
  {
    id: "1",
    title: "Product Showcase",
    category: "product",
    type: "video",
    thumbnail: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
    uses: 12500,
    featured: true,
  },
  {
    id: "2",
    title: "Social Story",
    category: "social",
    type: "video",
    thumbnail: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&h=300&fit=crop",
    uses: 8900,
    featured: true,
  },
  {
    id: "3",
    title: "Brand Hero",
    category: "marketing",
    type: "image",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop",
    uses: 15200,
    featured: true,
  },
  {
    id: "4",
    title: "Corporate Intro",
    category: "corporate",
    type: "video",
    thumbnail: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop",
    uses: 6700,
    featured: false,
  },
  {
    id: "5",
    title: "Abstract Art",
    category: "creative",
    type: "image",
    thumbnail: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400&h=300&fit=crop",
    uses: 4300,
    featured: false,
  },
  {
    id: "6",
    title: "Event Promo",
    category: "marketing",
    type: "video",
    thumbnail: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop",
    uses: 9100,
    featured: true,
  },
  {
    id: "7",
    title: "Testimonial",
    category: "marketing",
    type: "video",
    thumbnail: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop",
    uses: 7800,
    featured: false,
  },
  {
    id: "8",
    title: "Minimalist Banner",
    category: "social",
    type: "image",
    thumbnail: "https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=400&h=300&fit=crop",
    uses: 11200,
    featured: false,
  },
  {
    id: "9",
    title: "App Demo",
    category: "product",
    type: "video",
    thumbnail: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=300&fit=crop",
    uses: 5400,
    featured: false,
  },
  {
    id: "10",
    title: "Team Portrait",
    category: "corporate",
    type: "image",
    thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop",
    uses: 3200,
    featured: false,
  },
  {
    id: "11",
    title: "Neon Aesthetic",
    category: "creative",
    type: "image",
    thumbnail: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=300&fit=crop",
    uses: 8600,
    featured: true,
  },
  {
    id: "12",
    title: "Tutorial Style",
    category: "product",
    type: "video",
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop",
    uses: 4100,
    featured: false,
  },
];

export default function TemplatesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || template.category === selectedCategory;
    const matchesType = typeFilter === "all" || template.type === typeFilter;
    return matchesSearch && matchesCategory && matchesType;
  });

  const featuredTemplates = templates.filter(t => t.featured);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Templates</h1>
        <p className="text-muted-foreground">200+ customizable templates for every use case</p>
      </div>

      <div className="glass-card rounded-2xl p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          Featured Templates
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredTemplates.slice(0, 4).map((template, index) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group relative rounded-xl overflow-hidden cursor-pointer"
            >
              <div className="aspect-video relative">
                <img 
                  src={template.thumbnail} 
                  alt={template.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-semibold text-white mb-1">{template.title}</h3>
                  <div className="flex items-center gap-2">
                    {template.type === "video" ? (
                      <Video className="w-4 h-4 text-white/80" />
                    ) : (
                      <ImageIcon className="w-4 h-4 text-white/80" />
                    )}
                    <span className="text-sm text-white/80">{template.uses.toLocaleString()} uses</span>
                  </div>
                </div>
                <div className="absolute top-3 right-3">
                  <div className="px-2 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                    Featured
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="glass-card rounded-2xl p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search templates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-background/50 border-border"
            />
          </div>
          <div className="flex items-center gap-3">
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[140px] bg-background/50 border-border">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="video">Videos</SelectItem>
                <SelectItem value="image">Images</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="flex gap-3 mb-8 flex-wrap">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-4 py-2 rounded-full transition ${
              selectedCategory === category.id
                ? "bg-primary text-primary-foreground"
                : "bg-secondary hover:bg-secondary/80"
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredTemplates.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="group glass-card rounded-xl overflow-hidden hover:border-primary/30 transition cursor-pointer"
          >
            <div className="aspect-video relative">
              <img 
                src={template.thumbnail} 
                alt={template.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <Link href={`/dashboard/generate?template=${template.id}`}>
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Use Template
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
              <div className="absolute top-3 left-3">
                {template.type === "video" ? (
                  <div className="flex items-center gap-1 px-2 py-1 bg-black/50 backdrop-blur rounded-full text-xs text-white">
                    <Video className="w-3 h-3" />
                    Video
                  </div>
                ) : (
                  <div className="flex items-center gap-1 px-2 py-1 bg-black/50 backdrop-blur rounded-full text-xs text-white">
                    <ImageIcon className="w-3 h-3" />
                    Image
                  </div>
                )}
              </div>
              <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur flex items-center justify-center text-white/80 hover:text-white hover:bg-black/70 transition">
                <Heart className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4">
              <h3 className="font-medium mb-1">{template.title}</h3>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground capitalize">{template.category}</span>
                <span className="text-sm text-muted-foreground">{template.uses.toLocaleString()} uses</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
