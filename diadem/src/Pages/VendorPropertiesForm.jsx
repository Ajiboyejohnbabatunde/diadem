import { useState } from "react";
import { NIGERIAN_STATES } from "../data/mockData";
import { apiRequest } from "../Services/api";
import PropertyPhotoPicker from "../Components/PropertyPhotoPicker";

export default function VendorPropertiesForm({ kycStatus, onPublish }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [newProp, setNewProp] = useState({
    title: "",
    category: "House",
    listingType: "Sale",
    state: "Lagos",
    location: "",
    price: "",
    beds: "4",
    baths: "4",
    sqm: "",
    titleDoc: "C of O",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!imageFile) {
      setError("Please select a photo of the property before publishing.");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("image", imageFile);
      formData.append("title", newProp.title);
      formData.append("category", newProp.category);
      formData.append("listingType", newProp.listingType);
      formData.append("state", newProp.state);
      formData.append("location", `${newProp.location}, ${newProp.state}`);
      formData.append("price", newProp.price);
      formData.append("beds", newProp.category === "House" ? newProp.beds : 0);
      formData.append("baths", newProp.category === "House" ? newProp.baths : 0);
      formData.append("sqm", newProp.sqm || 500);
      formData.append("titleDoc", newProp.titleDoc);

      const saved = await apiRequest("/properties", {
        method: "POST",
        body: formData,
      });

      onPublish({
        ...saved,
        id: saved._id || Date.now(),
        vendorName: "Verified Nigerian Vendor",
        vendorVerified: kycStatus === "verified",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
      <h2 className="text-xl font-extrabold text-[#0d3b2e] mb-1">
        List a Nigerian House or Land
      </h2>
      <p className="text-sm text-slate-500 mb-6">
        Upload real property photos to Cloudinary and publish in Naira (₦).
      </p>

      {error && (
        <p className="mb-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <PropertyPhotoPicker
          imageFile={imageFile}
          imagePreview={imagePreview}
          onSelect={(file, preview) => {
            setImageFile(file);
            setImagePreview(preview);
          }}
        />

        <label className="block">
          <span className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
            Property Title
          </span>
          <input
            type="text"
            required
            placeholder="e.g. 4 Bedroom Semi-Detached Duplex with BQ"
            value={newProp.title}
            onChange={(e) => setNewProp({ ...newProp, title: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm"
          />
        </label>

        <fieldset className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <label className="block">
            <span className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
              Category
            </span>
            <select
              value={newProp.category}
              onChange={(e) => setNewProp({ ...newProp, category: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white"
            >
              <option value="House">House</option>
              <option value="Land">Land</option>
            </select>
          </label>

          <label className="block">
            <span className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
              Purpose
            </span>
            <select
              value={newProp.listingType}
              onChange={(e) => setNewProp({ ...newProp, listingType: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white"
            >
              <option value="Sale">For Sale</option>
              <option value="Rent">For Rent</option>
            </select>
          </label>

          <label className="block">
            <span className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
              Nigerian State
            </span>
            <select
              value={newProp.state}
              onChange={(e) => setNewProp({ ...newProp, state: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white"
            >
              {NIGERIAN_STATES.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </label>
        </fieldset>

        {newProp.category === "House" && (
          <fieldset className="grid grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                Bedrooms
              </span>
              <input
                type="number"
                min="1"
                value={newProp.beds}
                onChange={(e) => setNewProp({ ...newProp, beds: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm"
              />
            </label>
            <label className="block">
              <span className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                Bathrooms
              </span>
              <input
                type="number"
                min="1"
                value={newProp.baths}
                onChange={(e) => setNewProp({ ...newProp, baths: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm"
              />
            </label>
          </fieldset>
        )}

        <fieldset className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
              Area / Neighborhood
            </span>
            <input
              type="text"
              required
              placeholder="e.g. Lekki Phase 1 or Maitama"
              value={newProp.location}
              onChange={(e) => setNewProp({ ...newProp, location: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm"
            />
          </label>
          <label className="block">
            <span className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
              Price in Naira (₦)
            </span>
            <input
              type="number"
              required
              placeholder="e.g. 120000000"
              value={newProp.price}
              onChange={(e) => setNewProp({ ...newProp, price: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm"
            />
          </label>
        </fieldset>

        <fieldset className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
              Size (sqm)
            </span>
            <input
              type="number"
              required
              placeholder="e.g. 600"
              value={newProp.sqm}
              onChange={(e) => setNewProp({ ...newProp, sqm: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm"
            />
          </label>
          <label className="block">
            <span className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
              Title Document
            </span>
            <select
              value={newProp.titleDoc}
              onChange={(e) => setNewProp({ ...newProp, titleDoc: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white"
            >
              <option value="C of O">Certificate of Occupancy (C of O)</option>
              <option value="R of O">Right of Occupancy (R of O)</option>
              <option value="Governor's Consent">Governor&apos;s Consent</option>
              <option value="Deed of Assignment">Deed of Assignment</option>
              <option value="Excision & Gazette">Excision &amp; Gazette</option>
            </select>
          </label>
        </fieldset>

        <button
          type="submit"
          disabled={loading}
          className="px-7 py-3.5 rounded-xl bg-[#0d3b2e] hover:bg-[#145240] text-white font-bold text-sm shadow-md transition cursor-pointer"
        >
          {loading ? "Uploading Photo & Publishing..." : "Publish Property Listing"}
        </button>
      </form>
    </section>
  );
}
