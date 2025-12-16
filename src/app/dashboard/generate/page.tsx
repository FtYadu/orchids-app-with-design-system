"use client";

import { useState, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Video, 
  ImageIcon, 
  Upload, 
  Pencil, 
  Link as LinkIcon,
  Sparkles,
  Settings2,
  Play,
  Pause,
  RefreshCw,
  Download,
  Copy,
  Wand2,
  Zap,
  Sliders,
  X,
  Check,
  Info
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const inputModes = [
  { id: "text", icon: Sparkles, label: "Text Prompt" },
  { id: "image", icon: ImageIcon, label: "Image Upload" },
  { id: "sketch", icon: Pencil, label: "Sketch Canvas" },
  { id: "reference", icon: LinkIcon, label: "Reference URL" },
];

const stylePresets = [
  { id: "cinematic", label: "Cinematic", preview: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=200&h=120&fit=crop" },
  { id: "anime", label: "Anime", preview: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=200&h=120&fit=crop" },
  { id: "realistic", label: "Realistic", preview: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=120&fit=crop" },
  { id: "abstract", label: "Abstract", preview: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=200&h=120&fit=crop" },
  { id: "corporate", label: "Corporate", preview: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=200&h=120&fit=crop" },
  { id: "vintage", label: "Vintage", preview: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=200&h=120&fit=crop" },
];

const models = [
  { id: "auto", name: "Auto Select", description: "AI chooses the best model" },
  { id: "gemini", name: "Gemini Pro 3.0", description: "Best for complex prompts" },
  { id: "veo", name: "Veo 3.1", description: "Best for video generation" },
  { id: "gpt4", name: "GPT-4 Vision", description: "Fallback option" },
  { id: "kimi", name: "Kimi K2", description: "Specialized content" },
];

function GenerateContent() {
  const searchParams = useSearchParams();
  const initialType = searchParams.get("type") || "video";
  
  const [contentType, setContentType] = useState<"video" | "image">(initialType as "video" | "image");
  const [inputMode, setInputMode] = useState("text");
  const [prompt, setPrompt] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("cinematic");
  const [selectedModel, setSelectedModel] = useState("auto");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [generatedResult, setGeneratedResult] = useState<string | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  
  const [duration, setDuration] = useState([10]);
  const [resolution, setResolution] = useState("1080p");
  const [fps, setFps] = useState("30");
  const [quality, setQuality] = useState([85]);
  const [variations, setVariations] = useState([1]);
  const [autoEnhance, setAutoEnhance] = useState(true);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim() && inputMode === "text") return;
    
    setIsGenerating(true);
    setGenerationProgress(0);
    setGeneratedResult(null);
    
    const interval = setInterval(() => {
      setGenerationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsGenerating(false);
          setGeneratedResult(
            contentType === "video" 
              ? "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&h=450&fit=crop"
              : "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=800&fit=crop"
          );
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 500);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto pt-20 lg:pt-8">
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Create New Content</h1>
        <p className="text-muted-foreground text-sm md:text-base">Describe what you want to create and let our AI do the magic</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-2xl p-4 md:p-6">
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={() => setContentType("video")}
                className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-xl transition ${
                  contentType === "video"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary hover:bg-secondary/80"
                }`}
              >
                <Video className="w-5 h-5" />
                <span className="font-medium">Video</span>
              </button>
              <button
                onClick={() => setContentType("image")}
                className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-xl transition ${
                  contentType === "image"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary hover:bg-secondary/80"
                }`}
              >
                <ImageIcon className="w-5 h-5" />
                <span className="font-medium">Image</span>
              </button>
            </div>

            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
              {inputModes.map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => setInputMode(mode.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition ${
                    inputMode === mode.id
                      ? "bg-primary/10 text-primary border border-primary/30"
                      : "bg-secondary/50 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <mode.icon className="w-4 h-4" />
                  <span className="text-sm">{mode.label}</span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {inputMode === "text" && (
                <motion.div
                  key="text"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <Textarea
                    placeholder={`Describe your ${contentType}... (e.g., "A cinematic shot of a futuristic city at sunset with flying cars")`}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="min-h-[150px] bg-background/50 border-border resize-none"
                  />
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-sm text-muted-foreground">{prompt.length}/2000 characters</span>
                    <Button variant="ghost" size="sm" className="text-primary">
                      <Wand2 className="w-4 h-4 mr-2" />
                      Enhance Prompt
                    </Button>
                  </div>
                </motion.div>
              )}

              {inputMode === "image" && (
                <motion.div
                  key="image"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div 
                    className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-primary/50 transition"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    {uploadedFile ? (
                      <div className="flex items-center justify-center gap-3">
                        <Check className="w-6 h-6 text-primary" />
                        <span>{uploadedFile.name}</span>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={(e) => { e.stopPropagation(); setUploadedFile(null); }}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ) : (
                      <>
                        <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground mb-2">Drop an image here or click to upload</p>
                        <p className="text-sm text-muted-foreground">Supports PNG, JPG up to 50MB</p>
                      </>
                    )}
                  </div>
                  <Textarea
                    placeholder="Optional: Add instructions for how to use this image..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="mt-4 min-h-[80px] bg-background/50 border-border resize-none"
                  />
                </motion.div>
              )}

              {inputMode === "sketch" && (
                <motion.div
                  key="sketch"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="border border-border rounded-xl overflow-hidden bg-white aspect-video flex items-center justify-center">
                    <div className="text-center text-gray-400">
                      <Pencil className="w-12 h-12 mx-auto mb-4" />
                      <p>Sketch canvas coming soon</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {inputMode === "reference" && (
                <motion.div
                  key="reference"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <Input
                    placeholder="Paste a reference video or image URL..."
                    className="bg-background/50 border-border mb-4"
                  />
                  <Textarea
                    placeholder="Describe what you want to create based on this reference..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="min-h-[100px] bg-background/50 border-border resize-none"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="glass-card rounded-2xl p-4 md:p-6">
            <h3 className="text-base md:text-lg font-semibold mb-4">Style Presets</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {stylePresets.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(style.id)}
                  className={`relative rounded-xl overflow-hidden aspect-video group ${
                    selectedStyle === style.id ? "ring-2 ring-primary" : ""
                  }`}
                >
                  <img 
                    src={style.preview} 
                    alt={style.label}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 flex items-end p-2 transition ${
                    selectedStyle === style.id 
                      ? "bg-gradient-to-t from-primary/80 to-transparent" 
                      : "bg-gradient-to-t from-black/60 to-transparent group-hover:from-black/80"
                  }`}>
                    <span className="text-xs text-white font-medium">{style.label}</span>
                  </div>
                  {selectedStyle === style.id && (
                    <div className="absolute top-2 right-2">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-4 md:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Advanced Settings</h3>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setShowAdvanced(!showAdvanced)}
              >
                <Settings2 className="w-4 h-4 mr-2" />
                {showAdvanced ? "Hide" : "Show"}
              </Button>
            </div>
            
            <AnimatePresence>
              {showAdvanced && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="space-y-6 overflow-hidden"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    {contentType === "video" && (
                      <div>
                        <Label className="mb-3 block">Duration: {duration[0]}s</Label>
                        <Slider
                          value={duration}
                          onValueChange={setDuration}
                          max={60}
                          min={5}
                          step={5}
                          className="w-full"
                        />
                      </div>
                    )}
                    
                    <div>
                      <Label className="mb-3 block">Resolution</Label>
                      <Select value={resolution} onValueChange={setResolution}>
                        <SelectTrigger className="bg-background/50 border-border">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="720p">720p HD</SelectItem>
                          <SelectItem value="1080p">1080p Full HD</SelectItem>
                          <SelectItem value="4k">4K Ultra HD</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {contentType === "video" && (
                      <div>
                        <Label className="mb-3 block">Frame Rate</Label>
                        <Select value={fps} onValueChange={setFps}>
                          <SelectTrigger className="bg-background/50 border-border">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="24">24 fps (Cinematic)</SelectItem>
                            <SelectItem value="30">30 fps (Standard)</SelectItem>
                            <SelectItem value="60">60 fps (Smooth)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    <div>
                      <Label className="mb-3 block">Quality: {quality[0]}%</Label>
                      <Slider
                        value={quality}
                        onValueChange={setQuality}
                        max={100}
                        min={50}
                        step={5}
                        className="w-full"
                      />
                    </div>

                    <div>
                      <Label className="mb-3 block">Variations: {variations[0]}</Label>
                      <Slider
                        value={variations}
                        onValueChange={setVariations}
                        max={10}
                        min={1}
                        step={1}
                        className="w-full"
                      />
                    </div>

                    <div className="flex items-center justify-between col-span-2 p-4 bg-secondary/50 rounded-xl">
                      <div className="flex items-center gap-3">
                        <Zap className="w-5 h-5 text-primary" />
                        <div>
                          <p className="font-medium">Auto Enhance</p>
                          <p className="text-sm text-muted-foreground">AI automatically improves output quality</p>
                        </div>
                      </div>
                      <Switch checked={autoEnhance} onCheckedChange={setAutoEnhance} />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-lg font-semibold mb-4">AI Model</h3>
            <div className="space-y-3">
              {models.map((model) => (
                <button
                  key={model.id}
                  onClick={() => setSelectedModel(model.id)}
                  className={`w-full text-left p-4 rounded-xl transition ${
                    selectedModel === model.id
                      ? "bg-primary/10 border border-primary/30"
                      : "bg-secondary/50 hover:bg-secondary"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{model.name}</span>
                    {selectedModel === model.id && (
                      <Check className="w-4 h-4 text-primary" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{model.description}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-lg font-semibold mb-4">Generation Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Type</span>
                <span className="capitalize">{contentType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Style</span>
                <span className="capitalize">{selectedStyle}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Resolution</span>
                <span>{resolution}</span>
              </div>
              {contentType === "video" && (
                <>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Duration</span>
                    <span>{duration[0]}s</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">FPS</span>
                    <span>{fps}</span>
                  </div>
                </>
              )}
              <div className="flex justify-between">
                <span className="text-muted-foreground">Variations</span>
                <span>{variations[0]}</span>
              </div>
              <div className="border-t border-border pt-3 mt-3">
                <div className="flex justify-between font-medium">
                  <span>Estimated Cost</span>
                  <span className="text-primary">~$0.{contentType === "video" ? "45" : "08"}</span>
                </div>
              </div>
            </div>
          </div>

          <Button 
            className="w-full h-14 bg-primary text-primary-foreground hover:bg-primary/90 text-lg glow-primary"
            onClick={handleGenerate}
            disabled={isGenerating || (!prompt.trim() && inputMode === "text" && !uploadedFile)}
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                Generating... {Math.round(generationProgress)}%
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Generate {contentType === "video" ? "Video" : "Image"}
              </>
            )}
          </Button>

          {isGenerating && (
            <div className="glass-card rounded-2xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                </div>
                <div>
                  <p className="text-sm font-medium">Analyzing prompt...</p>
                  <p className="text-xs text-muted-foreground">Using Gemini Pro 3.0</p>
                </div>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-primary rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${generationProgress}%` }}
                />
              </div>
            </div>
          )}

          {generatedResult && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card rounded-2xl overflow-hidden"
            >
              <div className="aspect-video relative">
                <img 
                  src={generatedResult} 
                  alt="Generated content"
                  className="w-full h-full object-cover"
                />
                {contentType === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <Button size="lg" variant="ghost" className="w-16 h-16 rounded-full bg-white/20 hover:bg-white/30">
                      <Play className="w-8 h-8 text-white fill-white" />
                    </Button>
                  </div>
                )}
              </div>
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                    96% Quality
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <Copy className="w-4 h-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Copy to clipboard</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function GeneratePage() {
  return (
    <Suspense fallback={<div className="p-8">Loading...</div>}>
      <GenerateContent />
    </Suspense>
  );
}