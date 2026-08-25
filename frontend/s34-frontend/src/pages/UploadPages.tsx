import { useState } from "react";
 
function UploadPage({ onAnalyze }: { onAnalyze: (image: File) => void })  {
     
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [uploadStatus, setUploadStatus] = useState<"idle" | "ready">("idle");
  return (
    <main className="min-h-screen bg-[#0B0F12] text-white p-8">
      <div className="max-w-6xl mx-auto">

        {/* Page Header */}
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.2em] text-gray-500">
            Disaster Intelligence
          </p>

          <h1 className="mt-2 text-4xl font-bold">
            Upload Disaster Imagery
          </h1>

          <p className="mt-3 max-w-2xl text-gray-400">
            Upload satellite, drone, or field imagery to begin
            AI-powered damage assessment.
          </p>
        </div>

        {/* Upload Card */}
        <section className="rounded-xl border border-gray-800 bg-[#11100F] p-8">
          <div className="min-h-[320px] rounded-lg border-2 border-dashed border-gray-700 flex flex-col items-center justify-center text-center"
          onDragOver={(event) => {
    event.preventDefault();
  }}
          onDrop={(event) => {
  event.preventDefault();

  const file = event.dataTransfer.files[0];

  if (!file) {
    return;
  }

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  if (!allowedTypes.includes(file.type)) {
    alert("Please select a JPG, PNG, or WEBP image.");
    return;
  }

  setSelectedImage(file);
  setUploadStatus("ready");
  


}}>

            <div className="mb-5 text-5xl">
              ↑
            </div>

            <h2 className="text-xl font-semibold">
              Drop disaster imagery here
            </h2>

            <p className="mt-2 text-gray-500">
              or choose an image from your device
            </p>

            <label className="mt-6 cursor-pointer rounded-lg bg-[#F97316] px-6 py-3 font-semibold text-white transition hover:bg-orange-600">
  Choose Image

  <input
    type="file"
    accept="image/png,image/jpeg,image/webp"
    className="hidden"
    onChange={(event) => {
  const file = event.target.files?.[0] ?? null;
  if (!file) {
    return;
  }

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  if (!allowedTypes.includes(file.type)) {
    alert("Please select a JPG, PNG, or WEBP image.");
    return;
  }
  setSelectedImage(file);
}}
  />
</label>
        {selectedImage && (
  <img
    src={URL.createObjectURL(selectedImage)}
    alt="Selected disaster imagery"
    className="mt-6 max-h-64 rounded-lg object-contain"
  />
)}
        {selectedImage && (
  <p className="mt-3 text-sm text-gray-400">
    Selected: {selectedImage.name}
  </p>
)}
   {uploadStatus === "ready" && (
  <p className="mt-4 text-sm font-medium text-green-400">
    Image ready for analysis
  </p>
)}
        {selectedImage && (
  <button
    onClick={() => {
  if (selectedImage) {
    onAnalyze(selectedImage);
  }
}}
    className="mt-6 rounded-lg bg-[#F97316] px-8 py-3 font-semibold text-white transition hover:bg-orange-600"
  >
    Analyze Image
  </button>
)}

            <p className="mt-4 text-xs text-gray-600">
              Supported formats: JPG, PNG, WEBP
            </p>

          </div>
        </section>

      </div>
    </main>
  );
}

export default UploadPage;