import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, Copy, Check, Terminal, FileText, Code2, Download, RefreshCw, Folder } from 'lucide-react';
import { executePythonScript, PythonExecutionResult, resetVirtualFileSystem } from '../utils/pythonEngine';
import { VIRTUAL_FILES, downloadFile, downloadPythonPackage } from '../data/sampleFiles';

interface PythonPlaygroundProps {
  initialCode?: string;
  title?: string;
  subtitle?: string;
  onOpenFileInspector?: () => void;
}

export const PythonPlayground: React.FC<PythonPlaygroundProps> = ({
  initialCode = `# Python 3.11 File Handling Demo
with open('students.txt', 'r') as f:
    for line in f:
        print(line.strip())`,
  title = 'Interactive Python File Handling Playground',
  subtitle = 'Execute Python file operations live on virtual TXT, CSV, and BIN data files',
  onOpenFileInspector,
}) => {
  const [code, setCode] = useState(initialCode);
  const [result, setResult] = useState<PythonExecutionResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [activeFileTab, setActiveFileTab] = useState<string>('code');
  const [selectedVirtualFile, setSelectedVirtualFile] = useState(VIRTUAL_FILES[0].name);

  // Sync when initialCode changes
  useEffect(() => {
    setCode(initialCode);
    const initialRun = executePythonScript(initialCode);
    setResult(initialRun);
  }, [initialCode]);

  const handleRun = () => {
    const res = executePythonScript(code);
    setResult(res);
  };

  const handleReset = () => {
    resetVirtualFileSystem();
    setCode(initialCode);
    const res = executePythonScript(initialCode);
    setResult(res);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sampleShortcuts = [
    {
      label: 'Read students.txt',
      code: `with open('students.txt', 'r') as f:\n    print(f.read())`,
    },
    {
      label: 'Read students.csv',
      code: `import csv\n\nwith open('students.csv', 'r', newline='') as f:\n    reader = csv.reader(f)\n    header = next(reader)\n    print("Header:", header)\n    for row in reader:\n        print(row)`,
    },
    {
      label: 'Pickle & Unpickle',
      code: `import pickle\n\n# Unpickling binary records\nwith open('students.dat', 'rb') as f:\n    try:\n        while True:\n            rec = pickle.load(f)\n            print(rec)\n    except EOFError:\n        print("All binary records loaded.")`,
    },
    {
      label: 'tell() & seek() Demo',
      code: `with open('student_notes.txt', 'r') as f:\n    print("Start position:", f.tell())\n    data = f.read(25)\n    print("Read chunk:", repr(data))\n    print("Position after read:", f.tell())\n    f.seek(0)\n    print("Position after seek(0):", f.tell())`,
    },
  ];

  const currentVFile = VIRTUAL_FILES.find(f => f.name === selectedVirtualFile) || VIRTUAL_FILES[0];

  return (
    <div
      id="python-playground-container"
      className="my-6 rounded-lg border border-slate-300 bg-white shadow-xs overflow-hidden"
    >
      {/* Header Bar */}
      <div className="bg-slate-100 px-4 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-blue-500 ring-2 ring-blue-200" />
          <div>
            <h3 className="text-sm font-bold text-gray-900 leading-tight flex items-center gap-2">
              <span>{title}</span>
              <span className="px-1.5 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-mono rounded font-semibold">
                Python 3.11
              </span>
            </h3>
            {subtitle && <p className="text-[11px] text-gray-500">{subtitle}</p>}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Virtual File Inspector Trigger */}
          <button
            id="btn-switch-vfs-view"
            onClick={() => setActiveFileTab(activeFileTab === 'code' ? 'files' : 'code')}
            className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded border transition-colors cursor-pointer ${
              activeFileTab === 'files'
                ? 'bg-blue-600 text-white border-blue-700 shadow-2xs'
                : 'bg-white hover:bg-gray-50 text-blue-800 border-blue-200'
            }`}
            title="Inspect virtual data files (.txt, .csv, .dat)"
          >
            <Folder className="w-3.5 h-3.5" />
            <span>{activeFileTab === 'files' ? 'Back to Code' : 'Virtual Files (TXT/CSV/DAT)'}</span>
          </button>

          <button
            id="btn-copy-python"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-gray-600 bg-white hover:bg-gray-50 border border-gray-200 rounded transition-colors"
            title="Copy Python script"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-gray-500" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            id="btn-reset-python"
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-gray-600 bg-white hover:bg-gray-50 border border-gray-200 rounded transition-colors"
            title="Reset code and virtual file system"
          >
            <RotateCcw className="w-3.5 h-3.5 text-gray-500" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {activeFileTab === 'code' ? (
        <>
          {/* Quick Snippet Selector Pills */}
          <div className="bg-slate-50 px-4 py-2 border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto text-xs">
            <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider shrink-0 mr-1">
              Sample Tasks:
            </span>
            {sampleShortcuts.map((sc, sIdx) => (
              <button
                key={sIdx}
                onClick={() => {
                  setCode(sc.code);
                  const res = executePythonScript(sc.code);
                  setResult(res);
                }}
                className="px-2.5 py-1 bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-900 border border-slate-200 rounded text-xs font-mono transition-colors shrink-0 cursor-pointer shadow-2xs"
              >
                {sc.label}
              </button>
            ))}
          </div>

          {/* Main Code Editor Input Area */}
          <div className="relative">
            <textarea
              id="python-code-editor-input"
              value={code}
              onChange={e => setCode(e.target.value)}
              rows={8}
              spellCheck={false}
              className="w-full p-4 font-mono text-xs sm:text-sm bg-[#0f172a] text-[#38bdf8] focus:outline-none focus:ring-1 focus:ring-blue-500 resize-y leading-relaxed"
              placeholder="Type your Python file handling script here..."
            />

            {/* Run Code Button */}
            <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2">
              <button
                id="btn-run-python-code"
                onClick={handleRun}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#04AA6D] hover:bg-[#039860] active:scale-95 text-white font-bold text-xs sm:text-sm rounded-md shadow-md transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Run Python Script »</span>
              </button>
            </div>
          </div>

          {/* Execution Output Console / Terminal */}
          {result && (
            <div id="python-output-console" className="bg-[#1e293b] border-t border-slate-700 p-4 text-xs font-mono">
              <div className="flex items-center justify-between pb-2 border-b border-slate-700 text-slate-400 mb-2">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-blue-400" />
                  <span className="font-bold text-slate-200 uppercase tracking-wider text-[11px]">
                    Python Standard Output (stdout)
                  </span>
                </div>
                <span className="text-[10px] text-slate-400">
                  Execution Time: {result.executionTimeMs} ms
                </span>
              </div>

              {/* Stdout Output */}
              <pre className="text-emerald-300 whitespace-pre-wrap leading-relaxed max-h-56 overflow-y-auto">
                {result.stdout}
              </pre>

              {/* Stderr Output (if any) */}
              {result.stderr && (
                <div className="mt-3 pt-2 border-t border-rose-900/60 text-rose-300">
                  <span className="text-rose-400 font-bold block mb-1">Standard Error (stderr):</span>
                  <pre className="whitespace-pre-wrap">{result.stderr}</pre>
                </div>
              )}

              {/* Modified Files Banner */}
              {result.filesModified && result.filesModified.length > 0 && (
                <div className="mt-3 pt-2 border-t border-slate-700 text-amber-300 text-[11px] flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>
                    Virtual File(s) written/updated: <strong>{result.filesModified.join(', ')}</strong>
                  </span>
                </div>
              )}
            </div>
          )}
        </>
      ) : (
        /* Virtual Data File Browser Tab */
        <div className="p-4 bg-slate-50 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {VIRTUAL_FILES.map(vf => (
                <button
                  key={vf.name}
                  onClick={() => setSelectedVirtualFile(vf.name)}
                  className={`px-3 py-1.5 rounded text-xs font-mono font-semibold transition-all cursor-pointer border ${
                    selectedVirtualFile === vf.name
                      ? 'bg-blue-600 text-white border-blue-700 shadow-2xs'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border-slate-300'
                  }`}
                >
                  {vf.name}
                </button>
              ))}
            </div>

            <button
              onClick={downloadPythonPackage}
              className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold bg-emerald-700 hover:bg-emerald-800 text-white rounded transition-colors shadow-2xs cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Python Script (.py)</span>
            </button>
          </div>

          <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-mono font-bold text-xs text-blue-700">{currentVFile.name}</span>
                <p className="text-xs text-slate-500">{currentVFile.description}</p>
              </div>
              <button
                onClick={() => downloadFile(currentVFile.name, currentVFile.content)}
                className="px-2.5 py-1 text-[11px] text-slate-600 hover:text-slate-900 border border-slate-300 rounded bg-slate-50 hover:bg-slate-100 transition-colors inline-flex items-center gap-1"
              >
                <Download className="w-3 h-3" />
                <span>Save File</span>
              </button>
            </div>

            {/* Render file content based on type */}
            {currentVFile.type === 'dat' ? (
              <div className="space-y-2">
                <p className="text-[11px] text-slate-500 font-sans">
                  Binary Serialized Data (Protocol 4 Python Objects):
                </p>
                <div className="p-3 bg-slate-900 text-emerald-300 font-mono text-xs rounded overflow-x-auto">
                  {currentVFile.binaryRecords?.map((rec, rIdx) => (
                    <div key={rIdx} className="py-0.5">
                      <span className="text-slate-500">[{rIdx}]</span> {JSON.stringify(rec)}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <pre className="p-3 bg-slate-900 text-emerald-300 font-mono text-xs rounded overflow-x-auto max-h-60 whitespace-pre leading-relaxed">
                {currentVFile.content}
              </pre>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
