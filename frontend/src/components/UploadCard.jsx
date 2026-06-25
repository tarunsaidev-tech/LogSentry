import { useRef, useState } from "react";
import { Upload, FileText, Trash2 } from "lucide-react";

function UploadCard() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");

  const fileInputRef = useRef(null);

  function handleFileChange(event) {
    const file = event.target.files[0];

    if (!file) return;

    const allowedExtensions = [".log", ".txt"];

    const isValid = allowedExtensions.some((ext) =>
      file.name.toLowerCase().endsWith(ext)
    );

    if (!isValid) {
      setSelectedFile(null);
      setError("Only .log and .txt files are supported.");
      event.target.value = "";
      return;
    }

    setError("");
    setSelectedFile(file);
  }

  function removeFile() {
    setSelectedFile(null);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  return (
    <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-8">
      <div className="mb-6 flex items-center gap-3">
        <Upload className="h-6 w-6 text-blue-400" />

        <h2 className="text-2xl font-bold text-white">
          Upload Linux Log
        </h2>
      </div>

      <div className="rounded-xl border-2 border-dashed border-slate-700 bg-slate-950 p-12 text-center transition hover:border-blue-500">

        <FileText className="mx-auto mb-4 h-14 w-14 text-slate-500" />

        <h3 className="text-xl font-semibold text-white">
          Drag & Drop Log File
        </h3>

        <p className="mt-2 text-slate-400">
          or click below to browse
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept=".log,.txt"
          onChange={handleFileChange}
          className="mt-6 block w-full rounded-lg border border-slate-700 bg-slate-900 p-3 text-slate-300"
        />

        {error && (
          <p className="mt-4 text-sm font-medium text-red-400">
            {error}
          </p>
        )}

        {selectedFile ? (
          <div className="mt-5 rounded-lg bg-slate-900 p-4">
            <p className="text-sm text-slate-400">
              ✅ File Ready
            </p>

            <p className="mt-2 font-semibold text-green-400">
              {selectedFile.name}
            </p>

            <button
              onClick={removeFile}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-500"
            >
              <Trash2 size={16} />
              Remove File
            </button>
          </div>
        ) : (
          <p className="mt-5 text-slate-500">
            No file selected
          </p>
        )}

        <button
          disabled={!selectedFile}
          className={`mt-6 rounded-xl px-8 py-3 font-semibold text-white transition ${
            selectedFile
              ? "bg-blue-600 hover:bg-blue-500"
              : "cursor-not-allowed bg-slate-700"
          }`}
        >
          Analyze Log
        </button>

        <p className="mt-4 text-sm text-slate-500">
          Supported formats: .log, .txt
        </p>

      </div>
    </section>
  );
}

export default UploadCard;