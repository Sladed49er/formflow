"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Key, Plus, Copy, Trash2, Code, Globe, Webhook } from "lucide-react";

export default function ApiSetupPage() {
  const [apiKeys, setApiKeys] = useState<
    Array<{ id: string; name: string; prefix: string; createdAt: string; lastUsedAt: string | null }>
  >([]);
  const [newKeyName, setNewKeyName] = useState("");
  const [showNewKey, setShowNewKey] = useState<string | null>(null);

  const generateKey = () => {
    if (!newKeyName) return;
    const fakeKey = `ff_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
    setShowNewKey(fakeKey);
    setApiKeys([
      ...apiKeys,
      {
        id: Date.now().toString(),
        name: newKeyName,
        prefix: fakeKey.substring(0, 8),
        createdAt: new Date().toISOString(),
        lastUsedAt: null,
      },
    ]);
    setNewKeyName("");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">API Setup</h1>
        <p className="text-sm text-gray-500 mt-1">
          Connect FormFlow to your AMS or other systems via our REST API.
        </p>
      </div>

      {/* API Keys */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="h-5 w-5 text-amber-500" />
            API Keys
          </CardTitle>
          <CardDescription>
            Generate API keys to authenticate requests to the FormFlow API.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-end gap-3">
            <div className="flex-1 space-y-1">
              <Label htmlFor="keyName">Key Name</Label>
              <Input
                id="keyName"
                placeholder="e.g., AMS Integration"
                value={newKeyName}
                onChange={(e) => setNewKeyName(e.target.value)}
              />
            </div>
            <Button onClick={generateKey} disabled={!newKeyName}>
              <Plus className="h-4 w-4 mr-2" />
              Generate Key
            </Button>
          </div>

          {showNewKey && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
              <p className="text-sm font-medium text-amber-800 mb-2">
                Copy your API key now. It will not be shown again.
              </p>
              <div className="flex items-center gap-2">
                <code className="flex-1 rounded bg-white px-3 py-2 text-sm font-mono border border-amber-200 select-all">
                  {showNewKey}
                </code>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    navigator.clipboard.writeText(showNewKey);
                  }}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="mt-2"
                onClick={() => setShowNewKey(null)}
              >
                Dismiss
              </Button>
            </div>
          )}

          {apiKeys.length > 0 && (
            <div className="border rounded-lg divide-y">
              {apiKeys.map((key) => (
                <div key={key.id} className="flex items-center justify-between p-3">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{key.name}</p>
                    <p className="text-xs text-gray-400">
                      {key.prefix}... &middot; Created{" "}
                      {new Date(key.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {key.lastUsedAt && (
                      <Badge variant="secondary" className="text-xs">
                        Last used {new Date(key.lastUsedAt).toLocaleDateString()}
                      </Badge>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-red-500 hover:text-red-700"
                      onClick={() => setApiKeys(apiKeys.filter((k) => k.id !== key.id))}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* API Documentation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Code className="h-5 w-5 text-amber-500" />
            API Endpoints
          </CardTitle>
          <CardDescription>
            Use these endpoints to integrate FormFlow with your systems.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            {
              method: "GET",
              path: "/api/v1/status",
              description: "Health check endpoint",
            },
            {
              method: "GET",
              path: "/api/v1/submissions",
              description: "List all submissions for your organization",
            },
            {
              method: "POST",
              path: "/api/v1/prospects/sync",
              description: "Push prospects to your external AMS",
            },
            {
              method: "POST",
              path: "/api/v1/forms",
              description: "Create an intake form programmatically",
            },
          ].map((endpoint) => (
            <div
              key={endpoint.path}
              className="flex items-center gap-4 p-3 rounded-lg border border-gray-100 hover:bg-gray-50"
            >
              <Badge
                variant={endpoint.method === "GET" ? "success" : "default"}
                className="font-mono text-xs w-14 justify-center"
              >
                {endpoint.method}
              </Badge>
              <code className="text-sm font-mono text-gray-700">{endpoint.path}</code>
              <span className="text-sm text-gray-500 ml-auto">{endpoint.description}</span>
            </div>
          ))}

          <div className="bg-gray-50 rounded-lg p-4 mt-4">
            <p className="text-xs font-medium text-gray-700 mb-2">Authentication</p>
            <p className="text-xs text-gray-500 mb-2">
              Include your API key in the Authorization header:
            </p>
            <code className="text-xs font-mono bg-gray-900 text-green-400 px-3 py-2 rounded block">
              Authorization: Bearer ff_your_api_key_here
            </code>
          </div>
        </CardContent>
      </Card>

      {/* Webhooks */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Webhook className="h-5 w-5 text-amber-500" />
            Webhooks
          </CardTitle>
          <CardDescription>
            Receive notifications when events happen in FormFlow.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Submission Webhook URL</Label>
            <Input placeholder="https://your-ams.com/api/webhook/formflow" />
            <p className="text-xs text-gray-500">
              We will POST to this URL whenever a new intake form submission is received.
            </p>
          </div>
          <Button variant="outline">Save Webhook URL</Button>
        </CardContent>
      </Card>
    </div>
  );
}
