import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/component/ui/card";
import { Input } from "@/component/ui/input";
import { Label } from "@/component/ui/label";
import { Button } from "@/component/ui/button";
import { Switch } from "@/component/ui/switch";
import { Separator } from "@/component/ui/seperator";
import { useToast } from "@/hooks/use-toast";
import { useTheme } from "@/hooks/useTheme";

const STORAGE_KEY = "nexapath_settings";

function loadSettings() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  return {
    platformName: "NexaPath",
    supportEmail: "support@nexapath.com",
    emailNotifications: true,
    autoApproveCourses: false,
    maintenanceMode: false,
  };
}

export default function SettingsPage() {
  const { toast } = useToast();
  const { theme, toggleTheme } = useTheme();
  const [settings, setSettings] = useState(loadSettings);

  function handleSave() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    toast({ title: "Settings saved", description: "Your changes have been applied." });
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground">Platform configuration</p>
      </div>

      {/* Appearance */}
      <Card>
        <CardHeader><CardTitle className="text-base">Appearance</CardTitle></CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Theme</p>
              <p className="text-xs text-muted-foreground">
                Currently using <span className="font-medium capitalize">{theme}</span> mode
              </p>
            </div>
            <button
              onClick={toggleTheme}
              className="flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="h-4 w-4 text-yellow-400" />
                  Light mode
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4" />
                  Dark mode
                </>
              )}
            </button>
          </div>
        </CardContent>
      </Card>

      {/* General */}
      <Card>
        <CardHeader><CardTitle className="text-base">General</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Platform Name</Label>
            <Input
              value={settings.platformName}
              onChange={(e) => setSettings((s: typeof settings) => ({ ...s, platformName: e.target.value }))}
            />
          </div>
          <div className="space-y-2">
            <Label>Support Email</Label>
            <Input
              type="email"
              value={settings.supportEmail}
              onChange={(e) => setSettings((s: typeof settings) => ({ ...s, supportEmail: e.target.value }))}
            />
          </div>
        </CardContent>
      </Card>

      {/* Preferences */}
      <Card>
        <CardHeader><CardTitle className="text-base">Preferences</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Email Notifications</p>
              <p className="text-xs text-muted-foreground">Receive admin alerts via email</p>
            </div>
            <Switch
              checked={settings.emailNotifications}
              onCheckedChange={(v) => setSettings((s: typeof settings) => ({ ...s, emailNotifications: v }))}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Auto-approve Courses</p>
              <p className="text-xs text-muted-foreground">Skip review for instructor uploads</p>
            </div>
            <Switch
              checked={settings.autoApproveCourses}
              onCheckedChange={(v) => setSettings((s: typeof settings) => ({ ...s, autoApproveCourses: v }))}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Maintenance Mode</p>
              <p className="text-xs text-muted-foreground">Disable public access temporarily</p>
            </div>
            <Switch
              checked={settings.maintenanceMode}
              onCheckedChange={(v) => setSettings((s: typeof settings) => ({ ...s, maintenanceMode: v }))}
            />
          </div>
        </CardContent>
      </Card>

      <Button onClick={handleSave}>Save Changes</Button>
    </div>
  );
}
