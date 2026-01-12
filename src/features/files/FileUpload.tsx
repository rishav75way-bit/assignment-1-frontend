import { useState } from "react";
import { Button } from "../../components/ui/Button";
import { Spinner } from "../../components/ui/Spinner";

type Props = {
  onUpload(file: File): Promise<void>;
};

export function FileUpload({ onUpload }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!file) return;
    setLoading(true);
    try {
      await onUpload(file);
      setFile(null);
      setInputKey((k) => k + 1);
    } finally {
      setLoading(false);
    }
  };

  const [inputKey, setInputKey] = useState(0);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-sm font-semibold text-slate-900">Upload file</h3>
      <p className="mt-1 text-sm text-slate-600">Allowed: PNG, JPG, PDF</p>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          key={inputKey}
          type="file"
          className="block w-full text-sm text-slate-700 file:mr-4 file:rounded-xl file:border-0 file:bg-slate-100 file:px-4 file:py-2 file:text-sm file:font-medium file:text-slate-900 hover:file:bg-slate-200"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />

        <Button onClick={submit} disabled={!file || loading} className="sm:w-40">
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <Spinner /> Uploading
            </span>
          ) : (
            "Upload"
          )}
        </Button>
      </div>
    </div>
  );
}
