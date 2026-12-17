import { useState, useRef, useEffect } from "react";
import { Camera, RefreshCw, CheckCircle2 } from "lucide-react";

export default function LiveSelfieCapture({ photoPreview, onCapture }) {
  const [cameraActive, setCameraActive] = useState(false);
  const [camError, setCamError] = useState("");
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setCameraActive(false);
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const startCamera = async () => {
    setCamError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      setTimeout(() => {
        if (videoRef.current) videoRef.current.srcObject = stream;
      }, 50);
    } catch {
      setCamError("Camera access denied. Please allow camera permission to take a live photo.");
    }
  };

  const snapPhoto = () => {
    const video = videoRef.current;
    if (!video) return;

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const liveFile = new File([blob], `vendor-live-${Date.now()}.jpg`, { type: "image/jpeg" });
        onCapture(liveFile, URL.createObjectURL(blob));
        stopCamera();
      },
      "image/jpeg",
      0.9
    );
  };

  return (
    <fieldset className="p-5 rounded-2xl bg-slate-50 border border-dashed border-slate-300 space-y-4">
      <header>
        <strong className="block font-bold text-sm text-slate-900">
          1. Live Camera Selfie Verification (No Gallery Uploads)
        </strong>
        <small className="text-xs text-slate-500">
          Turn on your camera and snap a real-time selfie to verify your identity.
        </small>
      </header>

      {camError && (
        <p className="text-xs font-semibold text-red-600 bg-red-50 p-3 rounded-xl border border-red-200">
          {camError}
        </p>
      )}

      {cameraActive ? (
        <div className="space-y-3 text-center">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full max-w-sm h-64 object-cover rounded-2xl mx-auto border-2 border-[#0d3b2e] bg-black"
          />
          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={snapPhoto}
              className="px-5 py-2.5 rounded-xl bg-[#d4a843] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Camera className="w-4 h-4" /> Capture Live Photo
            </button>
            <button
              type="button"
              onClick={stopCamera}
              className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-bold cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row items-center gap-5">
          <span className="w-24 h-24 rounded-2xl bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
            {photoPreview ? (
              <img src={photoPreview} alt="Live Selfie" className="w-full h-full object-cover" />
            ) : (
              <Camera className="w-8 h-8 text-slate-400" />
            )}
          </span>
          <div className="text-center sm:text-left space-y-2">
            {photoPreview && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Live Photo Captured
              </span>
            )}
            <div>
              <button
                type="button"
                onClick={startCamera}
                className="px-4 py-2.5 rounded-xl bg-[#0d3b2e] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                {photoPreview ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 text-[#d4a843]" /> Retake Live Photo
                  </>
                ) : (
                  <>
                    <Camera className="w-3.5 h-3.5 text-[#d4a843]" /> Open Camera for Live Photo
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </fieldset>
  );
}
