import { useEffect, useState } from "react";
import { Sparkles, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";

interface Photo {
  id: number;
  image: string;
  timestamp: string;
}

const GalleryScreen = () => {
  const [photos, setPhotos] = useState<Photo[]>([]);

  useEffect(() => {
    loadPhotos();
  }, []);

  const loadPhotos = () => {
    const stored = JSON.parse(localStorage.getItem("memorybox-photos") || "[]");
    setPhotos(stored);
  };

  const deletePhoto = (id: number) => {
    const updated = photos.filter((p) => p.id !== id);
    setPhotos(updated);
    localStorage.setItem("memorybox-photos", JSON.stringify(updated));
    toast.success("Photo deleted");
  };

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-background to-muted/30">
      <div className="sticky top-0 z-10 bg-card/95 backdrop-blur border-b border-border px-6 py-4">
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Sparkles className="text-primary animate-bounce-soft" />
          My MemoryBox
        </h1>
        <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-primary text-white text-sm font-medium shadow-soft">
          <span className="text-lg">∞</span>
          Unlimited Free Storage
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4">
        {photos.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <div className="w-32 h-32 rounded-full bg-gradient-cute flex items-center justify-center mb-6 animate-bounce-soft">
              <Sparkles className="w-16 h-16 text-white" />
            </div>
            <h2 className="text-xl font-bold mb-2">No photos yet!</h2>
            <p className="text-muted-foreground">
              Take your first photo and start building your unlimited memory
              collection 📸
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 pb-24">
            {photos.map((photo, index) => (
              <div
                key={photo.id}
                className="relative aspect-square rounded-3xl overflow-hidden shadow-soft animate-slide-up group"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <img
                  src={photo.image}
                  alt="Memory"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    onClick={() => deletePhoto(photo.id)}
                    size="icon"
                    variant="destructive"
                    className="absolute bottom-2 right-2 rounded-full"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GalleryScreen;
