
import api from "@/lib/axios";
import type {
  SharedFile,
  UploadProgressCallback,
} from "@/types/file";

export const filesService = {
  async getAll(): Promise<SharedFile[]> {
    const { data } = await api.get<SharedFile[]>("/files/");
    return data;
  },

  async upload(
    file: File,
    onProgress?: UploadProgressCallback
  ): Promise<SharedFile> {
    const formData = new FormData();
    formData.append("file", file);

    const { data } = await api.post<SharedFile>(
      "/files/upload/",
      formData,
      {
        onUploadProgress: (event) => {
          if (event.total) {
            const progress = Math.round(
              (event.loaded * 100) / event.total
            );

            onProgress?.(progress);
          }
        },
      }
    );

    return data;
  },

  async download(id: number): Promise<Blob> {
    const { data } = await api.get<Blob>(
      `/files/${id}/download/`,
      {
        responseType: "blob",
      }
    );

    return data;
  },
};
