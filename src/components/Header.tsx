import React, { useState, useEffect } from "react";

const defaultHeader = {
  left: "Valuefy",
  right: "Portfolio Valuation\nQ1 2024\nUSD",
  logo: ""
};

export default function Header({ editable = false, storageKey = "slideHeader" }) {
  const [header, setHeader] = useState(defaultHeader);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        setHeader(JSON.parse(saved));
      } else {
        setHeader(defaultHeader);
        localStorage.setItem(storageKey, JSON.stringify(defaultHeader));
      }
    }
  }, [storageKey]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(storageKey, JSON.stringify(header));
    }
  }, [header, storageKey]);

  return (
    <>
      <div
        className={`w-full flex justify-between items-center px-8 py-2 border-b bg-white ${editable ? "cursor-pointer" : ""}`}
        style={{ minHeight: 60 }}
        onClick={() => editable && setIsModalOpen(true)}
      >
        <div className="flex items-center">
          {header.logo && (
            <img
              src={header.logo}
              alt="Logo"
              className="h-8 w-auto mr-2"
              style={{ maxHeight: 32, maxWidth: 64, objectFit: "contain" }}
              onClick={e => e.stopPropagation()}
            />
          )}
          <span className="text-xs font-semibold" style={{ fontSize: "10px" }}>{header.left}</span>
        </div>
        <div className="text-right whitespace-pre-line text-gray-500 text-xs" style={{ fontSize: "10px" }}>{header.right}</div>
      </div>
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-lg">
            <h2 className="text-xl font-bold mb-4">Edit Header</h2>
            <div className="flex flex-col gap-4">
              <label className="text-xs font-semibold">Logo</label>
              <input
                type="file"
                accept="image/*"
                className="border p-2 rounded"
                onChange={async (e) => {
                  const files = e.target.files;
                  if (!files || files.length === 0) return;
                  const file = files[0];
                  if (file.size > 100 * 1024) { // 100KB limit
                    alert("Please upload a logo smaller than 100KB.");
                    return;
                  }

                  // Resize image to max 100x100px
                  const img = new window.Image();
                  const reader = new FileReader();
                  reader.onload = (event) => {
                    img.onload = () => {
                      const canvas = document.createElement("canvas");
                      const maxDim = 100;
                      let width = img.width;
                      let height = img.height;
                      if (width > height) {
                        if (width > maxDim) {
                          height *= maxDim / width;
                          width = maxDim;
                        }
                      } else {
                        if (height > maxDim) {
                          width *= maxDim / height;
                          height = maxDim;
                        }
                      }
                      canvas.width = width;
                      canvas.height = height;
                      const ctx = canvas.getContext("2d");
                      ctx.drawImage(img, 0, 0, width, height);
                      const dataUrl = canvas.toDataURL("image/png", 0.7); // compress
                      setHeader((prev) => ({ ...prev, logo: dataUrl }));
                    };
                    img.src = event.target.result as string;
                  };
                  reader.readAsDataURL(file);
                }}
              />
              {header.logo && (
                <img
                  src={header.logo}
                  alt="Logo Preview"
                  className="h-12 w-auto mt-2"
                  style={{ maxHeight: 48, maxWidth: 96, objectFit: "contain" }}
                />
              )}
              <input
                className="border p-2 rounded"
                placeholder="Header Left"
                value={header.left}
                onChange={e => setHeader({ ...header, left: e.target.value })}
              />
              <textarea
                className="border p-2 rounded"
                placeholder="Header Right"
                value={header.right}
                onChange={e => setHeader({ ...header, right: e.target.value })}
              />
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button
                className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
                onClick={() => setIsModalOpen(false)}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}