"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { 
  Sparkles, 
  Play, 
  Zap, 
  Shield, 
  Video, 
  Image as ImageIcon, 
  Wand2, 
  Layers,
  ArrowRight,
  Check,
  Star,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Wand2,
    title: "Agentic Orchestration",
    description: "AI agents intelligently select and combine 7+ models for optimal results"
  },
  {
    icon: Video,
    title: "4K Video Generation",
    description: "Create stunning videos up to 60fps with Veo 3.1 and Minimax"
  },
  {
    icon: ImageIcon,
    title: "Multi-Modal Input",
    description: "Text, images, sketches, or reference videos - we understand it all"
  },
  {
    icon: Layers,
    title: "Batch Processing",
    description: "Generate 50+ variations simultaneously with parallel execution"
  },
  {
    icon: Zap,
    title: "Real-Time Streaming",
    description: "Watch your creations come to life with WebSocket updates"
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC2 compliant with GDPR and CCPA data protection"
  }
];

const models = [
  { name: "Gemini Pro 3.0", role: "Primary Orchestrator", color: "#9FE870" },
  { name: "Veo 3.1", role: "Video Generation", color: "#6EDB9D" },
  { name: "GPT-4", role: "Fallback/Enhancement", color: "#45C4B0" },
  { name: "Kimi K2", role: "Specialized Content", color: "#2BAAB8" },
  { name: "Wavespeed", role: "Performance", color: "#268FB2" },
  { name: "Minimax", role: "Alternative Video", color: "#9FE870" },
  { name: "Nano Banana", role: "Lightweight", color: "#6EDB9D" }
];

const plans = [
  {
    name: "Creator",
    price: 29,
    features: ["50 generations/month", "720p output", "Basic templates", "Email support"],
    popular: false
  },
  {
    name: "Professional",
    price: 99,
    features: ["200 generations/month", "1080p output", "100+ templates", "Priority support", "API access"],
    popular: true
  },
  {
    name: "Studio",
    price: 299,
    features: ["1000 generations/month", "4K@60fps output", "All templates", "Collaboration", "Custom models"],
    popular: false
  },
  {
    name: "Enterprise",
    price: null,
    features: ["Unlimited generations", "8K output", "Dedicated support", "SLA guarantee", "On-premise option"],
    popular: false
  }
];

export default function LandingPage() {
  const [activeModel, setActiveModel] = useState(0);

  return (
    <div className="min-h-screen bg-background">
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold">VisionCraft AI</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-muted-foreground hover:text-foreground transition">Features</a>
            <a href="#models" className="text-muted-foreground hover:text-foreground transition">Models</a>
            <a href="#pricing" className="text-muted-foreground hover:text-foreground transition">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="ghost" className="text-muted-foreground">Sign In</Button>
            </Link>
            <Link href="/dashboard">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Start Creating
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(159,232,112,0.15),transparent_50%)]" />
        <div className="max-w-7xl mx-auto relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">Powered by 7 AI Models</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Create Professional
              <br />
              <span className="gradient-text">Visual Content</span>
              <br />
              10x Faster
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              The agentic AI platform that orchestrates multiple models to deliver 
              studio-quality images and videos. Built for 50M+ content creators.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/dashboard/generate">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 text-lg glow-primary">
                  <Play className="w-5 h-5 mr-2" />
                  Start Free Trial
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-border hover:bg-secondary">
                Watch Demo
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-20 relative"
          >
            <div className="glass-card rounded-2xl p-2 glow-primary">
              <div className="bg-card rounded-xl overflow-hidden aspect-video relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
                      <Play className="w-10 h-10 text-primary" />
                    </div>
                    <p className="text-muted-foreground">VisionCraft AI Dashboard Preview</p>
                  </div>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1600&h=900&fit=crop"
                  alt="Dashboard Preview"
                  className="w-full h-full object-cover opacity-30"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Enterprise-Grade Features</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to create professional visual content at scale
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-6 hover:border-primary/30 transition group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="models" className="py-20 px-6 bg-card/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">7 AI Models, One Platform</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our agentic system intelligently orchestrates the best models for your task
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {models.map((model, index) => (
              <button
                key={model.name}
                onClick={() => setActiveModel(index)}
                className={`px-6 py-3 rounded-full transition ${
                  activeModel === index 
                    ? 'bg-primary text-primary-foreground' 
                    : 'glass-card hover:border-primary/30'
                }`}
              >
                {model.name}
              </button>
            ))}
          </div>
          <motion.div 
            key={activeModel}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card rounded-2xl p-8 max-w-2xl mx-auto text-center"
          >
            <div 
              className="w-20 h-20 rounded-2xl mx-auto mb-6 flex items-center justify-center"
              style={{ backgroundColor: `${models[activeModel].color}20` }}
            >
              <Sparkles className="w-10 h-10" style={{ color: models[activeModel].color }} />
            </div>
            <h3 className="text-2xl font-bold mb-2">{models[activeModel].name}</h3>
            <p className="text-primary mb-4">{models[activeModel].role}</p>
            <p className="text-muted-foreground">
              Automatically selected by our AI agents when optimal for your specific generation task.
              No manual configuration required.
            </p>
          </motion.div>
        </div>
      </section>

      <section id="pricing" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Choose the plan that fits your creative workflow
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`glass-card rounded-2xl p-6 relative ${
                  plan.popular ? 'border-primary glow-primary' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-sm rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3" /> Popular
                  </div>
                )}
                <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  {plan.price ? (
                    <span className="text-4xl font-bold">${plan.price}<span className="text-lg text-muted-foreground">/mo</span></span>
                  ) : (
                    <span className="text-4xl font-bold">Custom</span>
                  )}
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/dashboard">
                  <Button 
                    className={`w-full ${plan.popular ? 'bg-primary text-primary-foreground hover:bg-primary/90' : ''}`}
                    variant={plan.popular ? 'default' : 'outline'}
                  >
                    {plan.price ? 'Get Started' : 'Contact Sales'}
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-card rounded-3xl p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
            <div className="relative">
              <h2 className="text-4xl font-bold mb-4">Ready to Create?</h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
                Join 50,000+ creators already using VisionCraft AI to produce stunning visual content.
              </p>
              <Link href="/dashboard/generate">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 text-lg">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-semibold">VisionCraft AI</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition">Privacy</a>
              <a href="#" className="hover:text-foreground transition">Terms</a>
              <a href="#" className="hover:text-foreground transition">API Docs</a>
              <a href="#" className="hover:text-foreground transition">Status</a>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 VisionCraft AI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
