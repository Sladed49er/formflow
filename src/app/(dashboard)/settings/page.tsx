"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Building2, Palette, Bell, Save } from "lucide-react";

export default function SettingsPage() {
  const [orgData, setOrgData] = useState({
    agencyName: "",
    agencyPhone: "",
    agencyEmail: "",
    website: "",
    brandColor: "#f59e0b",
    brandLogo: "",
  });

  const [notifications, setNotifications] = useState({
    emailOnSubmission: true,
    emailDigest: false,
    webhookEnabled: false,
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your organization settings and branding.</p>
      </div>

      <Tabs defaultValue="organization">
        <TabsList>
          <TabsTrigger value="organization">Organization</TabsTrigger>
          <TabsTrigger value="branding">Branding</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="organization">
          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-amber-500" />
                Agency Information
              </CardTitle>
              <CardDescription>
                This information is used in ACORD forms and email notifications.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Agency Name</Label>
                  <Input
                    value={orgData.agencyName}
                    onChange={(e) => setOrgData({ ...orgData, agencyName: e.target.value })}
                    placeholder="Acme Insurance Agency"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input
                    value={orgData.agencyPhone}
                    onChange={(e) => setOrgData({ ...orgData, agencyPhone: e.target.value })}
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input
                    type="email"
                    value={orgData.agencyEmail}
                    onChange={(e) => setOrgData({ ...orgData, agencyEmail: e.target.value })}
                    placeholder="info@acmeinsurance.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Website</Label>
                  <Input
                    value={orgData.website}
                    onChange={(e) => setOrgData({ ...orgData, website: e.target.value })}
                    placeholder="https://acmeinsurance.com"
                  />
                </div>
              </div>
              <Button>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="branding">
          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5 text-amber-500" />
                Branding
              </CardTitle>
              <CardDescription>
                Customize how your intake forms look to prospects.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Brand Color</Label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={orgData.brandColor}
                    onChange={(e) => setOrgData({ ...orgData, brandColor: e.target.value })}
                    className="h-10 w-14 rounded-lg border border-gray-300 cursor-pointer"
                  />
                  <Input
                    value={orgData.brandColor}
                    onChange={(e) => setOrgData({ ...orgData, brandColor: e.target.value })}
                    className="w-32"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Agency Logo</Label>
                <div className="flex items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg hover:border-amber-400 transition-colors cursor-pointer">
                  <p className="text-sm text-gray-400">Click or drag to upload your logo</p>
                </div>
                <p className="text-xs text-gray-500">PNG, JPG, or SVG. Max 2MB. Used on intake forms.</p>
              </div>
              {/* Preview */}
              <div className="space-y-2">
                <Label>Preview</Label>
                <div className="rounded-lg border border-gray-200 p-6 bg-gray-50">
                  <div className="max-w-md mx-auto bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                    <div className="h-2" style={{ backgroundColor: orgData.brandColor }} />
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className="h-10 w-10 rounded-lg flex items-center justify-center text-white font-bold"
                          style={{ backgroundColor: orgData.brandColor }}
                        >
                          {orgData.agencyName ? orgData.agencyName[0].toUpperCase() : "A"}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{orgData.agencyName || "Your Agency"}</p>
                          <p className="text-xs text-gray-500">Intake Form</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-4">Welcome! Please fill out this form to get started.</p>
                      <div className="space-y-3">
                        <div className="h-10 bg-gray-100 rounded animate-pulse" />
                        <div className="h-10 bg-gray-100 rounded animate-pulse" />
                        <div
                          className="h-10 rounded text-white font-medium flex items-center justify-center text-sm"
                          style={{ backgroundColor: orgData.brandColor }}
                        >
                          Continue
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <Button>
                <Save className="h-4 w-4 mr-2" />
                Save Branding
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-amber-500" />
                Notifications
              </CardTitle>
              <CardDescription>
                Control when and how you receive notifications.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <label className="flex items-center justify-between p-3 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-50">
                <div>
                  <p className="text-sm font-medium text-gray-900">Email on New Submission</p>
                  <p className="text-xs text-gray-500">Get an email whenever a prospect submits an intake form.</p>
                </div>
                <input
                  type="checkbox"
                  checked={notifications.emailOnSubmission}
                  onChange={(e) => setNotifications({ ...notifications, emailOnSubmission: e.target.checked })}
                  className="rounded border-gray-300 text-amber-500 focus:ring-amber-500"
                />
              </label>
              <label className="flex items-center justify-between p-3 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-50">
                <div>
                  <p className="text-sm font-medium text-gray-900">Daily Digest</p>
                  <p className="text-xs text-gray-500">Receive a daily summary of all submissions.</p>
                </div>
                <input
                  type="checkbox"
                  checked={notifications.emailDigest}
                  onChange={(e) => setNotifications({ ...notifications, emailDigest: e.target.checked })}
                  className="rounded border-gray-300 text-amber-500 focus:ring-amber-500"
                />
              </label>
              <Button>
                <Save className="h-4 w-4 mr-2" />
                Save Preferences
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
