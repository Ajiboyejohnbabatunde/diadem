import { ImagePlus, CheckCircle2 } from "lucide-react";

export default function PropertyPhotoPicker({ imageFile, imagePreview, onSelect }) {
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onSelect(file, URL.createObjectURL(file));
  };

  return (
    <fieldset className="p-5 rounded-2xl bg-slate-50 border border-dashed border-slate-300 flex flex-col sm:flex-row items-center gap-5">
      <span className="w-28 h-24 rounded-2xl bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
        {imagePreview ? (
          <img
            src={imagePreview}
            alt="Property Preview"
            className="w-full h-full object-cover"
          />
        ) : (
          <ImagePlus className="w-8 h-8 text-slate-400" />
        )}
      </span>

      <span className="text-center sm:text-left flex-1 space-y-2">
        <strong className="block font-bold text-sm text-slate-900">
          Property Cover Photo (Cloudinary Cloud Upload)
        </strong>
        <small className="block text-xs text-slate-500">
          Upload a clear photo of the Nigerian house or land (JPG, PNG, or WEBP).
        </small>

        {imageFile && (
          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            {imageFile.name}
          </span>
        )}

        <div>
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0d3b2e] hover:bg-[#145240] text-white text-xs font-semibold cursor-pointer transition">
            <ImagePlus className="w-3.5 h-3.5 text-[#d4a843]" />
            {imageFile ? "Change Property Photo" : "Select Property Photo"}
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        </div>
      </span>
    </fieldset>
  );
}
