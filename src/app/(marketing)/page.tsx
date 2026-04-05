import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  FileText,
  Smartphone,
  Zap,
  ClipboardCheck,
  ArrowRight,
  CheckCircle2,
  Send,
  FileCheck,
  Users,
} from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Smart Intake Forms",
    description:
      "Pre-built templates for every line of insurance. Personal auto, homeowners, commercial GL, workers comp, and more.",
  },
  {
    icon: Smartphone,
    title: "Mobile-Friendly",
    description:
      "Prospects fill out forms on their phone. Multi-page forms with progress bar and auto-save.",
  },
  {
    icon: Zap,
    title: "Auto-Fill ACORD Forms",
    description:
      "Intake data flows directly into ACORD forms. No more re-keying the same information twice.",
  },
  {
    icon: ClipboardCheck,
    title: "ACORD Form Generation",
    description:
      "Generate ACORD 25, 125, 126, 130, 140, and more. Side-by-side editor with PDF export.",
  },
  {
    icon: Send,
    title: "Branded Share Links",
    description:
      "Your logo, your colors, your welcome message. Every form looks like it came from your agency.",
  },
  {
    icon: Users,
    title: "Prospect Management",
    description:
      "Every submission creates a prospect record. Track status, generate forms, export to your AMS.",
  },
];

const steps = [
  {
    number: "1",
    title: "Create an Intake Form",
    description: "Pick a template (auto, home, commercial), customize fields, brand it with your logo.",
  },
  {
    number: "2",
    title: "Share the Link",
    description: "Send the unique URL to your prospect via email, text, or embed it on your website.",
  },
  {
    number: "3",
    title: "Prospect Fills It Out",
    description: "Mobile-friendly, multi-page form with auto-save. They get a professional experience.",
  },
  {
    number: "4",
    title: "Generate ACORD Forms",
    description: "One click to auto-fill ACORD forms from their answers. Review, edit, export as PDF.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-white to-orange-50">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-1.5 text-sm font-medium text-amber-800 mb-6">
              <FileCheck className="h-4 w-4" />
              Built for Insurance Agencies
            </div>
            <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
              Stop Re-Keying{" "}
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                Client Data
              </span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
              Send branded intake forms to prospects. Their answers auto-fill ACORD forms.
              No more copying from emails into applications. No more missing information.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Link href="/sign-up">
                <Button size="lg" className="text-base px-8">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/pricing">
                <Button variant="outline" size="lg" className="text-base px-8">
                  View Pricing
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Problem/Solution */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">The Problem</h2>
              <div className="mt-6 space-y-4">
                {[
                  "Prospects email you a wall of text. You re-type it into applications.",
                  "You call back three times for missing information.",
                  "ACORD forms are filled out by hand or in clunky tools.",
                  "Data lives in emails, PDFs, and spreadsheets instead of one place.",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-1 h-2 w-2 rounded-full bg-red-400 shrink-0" />
                    <p className="text-gray-600">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900">The Solution</h2>
              <div className="mt-6 space-y-4">
                {[
                  "Send a branded link. Prospects fill out structured forms.",
                  "Every field is captured upfront with smart templates.",
                  "ACORD forms auto-fill from intake data in one click.",
                  "All prospect data in one dashboard, ready to export to your AMS.",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-green-500 shrink-0" />
                    <p className="text-gray-600">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">How It Works</h2>
            <p className="mt-4 text-lg text-gray-600">Four simple steps from prospect to completed ACORD form.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step) => (
              <div key={step.number} className="text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-500 text-white font-bold text-lg mb-4">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Everything You Need</h2>
            <p className="mt-4 text-lg text-gray-600">
              Purpose-built for insurance agencies. Not another generic form builder.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 mb-4">
                  <feature.icon className="h-5 w-5 text-amber-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-amber-500 to-orange-500">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to eliminate data re-entry?
          </h2>
          <p className="mt-4 text-lg text-amber-100">
            Join agencies that have streamlined their intake process with FormFlow.
          </p>
          <div className="mt-8">
            <Link href="/sign-up">
              <Button size="lg" className="bg-white text-amber-600 hover:bg-gray-50 text-base px-8">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
