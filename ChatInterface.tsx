import { useState, useEffect, useRef } from "react";
import { ArrowLeft, Send, Camera, Image as ImageIcon } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";

interface Message {
  id: number;
  type: "text" | "snap";
  content: string;
  sender: "me" | "them";
  timestamp: string;
  viewed?: boolean;
}

interface ChatInterfaceProps {
  friendName: string;
  friendAvatar: string;
  onBack: () => void;
}

const ChatInterface = ({ friendName, friendAvatar, onBack }: ChatInterfaceProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: "text",
      content: "Hey! How are you?",
      sender: "them",
      timestamp: new Date(Date.now() - 3600000).toISOString(),
    },
    {
      id: 2,
      type: "snap",
      content: localStorage.getItem("memorybox-photos") 
        ? JSON.parse(localStorage.getItem("memorybox-photos") || "[]")[0]?.image || ""
        : "",
      sender: "me",
      timestamp: new Date(Date.now() - 1800000).toISOString(),
      viewed: false,
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!inputMessage.trim()) return;

    const newMessage: Message = {
      id: Date.now(),
      type: "text",
      content: inputMessage,
      sender: "me",
      timestamp: new Date().toISOString(),
    };

    setMessages([...messages, newMessage]);
    setInputMessage("");
  };

  const sendSnap = () => {
    const photos = JSON.parse(localStorage.getItem("memorybox-photos") || "[]");
    if (photos.length === 0) return;

    const newMessage: Message = {
      id: Date.now(),
      type: "snap",
      content: photos[0].image,
      sender: "me",
      timestamp: new Date().toISOString(),
      viewed: false,
    };

    setMessages([...messages, newMessage]);
  };

  const viewSnap = (messageId: number) => {
    setMessages(messages.map(msg => 
      msg.id === messageId ? { ...msg, viewed: true } : msg
    ));
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-background to-muted/30">
      {/* Header */}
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
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-purple-400 flex items-center justify-center text-xl">
            {friendAvatar}
          </div>
          <div className="flex-1">
            <h2 className="font-bold text-foreground">{friendName}</h2>
            <p className="text-xs text-muted-foreground">Tap to view profile</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-3 pb-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === "me" ? "justify-end" : "justify-start"}`}
            >
              {message.type === "text" ? (
                <div
                  className={`max-w-[70%] rounded-3xl px-4 py-2 ${
                    message.sender === "me"
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border border-border"
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {formatTime(message.timestamp)}
                  </p>
                </div>
              ) : (
                <div
                  onClick={() => !message.viewed && viewSnap(message.id)}
                  className={`relative rounded-3xl overflow-hidden cursor-pointer ${
                    message.viewed ? "opacity-50" : ""
                  }`}
                  style={{ width: "150px", height: "200px" }}
                >
                  {message.content && (
                    <img
                      src={message.content}
                      alt="Snap"
                      className="w-full h-full object-cover"
                    />
                  )}
                  {!message.viewed && (
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <div className="bg-white/90 rounded-full px-3 py-1">
                        <p className="text-xs font-bold text-black">TAP TO VIEW</p>
                      </div>
                    </div>
                  )}
                  <div className="absolute bottom-2 left-2 right-2">
                    <p className="text-xs text-white drop-shadow-lg">
                      {message.viewed ? "Viewed" : "New snap"}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
          <div ref={scrollRef} />
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="sticky bottom-0 bg-card border-t-2 border-primary/20 p-4 shadow-elevated">
        <div className="flex items-center gap-3">
          <Button
            onClick={sendSnap}
            size="icon"
            variant="outline"
            className="rounded-full shrink-0 hover:bg-primary/10"
          >
            <Camera className="h-5 w-5" />
          </Button>
          <Button
            size="icon"
            variant="outline"
            className="rounded-full shrink-0 hover:bg-primary/10"
          >
            <ImageIcon className="h-5 w-5" />
          </Button>
          <Input
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Send a message..."
            className="flex-1 rounded-full h-12 text-base px-5 bg-input border-2 border-border focus:border-primary focus-visible:ring-2 focus-visible:ring-primary"
            autoComplete="off"
          />
          <Button
            onClick={sendMessage}
            size="icon"
            className="rounded-full shrink-0 bg-primary hover:bg-primary/90 h-12 w-12"
            disabled={!inputMessage.trim()}
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
