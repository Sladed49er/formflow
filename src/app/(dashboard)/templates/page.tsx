import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SYSTEM_TEMPLATES } from "@/data/intake-templates";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Layers,
  Plus,
  Car,
  Home,
  Building2,
  HardHat,
  Briefcase,
  Shield,
  Truck,
  Umbrella,
  Heart,
  Users,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  PERSONAL_AUTO: Car,
  HOMEOWNERS: Home,
  RENTERS: Users,
  COMMERCIAL_GL: Building2,
  BOP: Briefcase,
  WORKERS_COMP: HardHat,
  PROFESSIONAL_LIABILITY: Shield,
  COMMERCIAL_AUTO: Truck,
  UMBRELLA: Umbrella,
  LIFE: Heart,
};

export default function TemplatesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Intake Templates</h1>
          <p className="text-sm text-gray-500 mt-1">Pre-built and custom templates for intake forms.</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Create Custom Template
        </Button>
      </div>

      <Tabs defaultValue="system">
        <TabsList>
          <TabsTrigger value="system">System Templates</TabsTrigger>
          <TabsTrigger value="custom">Custom Templates</TabsTrigger>
        </TabsList>

        <TabsContent value="system">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {SYSTEM_TEMPLATES.map((template) => {
              const Icon = iconMap[template.type] ?? Layers;
              const sections = new Set(template.fields.map((f) => f.section));
              const requiredCount = template.fields.filter((f) => f.required).length;

              return (
                <Card key={template.type}>
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className="rounded-lg bg-amber-50 p-2.5">
                        <Icon className="h-5 w-5 text-amber-600" />
                      </div>
                      <Badge variant="secondary">System</Badge>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1">{template.name}</h3>
                    <p className="text-xs text-gray-500 mb-3 line-clamp-2">{template.welcomeMessage}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-400">
                      <span>{template.fields.length} fields</span>
                      <span>{sections.size} sections</span>
                      <span>{requiredCount} required</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1">
                      {Array.from(sections)
                        .slice(0, 4)
                        .map((s) => (
                          <span key={s} className="inline-flex rounded bg-gray-100 px-1.5 py-0.5 text-[10px] text-gray-500">
                            {s}
                          </span>
                        ))}
                      {sections.size > 4 && (
                        <span className="inline-flex rounded bg-gray-100 px-1.5 py-0.5 text-[10px] text-gray-500">
                          +{sections.size - 4} more
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="custom">
          <div className="text-center py-16 text-gray-400 mt-4">
            <Layers className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No custom templates yet. Create one to get started.</p>
            <Button variant="outline" className="mt-4">
              <Plus className="h-4 w-4 mr-2" />
              Create Custom Template
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
