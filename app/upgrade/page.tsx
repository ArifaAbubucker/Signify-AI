"use client";

import PricingCard from "@/components/upgrade/PricingCard";
import { useAppStore } from "@/store/useAppStore";

export default function UpgradePage() {
  // ✅ Get plan + upgrade function from store
  const plan = useAppStore((s) => s.plan);
  const upgradePlan = useAppStore((s) => s.upgradePlan);

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      
      {/* 🔹 Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Upgrade Plan
        </h1>
        <p className="text-gray-500 mt-1">
          Unlock advanced features and capabilities
        </p>
      </div>

      {/* 🔹 Pricing Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        
        {/* 🆓 Free Plan */}
        <PricingCard
          title="Free"
          price="₹0"
          buttonText={plan === "free" ? "Current Plan" : "Switch to Free"}
          features={[
            "50 gestures per day",
            "Basic sign language support",
            "Text output only",
            "Standard accuracy",
          ]}
        />

        {/* 💎 Premium Plan */}
        <PricingCard
          title="Premium"
          price="₹199"
          isPopular
          buttonText={plan === "premium" ? "Active Plan" : "Upgrade Now"}
          onClick={() => {
            if (plan !== "premium") {
              upgradePlan(); // 🔥 MAIN LOGIC
              alert("🎉 Successfully upgraded to Premium!");
            }
          }}
          features={[
            "Unlimited gestures",
            "Full sign language library",
            "Text + Voice output",
            "Premium accuracy (95%+)",
            "Unlimited transcript history",
          ]}
        />
      </div>

      {/* 🔹 Current Plan Display (EXTRA PROFESSIONAL TOUCH) */}
      <div className="bg-white rounded-2xl shadow p-5">
        <h2 className="text-lg font-semibold mb-2">Your Current Plan</h2>
        <p className="text-gray-600">
          You are currently using{" "}
          <span className="font-bold capitalize text-blue-600">
            {plan}
          </span>{" "}
          plan.
        </p>
      </div>
    </div>
  );
}