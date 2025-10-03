import { ArrowLeft, HelpCircle, Mail, MessageCircle, FileText, Bug } from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";

interface HelpSupportProps {
  onBack: () => void;
}

const HelpSupport = ({ onBack }: HelpSupportProps) => {
  const helpOptions = [
    {
      icon: <HelpCircle className="h-5 w-5" />,
      title: "FAQ",
      description: "Find answers to common questions",
      action: () => toast.info("Opening FAQ..."),
    },
    {
      icon: <Mail className="h-5 w-5" />,
      title: "Contact Support",
      description: "Send us an email",
      action: () => toast.info("Opening email client..."),
    },
    {
      icon: <MessageCircle className="h-5 w-5" />,
      title: "Live Chat",
      description: "Chat with our support team",
      action: () => toast.info("Starting live chat..."),
    },
    {
      icon: <FileText className="h-5 w-5" />,
      title: "Terms & Privacy",
      description: "Read our policies",
      action: () => toast.info("Opening terms..."),
    },
    {
      icon: <Bug className="h-5 w-5" />,
      title: "Report a Bug",
      description: "Help us improve the app",
      action: () => toast.info("Opening bug report..."),
    },
  ];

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
            <h2 className="font-bold text-foreground text-xl">Help & Support</h2>
            <p className="text-xs text-muted-foreground">We're here to help!</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 pb-24">
        <div className="space-y-3">
          {helpOptions.map((option, index) => (
            <div
              key={option.title}
              onClick={option.action}
              className="bg-card rounded-3xl p-4 shadow-soft hover:shadow-elevated transition-all cursor-pointer animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  {option.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground">{option.title}</h3>
                  <p className="text-sm text-muted-foreground">{option.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-gradient-card rounded-3xl p-6 text-center shadow-soft">
          <div className="text-4xl mb-3">💬</div>
          <h3 className="font-bold text-foreground mb-2">Need Quick Help?</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Most questions are answered in our FAQ section
          </p>
          <Button className="rounded-full bg-gradient-primary">
            View FAQ
          </Button>
        </div>

        <div className="mt-6 text-center text-xs text-muted-foreground">
          <p>Response time: Usually within 24 hours</p>
          <p className="mt-1">Available: Mon-Fri, 9AM-5PM EST</p>
        </div>
      </div>
    </div>
  );
};

export default HelpSupport;
