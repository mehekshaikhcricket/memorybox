import { Heart, Smile } from "lucide-react";
import { useState } from "react";
import ChatInterface from "./ChatInterface";

const MessagesScreen = () => {
  const [selectedChat, setSelectedChat] = useState<{ name: string; avatar: string } | null>(null);
  const chats = [
    {
      id: 1,
      name: "Sarah ✨",
      avatar: "🌸",
      lastMessage: "Omg that photo is so cute!!",
      time: "2m",
      color: "from-pink-300 to-pink-400",
    },
    {
      id: 2,
      name: "Alex 🎨",
      avatar: "🎨",
      lastMessage: "Wanna hang out later?",
      time: "15m",
      color: "from-purple-300 to-purple-400",
    },
    {
      id: 3,
      name: "Jamie 🌟",
      avatar: "🌟",
      lastMessage: "Love your new filter!",
      time: "1h",
      color: "from-blue-300 to-blue-400",
    },
    {
      id: 4,
      name: "Taylor 🎵",
      avatar: "🎵",
      lastMessage: "Check out my story 👀",
      time: "3h",
      color: "from-yellow-300 to-yellow-400",
    },
  ];

  if (selectedChat) {
    return (
      <ChatInterface
        friendName={selectedChat.name}
        friendAvatar={selectedChat.avatar}
        onBack={() => setSelectedChat(null)}
      />
    );
  }

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-background to-muted/30">
      <div className="sticky top-0 z-10 bg-card/95 backdrop-blur border-b border-border px-6 py-4">
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Heart className="text-secondary animate-pulse" />
          Messages
        </h1>
      </div>

      <div className="flex-1 overflow-auto p-4 pb-24">
        <div className="space-y-3">
          {chats.map((chat, index) => (
            <div
              key={chat.id}
              onClick={() => setSelectedChat({ name: chat.name, avatar: chat.avatar })}
              className="bg-card rounded-3xl p-4 shadow-soft hover:shadow-elevated transition-all cursor-pointer animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-14 h-14 rounded-full bg-gradient-to-br ${chat.color} flex items-center justify-center text-2xl shadow-soft`}
                >
                  {chat.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-foreground">{chat.name}</h3>
                    <span className="text-xs text-muted-foreground">
                      {chat.time}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">
                    {chat.lastMessage}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted text-muted-foreground text-sm">
            <Smile className="w-4 h-4" />
            All caught up!
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagesScreen;
