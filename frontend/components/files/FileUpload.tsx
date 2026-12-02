
"use client";

import { useRef, useState } from "react";

interface FileUploadProps {
  onUpload: (files: File[]) => void;
  uploading: boolean;
}

export default function FileUpload({
  onUpload,
  uploading,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    onUpload(Array.from(files));

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <section
      className={`rounded-3xl border-2 border-dashed p-8 sm:p-12 text-center transition-colors ${
        dragging
          ? "border-[#568fcf] bg-[#eaf3fc]"
          : "border-[#cfd4da] bg-white/70"
      }`}
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={(event) => {
        event.preventDefault();
        setDragging(false);
      }}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);
        handleFiles(event.dataTransfer.files);
      }}
    >
      <input
        ref={inputRef}
        type="file"
        multiple
        hidden
        onChange={(event) => handleFiles(event.target.files)}
      />

      <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-[#eaf3fc] flex items-center justify-center">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#568fcf"
          strokeWidth="1.8"
          className="w-8 h-8"
        >
          <path d="M12 16V4m-5 5 5-5 5 5" />
          <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
        </svg>
      </div>

      <h2 className="text-lg font-bold mb-2">
        {dragging ? "فایل‌ها را اینجا رها کنید" : "فایل‌های خود را آپلود کنید"}
      </h2>

      <p className="text-sm text-[#777e87] mb-6">
        فایل‌ها را اینجا بکشید و رها کنید یا از دستگاه خود انتخاب کنید.
      </p>

      <button
        type="button"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        className="bg-[#8db9ed] hover:bg-[#78a9e3] text-[#17191c] font-semibold px-6 py-3 rounded-full text-sm transition-colors"
      >
        {uploading ? "در حال آپلود..." : "انتخاب فایل"}
      </button>

      <p className="text-xs text-[#a0a5ac] mt-5">
        پشتیبانی از تمام فرمت‌های فایل
      </p>
    </section>
  );
}
