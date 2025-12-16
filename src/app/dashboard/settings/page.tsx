"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  User, 
  Bell, 
  Shield, 
  Key, 
  Palette, 
  Globe,
  Save,
  Camera
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { createClient } from "@/lib/supabase/client";

export default function SettingsPage() {
  const [profileData, setProfileData] = useState({
    name: "John Creator",
    email: "john@example.com",
    company: "Creative Studios",
  });

  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    marketing: false,
    generationComplete: true,
    weeklyReport: true,
  });

  const [apiKeys, setApiKeys] = useState({
    wavespeed_api_key: "",
    kimi_api_key: "",
    default_image_model: "flux-1.1-pro",
    default_video_model: "veo-3",
  });

  const [loading, setLoading] = useState(false);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await fetch('/api/user/settings');
      const data = await response.json();
      if (data.settings) {
        setApiKeys({
          wavespeed_api_key: data.settings.wavespeed_api_key || "",
          kimi_api_key: data.settings.kimi_api_key || "",
          default_image_model: data.settings.default_image_model || "flux-1.1-pro",
          default_video_model: data.settings.default_video_model || "veo-3",
        });
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    }
  };

  const handleSaveApiKeys = async () => {
    setLoading(true);
    setSaveStatus(null);
    try {
      const response = await fetch('/api/user/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(apiKeys),
      });
      
      if (!response.ok) throw new Error('Failed to save');
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (error) {
      setSaveStatus('error');
      console.error('Error saving settings:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-4xl pt-20 lg:pt-8">
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground text-sm md:text-base">Manage your account and preferences</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6 md:space-y-8">
        <div className="overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0">
          <TabsList className="glass-card p-1 w-full min-w-max md:min-w-0 justify-start">
            <TabsTrigger value="profile" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground whitespace-nowrap">
              <User className="w-4 h-4 mr-2" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="notifications" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground whitespace-nowrap">
              <Bell className="w-4 h-4 mr-2" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="security" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground whitespace-nowrap">
              <Shield className="w-4 h-4 mr-2" />
              Security
            </TabsTrigger>
            <TabsTrigger value="api" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground whitespace-nowrap">
              <Key className="w-4 h-4 mr-2" />
              API Keys
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="profile">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="glass-card rounded-2xl p-4 md:p-6">
              <h2 className="text-lg md:text-xl font-semibold mb-6">Profile Information</h2>
              
              <div className="flex flex-col sm:flex-row items-center gap-6 mb-8">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center text-3xl font-bold text-primary">
                    JC
                  </div>
                  <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition">
                    <Camera className="w-4 h-4" />
                  </button>
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="font-medium">{profileData.name}</h3>
                  <p className="text-sm text-muted-foreground">{profileData.email}</p>
                  <p className="text-sm text-primary">Professional Plan</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <Label className="mb-2 block">Full Name</Label>
                  <Input 
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    className="bg-background/50 border-border"
                  />
                </div>
                <div>
                  <Label className="mb-2 block">Email Address</Label>
                  <Input 
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    className="bg-background/50 border-border"
                  />
                </div>
                <div>
                  <Label className="mb-2 block">Company</Label>
                  <Input 
                    value={profileData.company}
                    onChange={(e) => setProfileData({ ...profileData, company: e.target.value })}
                    className="bg-background/50 border-border"
                  />
                </div>
                <div>
                  <Label className="mb-2 block">Language</Label>
                  <Select defaultValue="en">
                    <SelectTrigger className="bg-background/50 border-border">
                      <Globe className="w-4 h-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Spanish</SelectItem>
                      <SelectItem value="fr">French</SelectItem>
                      <SelectItem value="de">German</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 w-full md:w-auto">
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-4 md:p-6">
              <h2 className="text-lg md:text-xl font-semibold mb-6 flex items-center gap-2">
                <Palette className="w-5 h-5 text-primary" />
                Appearance
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
                  <div>
                    <p className="font-medium">Dark Mode</p>
                    <p className="text-sm text-muted-foreground">Always use dark theme</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
                  <div>
                    <p className="font-medium">Reduce Motion</p>
                    <p className="text-sm text-muted-foreground">Minimize animations</p>
                  </div>
                  <Switch />
                </div>
              </div>
            </div>
          </motion.div>
        </TabsContent>

        <TabsContent value="notifications">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-2xl p-6"
          >
            <h2 className="text-xl font-semibold mb-6">Notification Preferences</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
                <div>
                  <p className="font-medium">Email Notifications</p>
                  <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                </div>
                <Switch 
                  checked={notifications.email}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, email: checked })}
                />
              </div>
              <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
                <div>
                  <p className="font-medium">Push Notifications</p>
                  <p className="text-sm text-muted-foreground">Receive browser push notifications</p>
                </div>
                <Switch 
                  checked={notifications.push}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, push: checked })}
                />
              </div>
              <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
                <div>
                  <p className="font-medium">Generation Complete</p>
                  <p className="text-sm text-muted-foreground">Notify when generation finishes</p>
                </div>
                <Switch 
                  checked={notifications.generationComplete}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, generationComplete: checked })}
                />
              </div>
              <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
                <div>
                  <p className="font-medium">Weekly Report</p>
                  <p className="text-sm text-muted-foreground">Receive weekly usage summary</p>
                </div>
                <Switch 
                  checked={notifications.weeklyReport}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, weeklyReport: checked })}
                />
              </div>
              <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
                <div>
                  <p className="font-medium">Marketing Emails</p>
                  <p className="text-sm text-muted-foreground">Receive product updates and offers</p>
                </div>
                <Switch 
                  checked={notifications.marketing}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, marketing: checked })}
                />
              </div>
            </div>
          </motion.div>
        </TabsContent>

        <TabsContent value="security">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-xl font-semibold mb-6">Change Password</h2>
              <div className="space-y-4 max-w-md">
                <div>
                  <Label className="mb-2 block">Current Password</Label>
                  <Input type="password" className="bg-background/50 border-border" />
                </div>
                <div>
                  <Label className="mb-2 block">New Password</Label>
                  <Input type="password" className="bg-background/50 border-border" />
                </div>
                <div>
                  <Label className="mb-2 block">Confirm New Password</Label>
                  <Input type="password" className="bg-background/50 border-border" />
                </div>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Update Password
                </Button>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-xl font-semibold mb-6">Two-Factor Authentication</h2>
              <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
                <div>
                  <p className="font-medium">Enable 2FA</p>
                  <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                </div>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                  Setup 2FA
                </Button>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-xl font-semibold mb-6 text-destructive">Danger Zone</h2>
              <div className="p-4 border border-destructive/30 rounded-xl">
                <p className="font-medium">Delete Account</p>
                <p className="text-sm text-muted-foreground mb-4">Permanently delete your account and all data</p>
                <Button variant="outline" className="border-destructive text-destructive hover:bg-destructive/10">
                  Delete Account
                </Button>
              </div>
            </div>
          </motion.div>
        </TabsContent>

        <TabsContent value="api">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-2xl p-6"
          >
            <h2 className="text-xl font-semibold mb-6">API Keys</h2>
            <p className="text-muted-foreground mb-6">
              Use API keys to integrate VisionCraft AI into your applications. Keep your keys secret and never share them publicly.
            </p>
            
            <div className="space-y-4">
              <div className="p-4 bg-secondary/50 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium">Production Key</p>
                  <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">Active</span>
                </div>
                <div className="flex items-center gap-3">
                  <Input 
                    value="vc_prod_sk_••••••••••••••••" 
                    readOnly 
                    className="bg-background/50 border-border font-mono text-sm"
                  />
                  <Button variant="outline" className="border-border">Copy</Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">Created Jan 1, 2024 • Last used 2 hours ago</p>
              </div>

              <div className="p-4 bg-secondary/50 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium">Development Key</p>
                  <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">Test Mode</span>
                </div>
                <div className="flex items-center gap-3">
                  <Input 
                    value="vc_test_sk_••••••••••••••••" 
                    readOnly 
                    className="bg-background/50 border-border font-mono text-sm"
                  />
                  <Button variant="outline" className="border-border">Copy</Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">Created Jan 1, 2024 • Last used 5 minutes ago</p>
              </div>
            </div>

            <div className="mt-6">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Key className="w-4 h-4 mr-2" />
                Generate New Key
              </Button>
            </div>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}