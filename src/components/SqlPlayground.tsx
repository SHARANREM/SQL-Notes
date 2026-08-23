import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, Copy, Check, Terminal, Clock, Rows } from 'lucide-react';
import { executeSqlQuery, SqlQueryResult } from '../utils/sqlEngine';

interface SqlPlaygroundProps {
  initialQuery?: string;
  title?: string;
  subtitle?: string;
  onOpenSampleTable?: () => void;
  compact?: boolean;
}

export const SqlPlayground: React.FC<SqlPlaygroundProps> = ({
  initialQuery = 'SELECT * FROM students;',
  title = 'Interactive SQL Playground',
  subtitle = 'Try it Yourself — Edit and execute queries on the students dataset',
  compact = false,
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [result, setResult] = useState<SqlQueryResult | null>(null);
  const [copied, setCopied] = useState(false);

  // Update query when initialQuery prop changes
  useEffect(() => {
    setQuery(initialQuery);
    const initialRun = executeSqlQuery(initialQuery);
    setResult(initialRun);
  }, [initialQuery]);

  const handleRun = () => {
    const res = executeSqlQuery(query);
    setResult(res);
  };

  const handleReset = () => {
    setQuery(initialQuery);
    const res = executeSqlQuery(initialQuery);
    setResult(res);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(query);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sampleShortcuts = [
    'SELECT * FROM students;',
    'SELECT DISTINCT department FROM students;',
    "SELECT name, marks, city FROM students WHERE marks >= 80;",
    "SELECT name, department FROM students WHERE department IS NULL;",
    'SELECT department, COUNT(*), ROUND(AVG(marks), 2) FROM students GROUP BY department;',
    'DESCRIBE students;',
  ];

  return (
    <div
      id="sql-playground-container"
      className="my-6 rounded-lg border border-[#d1d5db] bg-[#ffffff] shadow-xs overflow-hidden"
    >
      {/* Header Bar */}
      <div className="bg-[#f1f5f9] px-4 py-3 border-b border-[#e2e8f0] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-emerald-200" />
          <div>
            <h3 className="text-sm font-bold text-gray-900 leading-tight">{title}</h3>
            {subtitle && !compact && (
              <p className="text-[11px] text-gray-500">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="btn-copy-sql"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-gray-600 bg-white hover:bg-gray-50 border border-gray-200 rounded transition-colors"
            title="Copy SQL query"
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
            id="btn-reset-sql"
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-gray-600 bg-white hover:bg-gray-50 border border-gray-200 rounded transition-colors"
            title="Reset to original query"
          >
            <RotateCcw className="w-3.5 h-3.5 text-gray-500" />
            <span>Reset</span>
          </button>

          <button
            id="btn-run-sql"
            onClick={handleRun}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold text-white bg-[#04AA6D] hover:bg-[#039860] active:bg-[#028050] rounded shadow-xs transition-all cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Run SQL »</span>
          </button>
        </div>
      </div>

      {/* Query Shortcuts Bar */}
      {!compact && (
        <div className="px-3 py-1.5 bg-[#f8fafc] border-b border-[#e2e8f0] flex items-center gap-1.5 overflow-x-auto text-[11px]">
          <span className="text-gray-400 font-medium whitespace-nowrap pl-1">Examples:</span>
          {sampleShortcuts.map((sc, idx) => (
            <button
              key={idx}
              onClick={() => {
                setQuery(sc);
                const res = executeSqlQuery(sc);
                setResult(res);
              }}
              className="px-2 py-0.5 bg-white hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300 text-gray-600 rounded border border-gray-200 font-mono text-[10px] whitespace-nowrap transition-colors"
            >
              {sc.length > 28 ? sc.slice(0, 26) + '...' : sc}
            </button>
          ))}
        </div>
      )}

      {/* Code Editor Area */}
      <div className="p-3 bg-[#1e293b]">
        <div className="flex items-center justify-between text-[11px] text-gray-400 mb-1.5 font-mono">
          <span className="flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            <span>SQL Query Editor (Target: `students` table)</span>
          </span>
          <span className="text-gray-400 text-[10px]">Press 'Run SQL' or edit directly</span>
        </div>
        <textarea
          id="sql-query-editor-input"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
              e.preventDefault();
              handleRun();
            }
          }}
          rows={compact ? 2 : 4}
          className="w-full bg-[#0f172a] text-emerald-300 font-mono text-xs sm:text-sm p-3 rounded border border-slate-700 focus:outline-none focus:ring-1 focus:ring-[#04AA6D] focus:border-[#04AA6D] resize-y"
          placeholder="Type your SQL query here... e.g. SELECT * FROM students;"
          spellCheck={false}
        />
      </div>

      {/* Results Output Section */}
      <div className="p-3 bg-[#ffffff] border-t border-[#e2e8f0]">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-bold text-gray-800 flex items-center gap-1.5">
            <span>Result:</span>
            {result?.success && (
              <span className="inline-flex items-center gap-1 text-[11px] font-normal text-gray-500">
                <Rows className="w-3 h-3 text-gray-400" />
                <span>{result.rowCount} row(s)</span>
              </span>
            )}
          </span>

          {result && (
            <span className="text-[11px] text-gray-400 font-mono flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{result.executionTimeMs}ms</span>
            </span>
          )}
        </div>

        {/* Output Table or Error */}
        {result ? (
          result.success ? (
            result.rows.length > 0 ? (
              <div className="overflow-x-auto rounded border border-gray-200">
                <table className="w-full text-left text-xs border-collapse font-sans">
                  <thead>
                    <tr className="bg-[#f1f5f9] text-gray-800 font-semibold border-b border-gray-200">
                      {result.columns.map((col, idx) => (
                        <th key={idx} className="px-3 py-2 border-r border-gray-200 last:border-r-0 font-mono text-[11px] uppercase tracking-wider">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {result.rows.map((row, rowIdx) => (
                      <tr
                        key={rowIdx}
                        className={rowIdx % 2 === 0 ? 'bg-white hover:bg-emerald-50/40' : 'bg-slate-50/60 hover:bg-emerald-50/40'}
                      >
                        {row.map((cell, cellIdx) => (
                          <td
                            key={cellIdx}
                            className="px-3 py-1.5 text-gray-700 border-r border-gray-100 last:border-r-0 whitespace-nowrap font-mono text-[11px]"
                          >
                            {cell === null ? (
                              <span className="text-gray-400 italic bg-gray-100 px-1 py-0.5 rounded text-[10px]">
                                NULL
                              </span>
                            ) : (
                              String(cell)
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-4 text-center text-xs text-gray-500 bg-gray-50 rounded border border-gray-200">
                Empty set (0 rows returned)
              </div>
            )
          ) : (
            <div className="p-3 text-xs text-rose-700 bg-rose-50 rounded border border-rose-200 font-mono">
              {result.message}
            </div>
          )
        ) : (
          <div className="p-4 text-center text-xs text-gray-400 bg-gray-50 rounded">
            Click 'Run SQL »' to view output
          </div>
        )}
      </div>
    </div>
  );
};
