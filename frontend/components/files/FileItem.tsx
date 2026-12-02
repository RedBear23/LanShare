
import type { SharedFile } from "@/types/file";
import { formatFileSize } from "@/lib/utils";

interface FileItemProps {
  file: SharedFile;
  onDownload: (file: SharedFile) => void;
  downloading: boolean;
}

function getFileIcon(mimeType?: string) {
  if (!mimeType) return "📄";
  if (mimeType.startsWith("image/")) return "🖼️";
  if (mimeType.startsWith("video/")) return "🎬";
  if (mimeType.startsWith("audio/")) return "🎵";
  if (mimeType === "application/pdf") return "📕";
  if (mimeType.includes("zip") || mimeType.includes("compressed")) return "📦";
  if (mimeType.startsWith("text/")) return "📝";

  return "📄";
}

export default function FileItem({
  file,
  onDownload,
  downloading,
}: FileItemProps) {
  return (
    <article className="flex items-center gap-3 p-4 bg-white border border-[#e7e9ec] rounded-2xl hover:border-[#c5d8ed] transition-colors min-w-0">
      <div className="w-12 h-12 shrink-0 rounded-xl bg-[#f5f6f7] flex items-center justify-center text-2xl">
        {getFileIcon(file.mime_type)}
      </div>

      <div className="flex-1 min-w-0">
        <h3
          className="text-sm font-semibold text-[#17191c] truncate"
          title={file.original_name}
          dir="auto"
        >
          {file.original_name}
        </h3>

        <p className="text-xs text-[#777e87] mt-1">
          {formatFileSize(file.size)}
          {" · "}
          {new Date(file.uploaded_at).toLocaleDateString("fa-IR")}
        </p>
      </div>

      <button
        type="button"
        disabled={downloading}
        onClick={() => onDownload(file)}
        aria-label={`دانلود ${file.original_name}`}
        className="w-10 h-10 shrink-0 rounded-full bg-[#eaf3fc] hover:bg-[#d8e9fa] text-[#568fcf] flex items-center justify-center transition-colors"
      >
        {downloading ? (
          <span className="w-4 h-4 border-2 border-[#568fcf] border-t-transparent rounded-full animate-spin" />
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="w-5 h-5"
          >
            <path d="M12 3v12m-5-5 5 5 5-5" />
            <path d="M5 17v3h14v-3" />
          </svg>
        )}
      </button>
    </article>
  );
}
