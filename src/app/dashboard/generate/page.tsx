"use client";

import { useState, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Video, 
  ImageIcon, 
  Upload, 
  Pencil, 
  Link as LinkIcon,
  Sparkles,
  Settings2,
  RefreshCw,
  Download,
  Wand2,
  X,
  Check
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
import { toast } from "sonner";

const inputModes = [
  { id: "text", icon: Sparkles, label: "Text Prompt" },
  { id: "image", icon: ImageIcon, label: "Image Upload" },
];

const stylePresets = [
  { id: "cinematic", label: "Cinematic" },
  { id: "anime", label: "Anime" },
  { id: "realistic", label: "Realistic" },
  { id: "abstract", label: "Abstract" },
  { id: "corporate", label: "Corporate" },
  { id: "vintage", label: "Vintage" },
];

const imageModels = [
  { id: "ideogram-v3-turbo", name: "Ideogram v3 Turbo", description: "Fast, high quality" },
  { id: "flux-dev-lora-ultra-fast", name: "FLUX Dev Ultra Fast", description: "Ultra-fast generation" },
  { id: "seedream-4.5", name: "Seedream 4.5", description: "4K with typography" },
  { id: "z-image-turbo", name: "Z-Image-Turbo", description: "Sub-second photorealistic" },
];

const videoModels = [
  { id: "wan-2.5", name: "Alibaba WAN 2.5", description: "Text/image-to-video with audio" },
  { id: "wan-2.2-i2v-5b-720p", name: "WAN 2.2 I2V", description: "Image-to-video 720p" },
  { id: "kling-omni-video-o1", name: "Kling Omni O1", description: "Video editing" },
];

function GenerateContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialType = searchParams.get("type") || "video";
  
  const [contentType, setContentType] = useState<"video" | "image">(initialType as "video" | "image");
  const [inputMode, setInputMode] = useState("text");
  const [prompt, setPrompt] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("cinematic");
  const [selectedModel, setSelectedModel] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [generatedResults, setGeneratedResults] = useState<string[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  
  const [duration, setDuration] = useState([10]);
  const [resolution, setResolution] = useState("1080p");
  const [fps, setFps] = useState("30");
  const [quality, setQuality] = useState([85]);
  const [numOutputs, setNumOutputs] = useState([1]);
  const [autoEnhance, setAutoEnhance] = useState(true);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const availableModels = contentType === "image" ? imageModels : videoModels;

  const handleEnhancePrompt = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a prompt first");
      return;
    }

    setIsEnhancing(true);
    try {
      const response = await fetch("/api/enhance-prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });

      const data = await response.json();
      
      if (data.success && data.enhanced_prompt) {
        setPrompt(data.enhanced_prompt);
        toast.success("Prompt enhanced with AI!");
      } else if (data.message) {
        toast.info(data.message);
      }
    } catch (error) {
      toast.error("Failed to enhance prompt");
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim() && inputMode === "text") {
      toast.error("Please enter a prompt");
      return;
    }
    
    setIsGenerating(true);
    setGenerationProgress(0);
    setGeneratedResults([]);

    const progressInterval = setInterval(() => {
      setGenerationProgress(prev => Math.min(prev + Math.random() * 10, 90));
    }, 800);

    try {
      if (contentType === "image") {
        const response = await fetch("/api/generate/image", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt,
            model: selectedModel || imageModels[0].id,
            width: 1024,
            height: 1024,
            num_outputs: numOutputs[0],
            style: selectedStyle
          })
        });

        const data = await response.json();
        
        if (!response.ok) {
          throw new Error(data.error || "Generation failed");
        }

        setGeneratedResults(data.images || [data.image_url]);
        setGenerationProgress(100);
        toast.success("Image generated successfully!");
        
      } else {
        const response = await fetch("/api/generate/video", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt,
            model: selectedModel || videoModels[0].id,
            duration: duration[0],
            resolution,
            fps: parseInt(fps),
            style: selectedStyle
          })
        });

        const data = await response.json();
        
        if (!response.ok) {
          throw new Error(data.error || "Generation failed");
        }

        toast.info("Video generation started! Checking status...");
        
        let attempts = 0;
        const maxAttempts = 120;
        const pollInterval = setInterval(async () => {
          attempts++;
          
          if (attempts > maxAttempts) {
            clearInterval(pollInterval);
            toast.error("Video generation timed out");
            setIsGenerating(false);
            return;
          }

          try {
            const statusResponse = await fetch(
              `/api/generate/video?task_id=${data.task_id}&project_id=${data.project_id}`
            );
            const statusData = await statusResponse.json();
            
            if (statusData.status === "completed" && statusData.video_url) {
              clearInterval(pollInterval);
              setGeneratedResults([statusData.video_url]);
              setGenerationProgress(100);
              toast.success("Video generated successfully!");
              setIsGenerating(false);
            } else {
              setGenerationProgress(Math.min(50 + attempts * 2, 95));
            }
          } catch (error) {
            console.error("Status check error:", error);
          }
        }, 5000);

        return;
      }
      
    } catch (error: any) {
      toast.error(error.message || "Generation failed");
      console.error("Generation error:", error);
    } finally {
      clearInterval(progressInterval);
      setIsGenerating(false);
      setGenerationProgress(0);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      toast.success("File uploaded successfully");
    }
  };

  const handleDownload = (url: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = `visioncraft-${Date.now()}.${contentType === 'video' ? 'mp4' : 'png'}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Download started!");
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto pt-20 lg:pt-8">
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Create New Content</h1>
        <p className="text-muted-foreground text-sm md:text-base">
          Powered by Wavespeed AI & Kimi AI
        </p>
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
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-primary"
                      onClick={handleEnhancePrompt}
                      disabled={isEnhancing || !prompt.trim()}
                    >
                      {isEnhancing ? (
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Wand2 className="w-4 h-4 mr-2" />
                      )}
                      Enhance with Kimi AI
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
            </AnimatePresence>
          </div>

          <div className="glass-card rounded-2xl p-4 md:p-6">
            <h3 className="text-base md:text-lg font-semibold mb-4">Style Presets</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {stylePresets.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(style.id)}
                  className={`px-4 py-2 rounded-xl transition ${
                    selectedStyle === style.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary/50 hover:bg-secondary"
                  }`}
                >
                  <span className="text-xs font-medium">{style.label}</span>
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
                      <>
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
                      </>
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

                    {contentType === "image" && (
                      <div>
                        <Label className="mb-3 block">Variations: {numOutputs[0]}</Label>
                        <Slider
                          value={numOutputs}
                          onValueChange={setNumOutputs}
                          max={4}
                          min={1}
                          step={1}
                          className="w-full"
                        />
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-lg font-semibold mb-4">Wavespeed AI Model</h3>
            <div className="space-y-3">
              {availableModels.map((model) => (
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
                    <span className="font-medium text-sm">{model.name}</span>
                    {selectedModel === model.id && (
                      <Check className="w-4 h-4 text-primary" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{model.description}</p>
                </button>
              ))}
            </div>
          </div>

          <Button 
            className="w-full h-14 bg-primary text-primary-foreground hover:bg-primary/90 text-lg glow-primary"
            onClick={handleGenerate}
            disabled={isGenerating || (!prompt.trim() && inputMode === "text")}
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
                  <p className="text-sm font-medium">Processing with Wavespeed AI...</p>
                  <p className="text-xs text-muted-foreground">
                    {selectedModel || availableModels[0].name}
                  </p>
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

          {generatedResults.length > 0 && (
            <div className="space-y-4">
              {generatedResults.map((url, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-card rounded-2xl overflow-hidden"
                >
                  <div className="aspect-video relative">
                    {contentType === "image" ? (
                      <img 
                        src={url} 
                        alt={`Generated ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <video 
                        src={url} 
                        controls
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <div className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                      Wavespeed AI
                    </div>
                    <Button 
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                      onClick={() => handleDownload(url)}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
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
