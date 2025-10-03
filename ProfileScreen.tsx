import { Settings, Shield, HelpCircle, LogOut, Crown } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import PrivacySettings from "./PrivacySettings";
import HelpSupport from "./HelpSupport";
import { toast } from "sonner";

const ProfileScreen = () => {
  const [activeView, setActiveView] = useState<"main" | "privacy" | "help">("main");

  if (activeView === "privacy") {
    return <PrivacySettings onBack={() => setActiveView("main")} />;
  }

  if (activeView === "help") {
    return <HelpSupport onBack={() => setActiveView("main")} />;
  }
  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-background to-muted/30">
      <div className="sticky top-0 z-10 bg-card/95 backdrop-blur border-b border-border px-6 py-4">
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Settings className="text-primary animate-bounce-soft" />
          Profile
        </h1>
      </div>

      <div className="flex-1 overflow-auto p-6 pb-24">
        <div className="bg-gradient-card rounded-3xl p-6 shadow-elevated mb-6 text-center animate-slide-up">
          <div className="w-24 h-24 rounded-full bg-gradient-cute flex items-center justify-center text-4xl mx-auto mb-4 shadow-soft">
            😊
          </div>
          <h2 className="text-xl font-bold text-foreground mb-1">You!</h2>
          <p className="text-sm text-muted-foreground">@memorybox_user</p>
        </div>

        <div className="bg-card rounded-3xl p-6 shadow-soft mb-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <div className="flex items-center gap-3 mb-4">
            <Crown className="text-primary w-6 h-6" />
            <h3 className="font-bold text-foreground">Storage</h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Used</span>
              <span className="text-sm font-bold text-foreground">0 GB</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Available</span>
              <span className="text-sm font-bold bg-gradient-primary bg-clip-text text-transparent">
                ∞ Unlimited
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-muted mt-3">
              <div className="h-full w-0 rounded-full bg-gradient-primary transition-all"></div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Button
            onClick={() => setActiveView("privacy")}
            variant="outline"
            className="w-full justify-start rounded-2xl h-14 shadow-soft hover:shadow-elevated transition-all animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            <Shield className="mr-3 h-5 w-5 text-primary" />
            <span className="font-medium">Privacy Settings</span>
          </Button>

          <Button
            onClick={() => setActiveView("help")}
            variant="outline"
            className="w-full justify-start rounded-2xl h-14 shadow-soft hover:shadow-elevated transition-all animate-slide-up"
            style={{ animationDelay: "0.3s" }}
          >
            <HelpCircle className="mr-3 h-5 w-5 text-primary" />
            <span className="font-medium">Help & Support</span>
          </Button>

          <Button
            onClick={() => toast.success("Logged out successfully!")}
            variant="outline"
            className="w-full justify-start rounded-2xl h-14 shadow-soft hover:shadow-elevated transition-all animate-slide-up"
            style={{ animationDelay: "0.4s" }}
          >
            <LogOut className="mr-3 h-5 w-5 text-destructive" />
            <span className="font-medium text-destructive">Log Out</span>
          </Button>
        </div>

        <div className="mt-6 text-center text-xs text-muted-foreground">
          <p>MemoryBox v1.0.0</p>
          <p className="mt-1">Made with 💖 for Gen Z</p>
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;
