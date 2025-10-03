import { useState } from "react";
import BottomNav from "@/components/BottomNav";
import CameraScreen from "@/components/CameraScreen";
import GalleryScreen from "@/components/GalleryScreen";
import MessagesScreen from "@/components/MessagesScreen";
import MapScreen from "@/components/MapScreen";
import ProfileScreen from "@/components/ProfileScreen";

const Index = () => {
  const [activeScreen, setActiveScreen] = useState("camera");

  const renderScreen = () => {
    switch (activeScreen) {
      case "camera":
        return <CameraScreen />;
      case "gallery":
        return <GalleryScreen />;
      case "messages":
        return <MessagesScreen />;
      case "map":
        return <MapScreen />;
      case "profile":
        return <ProfileScreen />;
      default:
        return <CameraScreen />;
    }
  };

  return (
    <div className="h-screen flex flex-col max-w-md mx-auto bg-background overflow-hidden">
      <div className="flex-1 overflow-hidden">
        {renderScreen()}
      </div>
      <BottomNav activeScreen={activeScreen} onNavigate={setActiveScreen} />
    </div>
  );
};

export default Index;
