import { useState, useRef, useEffect } from "react";
import { Camera, Upload, FileCheck2, RefreshCw, X } from "lucide-react";

export default function IdDocumentCapture({ idType, idPreview, idFileName, onSelectId }) {
  const [cameraOpen, setCameraOpen] = useState(false);
  const [camError, setCamError] = useState("");
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setCameraOpen(false);
  };

  useEffect(() => () => stopCamera(), []);

  const openIdCamera = async () => {
    setCamError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      });
      streamRef.current = stream;
      setCameraOpen(true);
      setTimeout(() => {
        if (videoRef.current) videoRef.current.srcObject = stream;
      }, 50);
    } catch {
      setCamError("Camera unavailable. You can still upload a clear photo/scan of your ID below.");
    }
  };

  const snapIdCard = () => {
    const video = videoRef.current;
    if (!video) return;

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 800;
    canvas.height = video.videoHeight || 540;
    canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const file = new File([blob], `nin-snap-${Date.now()}.jpg`, { type: "image/jpeg" });
        onSelectId(file, URL.createObjectURL(blob));
        stopCamera();
      },
      "image/jpeg",
      0.92
    );
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const preview = file.type.startsWith("image/") ? URL.createObjectURL(file) : "";
    onSelectId(file, preview);
  };

  return (
    <fieldset className="p-5 rounded-2xl bg-slate-50 border border-dashed border-slate-300 space-y-4">
      <header>
        <strong className="block font-bold text-sm text-slate-900">
          5. Snap Live Photo OR Upload {idType}
        </strong>
        <small className="text-xs text-slate-500">
          Ensure your Full Name, Date of Birth, NIN/ID Number, and Passport Photo on the ID are clearly readable.
        </small>
      </header>

      {camError && (
        <p className="text-xs font-semibold text-red-600 bg-red-50 p-3 rounded-xl border border-red-200">
          {camError}
        </p>
      )}

      {cameraOpen ? (
        <div className="space-y-3 text-center">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full max-w-md h-64 object-cover rounded-2xl mx-auto border-2 border-[#0d3b2e] bg-black"
          />
          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={snapIdCard}
              className="px-5 py-2.5 rounded-xl bg-[#d4a843] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Camera className="w-4 h-4" /> Capture ID Photo
            </button>
            <button
              type="button"
              onClick={stopCamera}
              className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" /> Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row items-center gap-4">
          {idPreview ? (
            <img
              src={idPreview}
              alt="Nigerian ID Preview"
              className="w-32 h-20 rounded-xl object-cover border border-slate-300 shrink-0"
            />
          ) : (
            <span className="w-32 h-20 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
              <FileCheck2 className="w-7 h-7 text-slate-400" />
            </span>
          )}

          <div className="flex-1 text-center sm:text-left space-y-2.5">
            {idFileName && (
              <p className="text-xs font-bold text-emerald-700 truncate max-w-xs">
                Selected: {idFileName}
              </p>
            )}

            <div className="flex flex-wrap justify-center sm:justify-start gap-2.5">
              <button
                type="button"
                onClick={openIdCamera}
                className="px-4 py-2 rounded-xl bg-[#0d3b2e] hover:bg-[#145240] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                {idPreview ? <RefreshCw className="w-3.5 h-3.5 text-[#d4a843]" /> : <Camera className="w-3.5 h-3.5 text-[#d4a843]" />}
                {idPreview ? "Resnap ID Card" : "Snap ID with Camera"}
              </button>

              <label className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                <Upload className="w-3.5 h-3.5 text-[#0d3b2e]" />
                Upload File
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>
      )}
    </fieldset>
  );
}
