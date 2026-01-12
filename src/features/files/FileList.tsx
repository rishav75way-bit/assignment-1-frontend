import { Button } from "../../components/ui/Button";
import type { FileItem } from "./files.types";

type Props = {
  files: FileItem[];
  canDelete: boolean;
  onDelete(id: string): Promise<void>;
  onDownload(id: string, originalName: string): Promise<void>;
};

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(1)} MB`;
}

export function FileList({ files, canDelete, onDelete, onDownload }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900">Files</h3>
        <span className="text-xs text-slate-500">{files.length} total</span>
      </div>

      {files.length === 0 ? (
        <p className="mt-4 text-sm text-slate-600">No files yet.</p>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-slate-500">
              <tr className="border-b border-slate-200">
                <th className="py-2 pr-4 font-medium">Name</th>
                <th className="py-2 pr-4 font-medium">Type</th>
                <th className="py-2 pr-4 font-medium">Size</th>
                <th className="py-2 pr-4 font-medium">Uploaded</th>
                <th className="py-2 pr-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {files.map((f) => (
                <tr key={f.id} className="border-b border-slate-100">
                  <td className="py-3 pr-4 text-slate-900">{f.originalName}</td>
                  <td className="py-3 pr-4 text-slate-600">{f.mimeType}</td>
                  <td className="py-3 pr-4 text-slate-600">
                    {formatBytes(f.size)}
                  </td>
                  <td className="py-3 pr-4 text-slate-600">
                    {new Date(f.createdAt).toLocaleString()}
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        onClick={() => onDownload(f.id, f.originalName)}
                      >
                        Download
                      </Button>

                      {canDelete ? (
                        <Button
                          variant="ghost"
                          onClick={() => onDelete(f.id)}
                          className="text-red-600 hover:bg-red-50"
                        >
                          Delete
                        </Button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
