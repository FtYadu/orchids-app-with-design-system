"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { 
  Plus, 
  Video, 
  ImageIcon, 
  Clock, 
  TrendingUp,
  Sparkles,
  MoreHorizontal,
  Play,
  Download,
  Trash2,
  Search,
  Filter,
  ArrowUpRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const stats = [
  { label: "Total Generations", value: "1,247", change: "+12%", icon: Sparkles },
  { label: "Videos Created", value: "234", change: "+8%", icon: Video },
  { label: "Images Created", value: "1,013", change: "+15%", icon: ImageIcon },
  { label: "Avg. Quality Score", value: "94.2%", change: "+2.1%", icon: TrendingUp },
];

const recentProjects = [
  {
    id: "1",
    title: "Product Launch Video",
    type: "video",
    status: "completed",
    thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop",
    duration: "0:32",
    createdAt: "2 hours ago",
    quality: 96,
  },
  {
    id: "2",
    title: "Brand Hero Image",
    type: "image",
    status: "completed",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop",
    createdAt: "5 hours ago",
    quality: 98,
  },
  {
    id: "3",
    title: "Social Media Promo",
    type: "video",
    status: "generating",
    thumbnail: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop",
    duration: "0:15",
    createdAt: "Just now",
    progress: 67,
  },
  {
    id: "4",
    title: "Team Headshots",
    type: "image",
    status: "completed",
    thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop",
    createdAt: "1 day ago",
    quality: 92,
  },
  {
    id: "5",
    title: "App Demo Video",
    type: "video",
    status: "completed",
    thumbnail: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=300&fit=crop",
    duration: "1:45",
    createdAt: "2 days ago",
    quality: 94,
  },
  {
    id: "6",
    title: "Event Announcement",
    type: "image",
    status: "completed",
    thumbnail: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop",
    createdAt: "3 days ago",
    quality: 97,
  },
];

const modelUsage = [
  { name: "Gemini Pro", usage: 45, color: "#9FE870" },
  { name: "Veo 3.1", usage: 28, color: "#6EDB9D" },
  { name: "GPT-4", usage: 12, color: "#45C4B0" },
  { name: "Kimi K2", usage: 8, color: "#2BAAB8" },
  { name: "Others", usage: 7, color: "#268FB2" },
];

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="p-4 md:p-8 pt-20 lg:pt-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 md:mb-8 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold mb-1 md:mb-2">Welcome back, Creator</h1>
          <p className="text-muted-foreground text-sm md:text-base">Here&apos;s what&apos;s happening with your content</p>
        </div>
        <Link href="/dashboard/generate">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 md:h-12 px-4 md:px-6 w-full md:w-auto">
            <Plus className="w-4 md:w-5 h-4 md:h-5 mr-2" />
            New Generation
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="glass-card rounded-2xl p-4 md:p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <span className="text-sm text-primary font-medium flex items-center gap-1">
                <ArrowUpRight className="w-4 h-4" />
                {stat.change}
              </span>
            </div>
            <p className="text-3xl font-bold mb-1">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-8">
        <div className="lg:col-span-2 glass-card rounded-2xl p-4 md:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
            <h2 className="text-lg md:text-xl font-semibold">Recent Projects</h2>
            <div className="flex items-center gap-3">
              <div className="relative flex-1 md:flex-none">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search projects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 w-full md:w-64 bg-background/50 border-border"
                />
              </div>
              <Button variant="outline" size="icon" className="border-border shrink-0">
                <Filter className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {recentProjects.slice(0, 4).map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group relative rounded-xl overflow-hidden bg-card border border-border hover:border-primary/30 transition"
              >
                <div className="aspect-video relative">
                  <img 
                    src={project.thumbnail} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  {project.type === "video" && (
                    <div className="absolute bottom-3 left-3 flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                        <Play className="w-4 h-4 text-white fill-white" />
                      </div>
                      {project.duration && (
                        <span className="text-xs text-white bg-black/40 px-2 py-1 rounded">
                          {project.duration}
                        </span>
                      )}
                    </div>
                  )}
                  
                  {project.status === "generating" && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent animate-spin mx-auto mb-2" />
                        <p className="text-sm text-white">{project.progress}% Complete</p>
                      </div>
                    </div>
                  )}
                  
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="icon" variant="ghost" className="w-8 h-8 bg-black/40 hover:bg-black/60 text-white">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-popover border-border">
                        <DropdownMenuItem className="cursor-pointer">
                          <Download className="w-4 h-4 mr-2" /> Download
                        </DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer text-destructive">
                          <Trash2 className="w-4 h-4 mr-2" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
                
                <div className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-medium mb-1">{project.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        {project.type === "video" ? (
                          <Video className="w-4 h-4" />
                        ) : (
                          <ImageIcon className="w-4 h-4" />
                        )}
                        <span>{project.createdAt}</span>
                      </div>
                    </div>
                    {project.quality && (
                      <div className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                        {project.quality}%
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-6 text-center">
            <Link href="/dashboard/projects">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                View All Projects
                <ArrowUpRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-4 md:p-6">
            <h2 className="text-xl font-semibold mb-6">Model Usage</h2>
            <div className="space-y-4">
              {modelUsage.map((model) => (
                <div key={model.name}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm">{model.name}</span>
                    <span className="text-sm text-muted-foreground">{model.usage}%</span>
                  </div>
                  <div className="h-2 bg-background rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${model.usage}%`, backgroundColor: model.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-4 md:p-6">
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link href="/dashboard/generate?type=video" className="block">
                <Button variant="outline" className="w-full justify-start border-border hover:bg-primary/10 hover:border-primary/30 hover:text-primary">
                  <Video className="w-5 h-5 mr-3" />
                  Generate Video
                </Button>
              </Link>
              <Link href="/dashboard/generate?type=image" className="block">
                <Button variant="outline" className="w-full justify-start border-border hover:bg-primary/10 hover:border-primary/30 hover:text-primary">
                  <ImageIcon className="w-5 h-5 mr-3" />
                  Generate Image
                </Button>
              </Link>
              <Link href="/dashboard/templates" className="block">
                <Button variant="outline" className="w-full justify-start border-border hover:bg-primary/10 hover:border-primary/30 hover:text-primary">
                  <Sparkles className="w-5 h-5 mr-3" />
                  Browse Templates
                </Button>
              </Link>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-4 md:p-6">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">Activity</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                <div>
                  <p className="text-sm">Video generation completed</p>
                  <p className="text-xs text-muted-foreground">2 minutes ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-muted-foreground mt-2" />
                <div>
                  <p className="text-sm">New template saved</p>
                  <p className="text-xs text-muted-foreground">1 hour ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-muted-foreground mt-2" />
                <div>
                  <p className="text-sm">Batch export finished</p>
                  <p className="text-xs text-muted-foreground">3 hours ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}