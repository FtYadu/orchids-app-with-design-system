"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Key, Sparkles, ArrowRight, Check } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [wavespeedKey, setWavespeedKey] = useState("");
  const [kimiKey, setKimiKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        throw new Error("Not authenticated");
      }

      const { error: insertError } = await supabase.from("user_settings").upsert({
        user_id: user.id,
        wavespeed_api_key: wavespeedKey,
        kimi_api_key: kimiKey,
        updated_at: new Date().toISOString(),
      });

      if (insertError) throw insertError;

      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save settings");
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => {
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background to-primary/5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-3xl p-8 md:p-12 max-w-2xl w-full"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4"
          >
            <Sparkles className="w-8 h-8 text-primary" />
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Welcome to VisionCraft AI
          </h1>
          <p className="text-muted-foreground">
            Let's configure your AI models to get started
          </p>
        </div>

        <div className="mb-8">
          <div className="flex items-center gap-4 mb-8">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
              step >= 1 ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}>
              {step > 1 ? <Check className="w-5 h-5" /> : "1"}
            </div>
            <div className={`flex-1 h-1 rounded-full ${
              step >= 2 ? "bg-primary" : "bg-secondary"
            }`} />
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
              step >= 2 ? "bg-primary text-primary-foreground" : "bg-secondary"
            }`}>
              2
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div>
                <Label className="mb-3 flex items-center gap-2 text-base">
                  <Key className="w-4 h-4 text-primary" />
                  Wavespeed AI API Key
                </Label>
                <Input
                  type="password"
                  placeholder="ws_prod_xxxxxxxxxxxxx"
                  value={wavespeedKey}
                  onChange={(e) => setWavespeedKey(e.target.value)}
                  className="bg-background/50 border-border h-12"
                />
                <p className="text-sm text-muted-foreground mt-2">
                  Used for image and video generation (FLUX, Veo, Sora, etc.)
                </p>
                <a
                  href="https://wavespeed.ai/api-keys"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline inline-block mt-1"
                >
                  Get your API key →
                </a>
              </div>

              <div className="flex gap-3">
                <Button
                  type="button"
                  onClick={() => setStep(2)}
                  disabled={!wavespeedKey}
                  className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 h-12"
                >
                  Continue
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleSkip}
                  className="h-12"
                >
                  Skip
                </Button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div>
                <Label className="mb-3 flex items-center gap-2 text-base">
                  <Key className="w-4 h-4 text-primary" />
                  Kimi AI API Key (Optional)
                </Label>
                <Input
                  type="password"
                  placeholder="kimi_xxxxxxxxxxxxx"
                  value={kimiKey}
                  onChange={(e) => setKimiKey(e.target.value)}
                  className="bg-background/50 border-border h-12"
                />
                <p className="text-sm text-muted-foreground mt-2">
                  Used for advanced chat, reasoning, and code generation
                </p>
                <a
                  href="https://kimi-k2.ai/api-docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline inline-block mt-1"
                >
                  Get your API key →
                </a>
              </div>

              {error && (
                <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-xl text-destructive text-sm">
                  {error}
                </div>
              )}

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep(1)}
                  className="h-12"
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 h-12"
                >
                  {loading ? "Saving..." : "Complete Setup"}
                  <Check className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </motion.div>
          )}
        </form>

        <div className="mt-8 pt-6 border-t border-border">
          <p className="text-sm text-muted-foreground text-center">
            Don't worry, you can always update these keys later in Settings
          </p>
        </div>
      </motion.div>
    </div>
  );
}
