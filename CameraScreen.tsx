import { useEffect, useRef, useState } from "react";
import { Camera, RotateCw, Sparkles, Download, AlertCircle, Zap, ZapOff } from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { getAllFilters, getFilterById } from "@/lib/filters";
import { getAllOverlays, getOverlayById } from "@/lib/overlays";
import * as faceapi from "@vladmandic/face-api";

const CameraScreen = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [facingMode, setFacingMode] = useState<"user" | "environment">("user");
  const [activeFilter, setActiveFilter] = useState<string>("none");
  const [activeOverlay, setActiveOverlay] = useState<string>("none");
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [filterCategory, setFilterCategory] = useState<"all" | "beauty" | "color" | "artistic">("all");
  const [flashEnabled, setFlashEnabled] = useState(false);
  const [faceDetections, setFaceDetections] = useState<any>(null);
  const lastDetectionTimeRef = useRef<number>(0);

  const allFilters = getAllFilters();
  const allOverlays = getAllOverlays();

  useEffect(() => {
    loadFaceDetectionModels();
    startCamera();
    return () => {
      stopCamera();
    };
  }, [facingMode]);

  const loadFaceDetectionModels = async () => {
    try {
      const MODEL_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model/';
      await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
      await faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL);
      console.log('Face detection models loaded');
    } catch (error) {
      console.error('Error loading face detection models:', error);
    }
  };

  useEffect(() => {
    if (isVideoReady && stream) {
      const renderFrame = async () => {
        const now = Date.now();
        // Throttle face detection to every 150ms
        if (now - lastDetectionTimeRef.current > 150) {
          lastDetectionTimeRef.current = now;
          await detectFaces();
        }
        applyFilter();
        animationFrameRef.current = requestAnimationFrame(renderFrame);
      };
      renderFrame();
      
      return () => {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
      };
    }
  }, [isVideoReady, stream, activeFilter, activeOverlay]);

  const detectFaces = async () => {
    const video = videoRef.current;
    if (!video || !isVideoReady) return;

    try {
      const detections = await faceapi
        .detectSingleFace(video, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks();
      
      if (detections) {
        setFaceDetections(detections);
      }
    } catch (error) {
      // Silently handle detection errors
    }
  };

  const startCamera = async () => {
    try {
      setCameraError(null);
      setIsVideoReady(false);
      
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Camera API not supported");
      }

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false,
      });
      
      setStream(mediaStream);
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current?.play().then(() => {
            setIsVideoReady(true);
            toast.success("📸 Camera ready!");
          }).catch(err => {
            console.error("Video play error:", err);
            setCameraError("Failed to start video");
          });
        };
      }
    } catch (error: any) {
      const errorMessage = error.name === "NotAllowedError" 
        ? "Camera access denied. Please enable camera permissions in your browser settings."
        : error.name === "NotFoundError"
        ? "No camera found. Please connect a camera."
        : "Camera not available. This feature works best on mobile devices or as a native app.";
      
      setCameraError(errorMessage);
      toast.error(errorMessage);
      console.error("Camera error:", error);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }
  };

  const applyFilter = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const overlayCanvas = overlayCanvasRef.current;
    if (!video || !canvas || !isVideoReady) return;
    if (video.videoWidth === 0 || video.videoHeight === 0) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    // Only resize canvas if dimensions changed
    if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
    }

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Apply filter (optimized)
    const filter = getFilterById(activeFilter);
    if (filter && filter.id !== "none") {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const filteredData = filter.apply(imageData);
      ctx.putImageData(filteredData, 0, 0);
    }

    // Apply overlay with face detection
    if (overlayCanvas && activeOverlay !== "none" && faceDetections) {
      const overlay = getOverlayById(activeOverlay);
      if (overlay && overlay.svg) {
        const overlayCtx = overlayCanvas.getContext("2d");
        if (overlayCtx) {
          overlayCanvas.width = canvas.width;
          overlayCanvas.height = canvas.height;
          overlayCtx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);

          const detection = faceDetections;
          const box = detection.detection.box;
          const landmarks = detection.landmarks;

          const img = new Image();
          const svgBlob = new Blob([overlay.svg], { type: "image/svg+xml" });
          const url = URL.createObjectURL(svgBlob);
          
          img.onload = () => {
            // Position based on face detection
            const faceWidth = box.width;
            const overlayWidth = faceWidth * 1.5;
            const overlayHeight = overlayWidth * 0.5;
            
            // Position at the top of the detected face
            const x = box.x + (box.width / 2) - (overlayWidth / 2);
            const y = box.y - overlayHeight * 0.5;
            
            overlayCtx.drawImage(img, x, y, overlayWidth, overlayHeight);
            URL.revokeObjectURL(url);
          };
          img.src = url;
        }
      }
    }
  };

  const capturePhoto = () => {
    const canvas = canvasRef.current;
    const overlayCanvas = overlayCanvasRef.current;
    if (!canvas || !isVideoReady) {
      toast.error("Camera not ready yet!");
      return;
    }

    // Create a combined canvas with filter and overlay
    const combinedCanvas = document.createElement("canvas");
    combinedCanvas.width = canvas.width;
    combinedCanvas.height = canvas.height;
    const ctx = combinedCanvas.getContext("2d");
    if (!ctx) return;

    // If front camera, flip the image horizontally for natural photo
    if (facingMode === "user") {
      ctx.translate(combinedCanvas.width, 0);
      ctx.scale(-1, 1);
    }

    // Draw filtered image
    ctx.drawImage(canvas, 0, 0);

    // Draw overlay if present
    if (overlayCanvas && activeOverlay !== "none") {
      ctx.drawImage(overlayCanvas, 0, 0);
    }

    const image = combinedCanvas.toDataURL("image/png");
    setCapturedImage(image);
    
    // Save to localStorage (simulating gallery storage)
    const photos = JSON.parse(localStorage.getItem("memorybox-photos") || "[]");
    photos.unshift({ id: Date.now(), image, timestamp: new Date().toISOString() });
    localStorage.setItem("memorybox-photos", JSON.stringify(photos));
    
    toast.success("📸 Photo saved to gallery!");
  };

  const downloadPhoto = () => {
    if (!capturedImage) return;
    const link = document.createElement("a");
    link.href = capturedImage;
    link.download = `memorybox-${Date.now()}.png`;
    link.click();
    toast.success("Photo downloaded!");
  };

  const retakePhoto = () => {
    setCapturedImage(null);
  };

  const switchCamera = () => {
    setFacingMode((prev) => (prev === "user" ? "environment" : "user"));
    toast.info("Switching camera...");
  };

  const toggleFlash = async () => {
    if (!stream) return;
    
    const track = stream.getVideoTracks()[0];
    const capabilities = track.getCapabilities() as any;
    
    if (capabilities.torch) {
      try {
        await track.applyConstraints({
          advanced: [{ torch: !flashEnabled } as any]
        });
        setFlashEnabled(!flashEnabled);
        toast.success(flashEnabled ? "Flash off" : "Flash on");
      } catch (error) {
        toast.error("Flash not available on this camera");
      }
    } else {
      toast.error("Flash not supported on this device");
    }
  };

  if (capturedImage) {
    return (
      <div className="h-full flex flex-col bg-background">
        <div className="flex-1 relative">
          <img
            src={capturedImage}
            alt="Captured"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-6 bg-card border-t border-border">
          <div className="flex gap-3 justify-center">
            <Button
              onClick={retakePhoto}
              variant="outline"
              size="lg"
              className="flex-1 rounded-full"
            >
              Retake
            </Button>
            <Button
              onClick={downloadPhoto}
              size="lg"
              className="flex-1 rounded-full bg-gradient-primary"
            >
              <Download className="mr-2 h-4 w-4" />
              Save
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (cameraError) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-gradient-to-b from-background to-muted/30 p-8 text-center">
        <div className="w-24 h-24 rounded-full bg-destructive/10 flex items-center justify-center mb-6">
          <AlertCircle className="w-12 h-12 text-destructive" />
        </div>
        <h2 className="text-xl font-bold mb-2">Camera Not Available</h2>
        <p className="text-muted-foreground mb-6">{cameraError}</p>
        <div className="bg-card rounded-3xl p-6 shadow-soft max-w-md">
          <h3 className="font-bold mb-3">💡 For the best experience:</h3>
          <ul className="text-sm text-muted-foreground space-y-2 text-left">
            <li>• Use a physical mobile device</li>
            <li>• Build as a native app with Capacitor</li>
            <li>• Enable camera permissions in browser settings</li>
          </ul>
        </div>
        <Button
          onClick={startCamera}
          className="mt-6 rounded-full bg-gradient-primary"
        >
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-background">
      <div className="flex-1 relative overflow-hidden bg-black">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="hidden"
        />
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ transform: facingMode === "user" ? "scaleX(-1)" : "scaleX(1)" }}
        />
        <canvas
          ref={overlayCanvasRef}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          style={{ transform: facingMode === "user" ? "scaleX(-1)" : "scaleX(1)" }}
        />
        
        {!isVideoReady && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted/50 backdrop-blur">
            <div className="text-center">
              <Sparkles className="w-12 h-12 text-primary mx-auto mb-3 animate-pulse-glow" />
              <p className="text-foreground font-medium">Loading camera...</p>
            </div>
          </div>
        )}
        
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
          <Button
            onClick={switchCamera}
            size="icon"
            variant="outline"
            className="rounded-full bg-white/90 backdrop-blur"
          >
            <RotateCw className="h-5 w-5" />
          </Button>
          <Button
            onClick={toggleFlash}
            size="icon"
            variant="outline"
            className={`rounded-full ${flashEnabled ? 'bg-yellow-400' : 'bg-white/90'} backdrop-blur`}
          >
            {flashEnabled ? <Zap className="h-5 w-5" /> : <ZapOff className="h-5 w-5" />}
          </Button>
        </div>

        <div className="absolute bottom-4 left-0 right-0 z-10 space-y-3">
          {/* Filter Categories */}
          <div className="flex gap-2 justify-center px-4">
            {["all", "beauty", "color", "artistic"].map((category) => (
              <button
                key={category}
                onClick={() => setFilterCategory(category as any)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  filterCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-white/80 backdrop-blur hover:bg-white"
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          {/* Filters */}
          <div className="flex gap-2 justify-center px-4 overflow-x-auto pb-2">
            {allFilters
              .filter((f) => filterCategory === "all" || f.category === filterCategory)
              .map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`flex flex-col items-center gap-1 px-4 py-2 rounded-full transition-all shrink-0 ${
                    activeFilter === filter.id
                      ? "bg-primary text-primary-foreground shadow-elevated scale-110"
                      : "bg-white/90 backdrop-blur hover:bg-white"
                  }`}
                >
                  <span className="text-xl">{filter.emoji}</span>
                  <span className="text-xs font-medium whitespace-nowrap">
                    {filter.label}
                  </span>
                </button>
              ))}
          </div>

          {/* Overlays */}
          <div className="flex gap-2 justify-center px-4 overflow-x-auto pb-2">
            {allOverlays.map((overlay) => (
              <button
                key={overlay.id}
                onClick={() => setActiveOverlay(overlay.id)}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-full transition-all shrink-0 ${
                  activeOverlay === overlay.id
                    ? "bg-secondary text-secondary-foreground shadow-elevated scale-110"
                    : "bg-white/90 backdrop-blur hover:bg-white"
                }`}
              >
                <span className="text-xl">{overlay.emoji}</span>
                <span className="text-xs font-medium whitespace-nowrap">
                  {overlay.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6 bg-card border-t border-border">
        <div className="flex items-center justify-center">
          <Button
            onClick={capturePhoto}
            size="lg"
            className="w-20 h-20 rounded-full bg-primary hover:bg-primary/90 shadow-elevated animate-pulse-glow"
          >
            <Camera className="h-8 w-8" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CameraScreen;
