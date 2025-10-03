import { useState } from "react";
import { ArrowLeft, Eye, EyeOff, MapPin, MessageSquare, Users } from "lucide-react";
import { Button } from "./ui/button";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { toast } from "sonner";

interface PrivacySettingsProps {
  onBack: () => void;
}

const PrivacySettings = ({ onBack }: PrivacySettingsProps) => {
  const [settings, setSettings] = useState({
    showLocation: true,
    allowMessages: true,
    publicProfile: false,
    showStories: true,
    allowFriendRequests: true,
    shareActivity: false,
  });

  const updateSetting = (key: keyof typeof settings) => {
    setSettings(prev => {
      const newValue = !prev[key];
      toast.success(`${key.replace(/([A-Z])/g, ' $1').trim()} ${newValue ? 'enabled' : 'disabled'}`);
      return { ...prev, [key]: newValue };
    });
  };

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-background to-muted/30">
      <div className="sticky top-0 z-10 bg-card/95 backdrop-blur border-b border-border px-4 py-3">
        <div className="flex items-center gap-3">
          <Button
            onClick={onBack}
            size="icon"
            variant="ghost"
            className="rounded-full"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h2 className="font-bold text-foreground text-xl">Privacy Settings</h2>
            <p className="text-xs text-muted-foreground">Control who can see your content</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 pb-24">
        <div className="space-y-4">
          <div className="bg-card rounded-3xl p-4 shadow-soft">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-primary" />
                <div>
                  <Label className="font-medium">Show Location</Label>
                  <p className="text-xs text-muted-foreground">Let friends see where you are</p>
                </div>
              </div>
              <Switch
                checked={settings.showLocation}
                onCheckedChange={() => updateSetting('showLocation')}
              />
            </div>
          </div>

          <div className="bg-card rounded-3xl p-4 shadow-soft">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MessageSquare className="h-5 w-5 text-primary" />
                <div>
                  <Label className="font-medium">Allow Messages</Label>
                  <p className="text-xs text-muted-foreground">Receive messages from friends</p>
                </div>
              </div>
              <Switch
                checked={settings.allowMessages}
                onCheckedChange={() => updateSetting('allowMessages')}
              />
            </div>
          </div>

          <div className="bg-card rounded-3xl p-4 shadow-soft">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Eye className="h-5 w-5 text-primary" />
                <div>
                  <Label className="font-medium">Public Profile</Label>
                  <p className="text-xs text-muted-foreground">Anyone can view your profile</p>
                </div>
              </div>
              <Switch
                checked={settings.publicProfile}
                onCheckedChange={() => updateSetting('publicProfile')}
              />
            </div>
          </div>

          <div className="bg-card rounded-3xl p-4 shadow-soft">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <EyeOff className="h-5 w-5 text-primary" />
                <div>
                  <Label className="font-medium">Show Stories</Label>
                  <p className="text-xs text-muted-foreground">Let everyone see your stories</p>
                </div>
              </div>
              <Switch
                checked={settings.showStories}
                onCheckedChange={() => updateSetting('showStories')}
              />
            </div>
          </div>

          <div className="bg-card rounded-3xl p-4 shadow-soft">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-primary" />
                <div>
                  <Label className="font-medium">Friend Requests</Label>
                  <p className="text-xs text-muted-foreground">Accept new friend requests</p>
                </div>
              </div>
              <Switch
                checked={settings.allowFriendRequests}
                onCheckedChange={() => updateSetting('allowFriendRequests')}
              />
            </div>
          </div>

          <div className="bg-card rounded-3xl p-4 shadow-soft">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Eye className="h-5 w-5 text-primary" />
                <div>
                  <Label className="font-medium">Share Activity</Label>
                  <p className="text-xs text-muted-foreground">Share when you're active</p>
                </div>
              </div>
              <Switch
                checked={settings.shareActivity}
                onCheckedChange={() => updateSetting('shareActivity')}
              />
            </div>
          </div>
        </div>

        <div className="mt-6 bg-muted/50 rounded-3xl p-4">
          <p className="text-xs text-muted-foreground text-center">
            💡 These settings help protect your privacy and control what others can see
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacySettings;
