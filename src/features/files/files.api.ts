import { http } from "../../lib/http";
import type { FileListResponse, UploadResponse } from "./files.types";

const BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

export const filesApi = {
  list(token: string) {
    return http<FileListResponse>("/api/files", { method: "GET", token });
  },

  upload(token: string, file: File) {
    const form = new FormData();
    form.append("file", file);

    return http<UploadResponse>("/api/files/upload", {
      method: "POST",
      token,
      body: form,
      isFormData: true,
    });
  },

  delete(token: string, id: string) {
    return http<{ message: string }>(`/api/files/${id}`, { method: "DELETE", token });
  },

  async downloadBlob(token: string, id: string): Promise<Blob> {
    const res = await fetch(`${BASE_URL}/api/files/${id}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      credentials: "include",
    });

    if (!res.ok) {
      let message = `Download failed (${res.status})`;
      try {
        const data = await res.json();
        if (data?.message) message = data.message;
      } catch {}
      throw new Error(message);
    }

    return await res.blob();
  },
};
