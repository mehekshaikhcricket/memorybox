import { MapPin, Navigation } from "lucide-react";
import { Button } from "./ui/button";

const MapScreen = () => {
  const friends = [
    { id: 1, name: "Sarah", avatar: "🌸", location: "Coffee Shop", distance: "0.5 mi", color: "bg-pink-400" },
    { id: 2, name: "Alex", avatar: "🎨", location: "Art Gallery", distance: "1.2 mi", color: "bg-purple-400" },
    { id: 3, name: "Jamie", avatar: "🌟", location: "Park", distance: "2.8 mi", color: "bg-blue-400" },
  ];

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-background to-muted/30">
      <div className="sticky top-0 z-10 bg-card/95 backdrop-blur border-b border-border px-6 py-4">
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <MapPin className="text-primary animate-bounce-soft" />
          Friend Map
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          See where your friends are hanging out!
        </p>
      </div>

      <div className="flex-1 overflow-auto p-4 pb-24">
        <div className="relative w-full h-64 rounded-3xl overflow-hidden shadow-elevated mb-6 bg-gradient-to-br from-blue-100 to-purple-100">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Navigation className="w-12 h-12 text-primary mx-auto mb-2 animate-pulse" />
              <p className="text-sm font-medium text-foreground">
                Map coming soon!
              </p>
              <p className="text-xs text-muted-foreground">
                Enable location to see your friends
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-lg font-bold text-foreground mb-3">
            Friends Nearby
          </h2>
          {friends.map((friend, index) => (
            <div
              key={friend.id}
              className="bg-card rounded-3xl p-4 shadow-soft hover:shadow-elevated transition-all animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-14 h-14 rounded-full ${friend.color} flex items-center justify-center text-2xl shadow-soft`}
                >
                  {friend.avatar}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground">{friend.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    📍 {friend.location}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">
                    {friend.distance}
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="mt-1 rounded-full text-xs"
                  >
                    View
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MapScreen;
