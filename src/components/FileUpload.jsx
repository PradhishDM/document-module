import React, { useRef, useState } from "react";

const formatSize = (size) => (size / 1024).toFixed(3) + " KB";

const FileUpload = () => {
  const fileInputRef = useRef(null);
  const [files, setFiles] = useState([]);

  const addFiles = (newFiles) => {
    const newFileObjects = Array.from(newFiles).map((file) => ({
      file,
      status: "pending",
    }));
    setFiles((prev) => [...prev, ...newFileObjects]);
  };

  const handleChoose = () => {
    fileInputRef.current.click();
  };

  const handleInputChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      addFiles(e.target.files);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      addFiles(e.dataTransfer.files);
      e.dataTransfer.clearData();
    }
  };

  const handleUpload = () => {
    setFiles((prev) =>
      prev.map((f) =>
        f.status === "pending" ? { ...f, status: "completed" } : f
      )
    );
  };

  const handleCancel = () => {
    setFiles([]);
    if (fileInputRef.current) fileInputRef.current.value = null;
  };

  const handleRemove = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const hasPending = files.some((f) => f.status === "pending");

  return (
    <div className="w-full max-w-7xl mt-4">
      <div className="flex gap-4 p-4 rounded-t-xl bg-gray-50">
        <button
          className="flex items-center gap-2 px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white text-base font-semibold rounded-lg shadow"
          onClick={handleChoose}
          type="button"
        >
          <span className="text-xl">+</span> Choose
        </button>
        <button
          className={`flex items-center gap-2 px-6 py-2 rounded-lg shadow text-white font-semibold text-base ${
            hasPending
              ? "bg-blue-500 hover:bg-blue-600 cursor-pointer opacity-100"
              : "bg-blue-400 opacity-60 cursor-not-allowed"
          }`}
          onClick={hasPending ? handleUpload : undefined}
          type="button"
          disabled={!hasPending}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5-5m0 0l5 5m-5-5v12"
            />
          </svg>
          Upload
        </button>
        <button
          className="flex items-center gap-2 px-6 py-2 bg-blue-300 hover:bg-blue-400 text-white text-base font-semibold rounded-lg shadow"
          type="button"
          onClick={handleCancel}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
          Cancel
        </button>

        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          onChange={handleInputChange}
          multiple
        />
      </div>

      <div
        className="border border-gray-200 bg-white rounded-b-xl p-8 min-h-[75px] flex flex-col items-start relative"
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
      >
        {!files.length && (
          <span className="text-gray-600 text-base">
            Drag and Drop files here.
          </span>
        )}

        {files.length > 0 &&
          files.map(({ file, status }, index) => (
            <div key={index} className="w-full flex flex-col gap-1 mb-4">
              <div className="flex items-center justify-between">
                <div className="font-medium text-gray-700">{file.name}</div>
                <div
                  onClick={() => handleRemove(index)}
                  className="text-red-600 hover:text-red-800 text-2xl font-bold cursor-pointer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-gray-500">{formatSize(file.size)}</div>
                <span
                  className={`inline-block px-3 py-1 rounded text-white text-sm font-medium ${
                    status === "pending" ? "bg-orange-500" : "bg-green-600"
                  }`}
                >
                  {status === "pending" ? "Pending" : "Completed"}
                </span>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default FileUpload;
