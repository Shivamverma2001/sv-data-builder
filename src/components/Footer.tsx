import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPencilAlt } from '@fortawesome/free-solid-svg-icons';

const defaultFooter = {
  left: "Confidential - For Internal Use Only",
  right: "Page {page} of {total}"
};

export default function Footer({
  editable = false,
  currentPage = 1,
  totalPages = 1,
  storageKey = "slideFooter",
  slideName = "Slide Name"
}) {
  const [footer, setFooter] = useState(defaultFooter);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Load from localStorage or set default on first load
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        setFooter(JSON.parse(saved));
      } else {
        // Set default data on first load
        setFooter(defaultFooter);
        localStorage.setItem(storageKey, JSON.stringify(defaultFooter));
      }
    }
  }, [storageKey]);

  // Save to localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(storageKey, JSON.stringify(footer));
    }
  }, [footer, storageKey]);

  return (
    <>
      <div
        className={`w-full flex justify-between items-center px-8 py-2 border-t bg-white ${editable ? "cursor-pointer" : ""}`}
        style={{ minHeight: 40 }}
        onClick={() => editable && setIsModalOpen(true)}
      >
        <div className="text-xs text-gray-700">
          {(footer.left && footer.left !== "Confidential - For Internal Use Only") ? footer.left : slideName}
        </div>
        <div className="text-xs text-gray-500">
          {footer.right
            .replace("{page}", String(currentPage))
            .replace("{total}", String(totalPages))}
        </div>
      </div>
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-lg">
            <h2 className="text-xl font-bold mb-4">Edit Footer</h2>
            <div className="flex flex-col gap-4">
              <input
                className="border p-2 rounded"
                placeholder="Footer Left"
                value={footer.left}
                onChange={e => setFooter({ ...footer, left: e.target.value })}
              />
              <input
                className="border p-2 rounded"
                placeholder="Footer Right"
                value={footer.right}
                onChange={e => setFooter({ ...footer, right: e.target.value })}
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
