"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { 
  Video, 
  ImageIcon, 
  MoreHorizontal, 
  Play, 
  Download, 
  Trash2, 
  Search, 
  Filter,
  Grid,
  List,
  Plus,
  Calendar,
  SlidersHorizontal
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const projects = [
  {
    id: "1",
    title: "Product Launch Video",
    type: "video",
    status: "completed",
    thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop",
    duration: "0:32",
    createdAt: "2024-01-15",
    quality: 96,
  },
  {
    id: "2",
    title: "Brand Hero Image",
    type: "image",
    status: "completed",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop",
    createdAt: "2024-01-14",
    quality: 98,
  },
  {
    id: "3",
    title: "Social Media Promo",
    type: "video",
    status: "completed",
    thumbnail: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop",
    duration: "0:15",
    createdAt: "2024-01-13",
    quality: 94,
  },
  {
    id: "4",
    title: "Team Headshots",
    type: "image",
    status: "completed",
    thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop",
    createdAt: "2024-01-12",
    quality: 92,
  },
  {
    id: "5",
    title: "App Demo Video",
    type: "video",
    status: "completed",
    thumbnail: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=300&fit=crop",
    duration: "1:45",
    createdAt: "2024-01-11",
    quality: 94,
  },
  {
    id: "6",
    title: "Event Announcement",
    type: "image",
    status: "completed",
    thumbnail: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop",
    createdAt: "2024-01-10",
    quality: 97,
  },
  {
    id: "7",
    title: "Tutorial Series Ep.1",
    type: "video",
    status: "completed",
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop",
    duration: "3:22",
    createdAt: "2024-01-09",
    quality: 91,
  },
  {
    id: "8",
    title: "Newsletter Banner",
    type: "image",
    status: "completed",
    thumbnail: "https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=400&h=300&fit=crop",
    createdAt: "2024-01-08",
    quality: 95,
  },
];

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === "all" || project.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="p-4 md:p-8 pt-20 lg:pt-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 md:mb-8 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold mb-1 md:mb-2">Projects</h1>
          <p className="text-muted-foreground text-sm md:text-base">{projects.length} total projects</p>
        </div>
        <Link href="/dashboard/generate">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 md:h-12 px-4 md:px-6 w-full md:w-auto">
            <Plus className="w-4 md:w-5 h-4 md:h-5 mr-2" />
            New Project
          </Button>
        </Link>
      </div>

      <div className="glass-card rounded-2xl p-4 md:p-6 mb-6 md:mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-background/50 border-border"
            />
          </div>
          <div className="flex items-center gap-2 md:gap-3">
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full md:w-[140px] bg-background/50 border-border">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="video">Videos</SelectItem>
                <SelectItem value="image">Images</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="hidden md:flex w-[140px] bg-background/50 border-border">
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="oldest">Oldest First</SelectItem>
                <SelectItem value="quality">Quality Score</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex items-center border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "hover:bg-secondary"}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 ${viewMode === "list" ? "bg-primary text-primary-foreground" : "hover:bg-secondary"}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="group relative glass-card rounded-xl overflow-hidden hover:border-primary/30 transition"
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
                      <Calendar className="w-3 h-3" />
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
      ) : (
        <div className="space-y-4">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="glass-card rounded-xl p-4 flex items-center gap-4 hover:border-primary/30 transition"
            >
              <div className="w-32 h-20 rounded-lg overflow-hidden shrink-0">
                <img 
                  src={project.thumbnail} 
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium mb-1 truncate">{project.title}</h3>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    {project.type === "video" ? <Video className="w-4 h-4" /> : <ImageIcon className="w-4 h-4" />}
                    {project.type}
                  </span>
                  {project.duration && <span>{project.duration}</span>}
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {project.createdAt}
                  </span>
                </div>
              </div>
              <div className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                {project.quality}%
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                  <Download className="w-4 h-4" />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="bg-popover border-border">
                    <DropdownMenuItem className="cursor-pointer text-destructive">
                      <Trash2 className="w-4 h-4 mr-2" /> Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}