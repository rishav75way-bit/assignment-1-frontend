import { useEffect, useState } from "react";
import { Container } from "../components/layout/Container.tsx";
import { useAuth } from "../hooks/useAuth";
import { FileUpload } from "../features/files/FileUpload";
import { FileList } from "../features/files/FileList";
import { filesApi } from "../features/files/files.api";
import type { FileItem } from "../features/files/files.types";
import { HttpError } from "../lib/http";

export function DashboardPage() {
  const { user, accessToken } = useAuth();
  const [files, setFiles] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState<string | null>(null);

  const canDelete = user?.role === "admin";

  const loadFiles = async () => {
    if (!accessToken) return;
    setLoading(true);
    try {
      const res = await filesApi.list(accessToken);
      setFiles(res.files);
    } catch (e) {
      if (e instanceof HttpError) setMsg(e.message);
      else setMsg("Failed to load files");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFiles();
  }, []);

  const onUpload = async (file: File) => {
    if (!accessToken) return;
    setMsg(null);
    try {
      await filesApi.upload(accessToken, file);
      await loadFiles();
      setMsg("File uploaded successfully");
    } catch (e) {
      if (e instanceof HttpError) setMsg(e.message);
      else setMsg("Upload failed");
    }
  };

  const onDelete = async (id: string) => {
    if (!accessToken) return;
    setMsg(null);
    try {
      await filesApi.delete(accessToken, id);
      setFiles((prev) => prev.filter((f) => f.id !== id));
      setMsg("File deleted");
    } catch (e) {
      if (e instanceof HttpError) setMsg(e.message);
      else setMsg("Delete failed");
    }
  };
  const onDownload = async (id: string, originalName: string) => {
  if (!accessToken) return;

  try {
    const blob = await filesApi.downloadBlob(accessToken, id);
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = originalName || "download";
    document.body.appendChild(a);
    a.click();
    a.remove();

    window.URL.revokeObjectURL(url);
  } catch (e: any) {
    setMsg(e?.message || "Download failed");
  }
};


  return (
    <Container>
      <div className="space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Dashboard</h2>
          <p className="mt-1 text-sm text-slate-600">
            Logged in as <span className="font-medium">{user?.email}</span>{" "}
            <span className="ml-2 rounded-full bg-slate-100 px-2 py-1 text-xs">{user?.role}</span>
          </p>

          {msg ? (
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
              {msg}
            </div>
          ) : null}
        </div>

        <FileUpload onUpload={onUpload} />

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">
              {canDelete ? "All Files (Admin)" : "My Files"}
            </h3>
            {loading ? <span className="text-sm text-slate-500">Loading…</span> : null}
          </div>

          <FileList
            files={files}
            canDelete={canDelete}
            onDelete={onDelete}
  onDownload={onDownload}
          />
        </div>
      </div>
    </Container>
  );
}
