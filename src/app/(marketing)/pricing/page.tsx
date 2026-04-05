import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const tiers = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    description: "Perfect for solo producers getting started.",
    features: [
      "3 active intake forms",
      "50 submissions / month",
      "5 ACORD form exports / month",
      "2 system intake templates",
      "FormFlow branding on forms",
      "Email notifications",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Professional",
    price: "$49",
    period: "/month",
    description: "For growing agencies that need more power.",
    features: [
      "Unlimited active intake forms",
      "Unlimited submissions",
      "Unlimited ACORD form exports",
      "All intake templates",
      "Custom branding (your logo, colors)",
      "Custom form builder",
      "Prospect management",
      "CSV export",
      "API access",
      "Priority support",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Agency",
    price: "$99",
    period: "/month",
    description: "For multi-user agencies with advanced needs.",
    features: [
      "Everything in Professional",
      "Unlimited team members",
      "Webhook integrations",
      "AMS sync API",
      "Custom intake templates",
      "Advanced field mapping",
      "Dedicated support",
      "SOC 2 compliance",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900">Simple, transparent pricing</h1>
          <p className="mt-4 text-lg text-gray-600">
            Start free, upgrade when you need more. No hidden fees.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={cn(
                "rounded-2xl border p-8 flex flex-col",
                tier.popular
                  ? "border-amber-500 shadow-lg shadow-amber-500/10 relative"
                  : "border-gray-200"
              )}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-amber-500 px-3 py-1 text-xs font-semibold text-white">
                    Most Popular
                  </span>
                </div>
              )}
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{tier.name}</h3>
                <div className="mt-3 flex items-baseline">
                  <span className="text-4xl font-bold text-gray-900">{tier.price}</span>
                  {tier.period && (
                    <span className="text-sm text-gray-500 ml-1">{tier.period}</span>
                  )}
                </div>
                <p className="mt-2 text-sm text-gray-500">{tier.description}</p>
              </div>
              <ul className="mt-8 space-y-3 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link href="/sign-up">
                  <Button
                    variant={tier.popular ? "default" : "outline"}
                    className="w-full"
                    size="lg"
                  >
                    {tier.cta}
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
