
import type { SharedFile } from "@/types/file";
import FileItem from "./FileItem";
import EmptyState from "@/components/ui/EmptyState";
import Loading from "@/components/ui/Loading";

interface FileListProps {
  files: SharedFile[];
  loading: boolean;
  downloadingId: number | null;
  onDownload: (file: SharedFile) => void;
}

export default function FileList({
  files,
  loading,
  downloadingId,
  onDownload,
}: FileListProps) {
  if (loading) {
    return <Loading />;
  }

  if (files.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="flex flex-col gap-3">
      {files.map((file) => (
        <FileItem
          key={file.id}
          file={file}
          onDownload={onDownload}
          downloading={downloadingId === file.id}
        />
      ))}
    </div>
  );
}
