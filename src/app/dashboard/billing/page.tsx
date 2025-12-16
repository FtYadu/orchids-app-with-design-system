"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  CreditCard, 
  Check, 
  Star, 
  ArrowUpRight,
  Download,
  Calendar,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const plans = [
  {
    id: "creator",
    name: "Creator",
    price: 29,
    features: ["50 generations/month", "720p output", "Basic templates", "Email support"],
    current: false,
  },
  {
    id: "professional",
    name: "Professional",
    price: 99,
    features: ["200 generations/month", "1080p output", "100+ templates", "Priority support", "API access"],
    current: true,
    popular: true,
  },
  {
    id: "studio",
    name: "Studio",
    price: 299,
    features: ["1000 generations/month", "4K@60fps output", "All templates", "Collaboration", "Custom models"],
    current: false,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: null,
    features: ["Unlimited generations", "8K output", "Dedicated support", "SLA guarantee", "On-premise option"],
    current: false,
  },
];

const invoices = [
  { id: "INV-001", date: "Jan 1, 2024", amount: "$99.00", status: "Paid" },
  { id: "INV-002", date: "Dec 1, 2023", amount: "$99.00", status: "Paid" },
  { id: "INV-003", date: "Nov 1, 2023", amount: "$99.00", status: "Paid" },
  { id: "INV-004", date: "Oct 1, 2023", amount: "$99.00", status: "Paid" },
];

const usageBreakdown = [
  { model: "Gemini Pro 3.0", usage: 45, cost: "$22.50" },
  { model: "Veo 3.1", usage: 28, cost: "$42.00" },
  { model: "GPT-4 Vision", usage: 12, cost: "$18.00" },
  { model: "Kimi K2", usage: 8, cost: "$8.00" },
  { model: "Others", usage: 7, cost: "$5.50" },
];

export default function BillingPage() {
  const [selectedPlan, setSelectedPlan] = useState("professional");

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Billing & Plans</h1>
        <p className="text-muted-foreground">Manage your subscription and view usage</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2 glass-card rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-6">Current Plan</h2>
          <div className="flex items-center justify-between p-6 bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 rounded-xl mb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-2xl font-bold">Professional</h3>
                <span className="px-2 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                  Current
                </span>
              </div>
              <p className="text-muted-foreground">$99/month • Renews on Feb 1, 2024</p>
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold">142</p>
              <p className="text-sm text-muted-foreground">of 200 generations</p>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">Monthly Usage</span>
              <span className="text-sm text-muted-foreground">142/200 (71%)</span>
            </div>
            <Progress value={71} className="h-3" />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 bg-secondary/50 rounded-xl text-center">
              <p className="text-2xl font-bold">58</p>
              <p className="text-sm text-muted-foreground">Remaining</p>
            </div>
            <div className="p-4 bg-secondary/50 rounded-xl text-center">
              <p className="text-2xl font-bold">$96</p>
              <p className="text-sm text-muted-foreground">Cost This Month</p>
            </div>
            <div className="p-4 bg-secondary/50 rounded-xl text-center">
              <p className="text-2xl font-bold">94.2%</p>
              <p className="text-sm text-muted-foreground">Avg Quality</p>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-6">Payment Method</h2>
          <div className="p-4 bg-secondary/50 rounded-xl flex items-center gap-4 mb-6">
            <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-400 rounded flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-medium">•••• •••• •••• 4242</p>
              <p className="text-sm text-muted-foreground">Expires 12/25</p>
            </div>
          </div>
          <Button variant="outline" className="w-full border-border">
            Update Payment Method
          </Button>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-6 mb-8">
        <h2 className="text-xl font-semibold mb-6">Usage Breakdown</h2>
        <div className="space-y-4">
          {usageBreakdown.map((item) => (
            <div key={item.model} className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <span className="w-32">{item.model}</span>
                <div className="flex-1">
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${item.usage}%` }}
                    />
                  </div>
                </div>
                <span className="text-sm text-muted-foreground w-12">{item.usage}%</span>
              </div>
              <span className="font-medium w-20 text-right">{item.cost}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card rounded-2xl p-6 mb-8">
        <h2 className="text-xl font-semibold mb-6">Available Plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-6 rounded-xl border transition cursor-pointer ${
                plan.current 
                  ? "bg-primary/10 border-primary" 
                  : "bg-secondary/30 border-border hover:border-primary/30"
              }`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                {plan.popular && (
                  <span className="flex items-center gap-1 text-xs text-primary">
                    <Star className="w-3 h-3" /> Popular
                  </span>
                )}
              </div>
              <div className="mb-4">
                {plan.price ? (
                  <span className="text-3xl font-bold">${plan.price}<span className="text-sm text-muted-foreground">/mo</span></span>
                ) : (
                  <span className="text-3xl font-bold">Custom</span>
                )}
              </div>
              <ul className="space-y-2 mb-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button 
                className={`w-full ${plan.current ? "bg-primary/20 text-primary hover:bg-primary/30" : ""}`}
                variant={plan.current ? "ghost" : "outline"}
                disabled={plan.current}
              >
                {plan.current ? "Current Plan" : plan.price ? "Upgrade" : "Contact Sales"}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Billing History</h2>
            <Button variant="ghost" className="text-primary">
              View All
              <ArrowUpRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
          <div className="space-y-4">
            {invoices.map((invoice) => (
              <div key={invoice.id} className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{invoice.id}</p>
                    <p className="text-sm text-muted-foreground">{invoice.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-medium">{invoice.amount}</span>
                  <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">{invoice.status}</span>
                  <Button variant="ghost" size="icon">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <Zap className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-semibold">Add-ons</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
              <div>
                <p className="font-medium">Extra 100 Generations</p>
                <p className="text-sm text-muted-foreground">One-time purchase</p>
              </div>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                $29
              </Button>
            </div>
            <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
              <div>
                <p className="font-medium">Priority Processing</p>
                <p className="text-sm text-muted-foreground">Faster generation queue</p>
              </div>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                $19/mo
              </Button>
            </div>
            <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
              <div>
                <p className="font-medium">Custom Model Training</p>
                <p className="text-sm text-muted-foreground">Train on your brand assets</p>
              </div>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                $199
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
