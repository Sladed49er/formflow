"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Building2, Palette, ArrowRight } from "lucide-react";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    agencyName: "",
    agencyPhone: "",
    agencyEmail: "",
    website: "",
    brandColor: "#f59e0b",
  });

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await fetch("/api/v1/status", { method: "GET" }); // Placeholder - would call org setup endpoint
      router.push("/dashboard");
    } catch {
      // Proceed even if setup fails - will retry on dashboard
      router.push("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {step === 1 ? (
            <>
              <Building2 className="h-5 w-5 text-amber-500" />
              Agency Information
            </>
          ) : (
            <>
              <Palette className="h-5 w-5 text-amber-500" />
              Brand Your Forms
            </>
          )}
        </CardTitle>
        <CardDescription>
          {step === 1
            ? "Tell us about your agency so we can set up your account."
            : "Customize how your intake forms look to prospects."}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {step === 1 ? (
          <>
            <div className="space-y-2">
              <Label htmlFor="agencyName">Agency Name</Label>
              <Input
                id="agencyName"
                placeholder="Acme Insurance Agency"
                value={formData.agencyName}
                onChange={(e) => setFormData({ ...formData, agencyName: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="agencyPhone">Phone Number</Label>
              <Input
                id="agencyPhone"
                placeholder="(555) 123-4567"
                value={formData.agencyPhone}
                onChange={(e) => setFormData({ ...formData, agencyPhone: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="agencyEmail">Email</Label>
              <Input
                id="agencyEmail"
                type="email"
                placeholder="info@acmeinsurance.com"
                value={formData.agencyEmail}
                onChange={(e) => setFormData({ ...formData, agencyEmail: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="website">Website (optional)</Label>
              <Input
                id="website"
                placeholder="https://acmeinsurance.com"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              />
            </div>
            <Button onClick={() => setStep(2)} className="w-full mt-4" disabled={!formData.agencyName}>
              Continue
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </>
        ) : (
          <>
            <div className="space-y-2">
              <Label htmlFor="brandColor">Brand Color</Label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  id="brandColor"
                  value={formData.brandColor}
                  onChange={(e) => setFormData({ ...formData, brandColor: e.target.value })}
                  className="h-10 w-14 rounded-lg border border-gray-300 cursor-pointer"
                />
                <Input
                  value={formData.brandColor}
                  onChange={(e) => setFormData({ ...formData, brandColor: e.target.value })}
                  className="flex-1"
                />
              </div>
              <p className="text-xs text-gray-500">This color will be used on your intake forms.</p>
            </div>
            <div className="space-y-2">
              <Label>Logo Upload</Label>
              <div className="flex items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg hover:border-amber-400 transition-colors cursor-pointer">
                <p className="text-sm text-gray-400">Click or drag to upload your logo</p>
              </div>
              <p className="text-xs text-gray-500">PNG, JPG, or SVG. Max 2MB.</p>
            </div>
            {/* Preview */}
            <div className="rounded-lg border border-gray-200 p-4 mt-4">
              <p className="text-xs text-gray-400 mb-2">Preview</p>
              <div className="flex items-center gap-2">
                <div
                  className="h-8 w-8 rounded-lg flex items-center justify-center text-white font-bold text-xs"
                  style={{ backgroundColor: formData.brandColor }}
                >
                  {formData.agencyName ? formData.agencyName[0].toUpperCase() : "A"}
                </div>
                <span className="font-semibold text-sm">{formData.agencyName || "Your Agency"}</span>
              </div>
              <div className="mt-3 h-2 rounded-full" style={{ backgroundColor: formData.brandColor, width: "60%" }} />
            </div>
            <div className="flex gap-3 mt-4">
              <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                Back
              </Button>
              <Button onClick={handleSubmit} className="flex-1" disabled={loading}>
                {loading ? "Setting up..." : "Launch FormFlow"}
              </Button>
            </div>
          </>
        )}
        {/* Progress */}
        <div className="flex justify-center gap-2 pt-2">
          <div className={`h-2 w-8 rounded-full ${step >= 1 ? "bg-amber-500" : "bg-gray-200"}`} />
          <div className={`h-2 w-8 rounded-full ${step >= 2 ? "bg-amber-500" : "bg-gray-200"}`} />
        </div>
      </CardContent>
    </Card>
  );
}
