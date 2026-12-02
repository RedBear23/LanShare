
"use client";

import { useCallback, useEffect, useState } from "react";
import Header from "./Header";
import FileUpload from "@/components/files/FileUpload";
import FileList from "@/components/files/FileList";

import { filesService } from "@/services/files.service";
import { downloadBlob, formatFileSize } from "@/lib/utils";
import type { SharedFile } from "@/types/file";

export default function Dashboard() {
  const [files, setFiles] = useState<SharedFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [downloadingId, setDownloadingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchFiles = useCallback(async () => {
    try {
      setError(null);
      const data = await filesService.getAll();
      setFiles(data);
    } catch {
      setError("ارتباط با سرور برقرار نشد.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchFiles();
  }, [fetchFiles]);

  const handleUpload = async (selectedFiles: File[]) => {
    setUploading(true);
    setError(null);

    try {
      for (const file of selectedFiles) {
        await filesService.upload(file);
      }

      await fetchFiles();
    } catch {
      setError("آپلود فایل ناموفق بود. لطفاً دوباره تلاش کنید.");
      await fetchFiles();
    } finally {
      setUploading(false);
    }
  };

  const handleDownload = async (file: SharedFile) => {
    setDownloadingId(file.id);
    setError(null);

    try {
      const blob = await filesService.download(file.id);
      downloadBlob(blob, file.original_name);
    } catch {
      setError(`دانلود فایل ${file.original_name} ناموفق بود.`);
    } finally {
      setDownloadingId(null);
    }
  };

  const totalSize = files.reduce(
    (total, file) => total + file.size,
    0
  );

  return (
    <main className="dashboard">
      <Header />

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
        <div className="surface p-4">
          <p className="text-xs text-[#777e87] mb-2">تعداد فایل‌ها</p>
          <p className="text-2xl font-bold">{files.length}</p>
        </div>

        <div className="surface p-4">
          <p className="text-xs text-[#777e87] mb-2">حجم استفاده‌شده</p>
          <p className="text-2xl font-bold">
            {formatFileSize(totalSize)}
          </p>
        </div>

        <div className="surface p-4 col-span-2 sm:col-span-1">
          <p className="text-xs text-[#777e87] mb-2">وضعیت</p>
          <p className="text-sm font-semibold text-green-600">
            فضای ذخیره‌سازی فعال است
          </p>
        </div>
      </div>

      <div className="mb-10">
        <FileUpload
          onUpload={handleUpload}
          uploading={uploading}
        />
      </div>

      <section>
        <div className="flex items-center justify-between mb-4 gap-3">
          <div>
            <h2 className="section-title">فایل‌های شما</h2>
            <p className="text-xs text-[#777e87] mt-1">
              تمام فایل‌های آپلودشده در یک مکان
            </p>
          </div>

          <button
            type="button"
            onClick={() => void fetchFiles()}
            disabled={loading}
            className="px-4 py-2 rounded-full bg-white border border-[#e7e9ec] text-xs font-semibold hover:bg-[#f5f6f7] transition-colors"
          >
            بروزرسانی
          </button>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-4 p-4 rounded-2xl bg-[#fff0f0] text-[#cf7070] text-sm"
          >
            {error}
          </div>
        )}

        <FileList
          files={files}
          loading={loading}
          downloadingId={downloadingId}
          onDownload={handleDownload}
        />
      </section>

      <footer className="text-center mt-12 text-xs text-[#a0a5ac]">
        LanShare · فایل‌های شما، در شبکه شما.
      </footer>
    </main>
  );
}
