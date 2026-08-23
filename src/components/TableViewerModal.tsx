import React, { useState } from 'react';
import {
  X,
  Database,
  Key,
  Download,
  Search,
  ChevronLeft,
  ChevronRight,
  FileCode2,
  Table as TableIcon,
  CheckCircle,
  Folder,
} from 'lucide-react';
import {
  SAMPLE_STUDENT_CLASS,
  SAMPLE_STUDENT_ATTENDANCE,
  SAMPLE_STUDENT_MARKLIST,
  SAMPLE_TEACHERS,
  SAMPLE_SUBJECTS,
  STUDENT_CLASS_TABLE_COLUMNS,
  STUDENT_ATTENDANCE_TABLE_COLUMNS,
  STUDENT_MARKLIST_TABLE_COLUMNS,
  TEACHERS_TABLE_COLUMNS,
  STUDENT_SUBJECT_TABLE_COLUMNS,
  downloadStudentDbSqlFile,
} from '../data/sampleDatabase';
import {
  VIRTUAL_FILES,
  downloadFile,
  downloadPythonPackage,
} from '../data/sampleFiles';
import { TableColumn } from '../types';

interface TableViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTable?: string;
}

type TableKey = 'StudentClass' | 'StudentAttendance' | 'StudentMarklist' | 'Teachers' | 'StudentSubject';

interface TableMeta {
  key: TableKey;
  label: string;
  description: string;
  columns: TableColumn[];
  data: Record<string, unknown>[];
  badgeColor: string;
}

export const TableViewerModal: React.FC<TableViewerModalProps> = ({ isOpen, onClose, defaultTable }) => {
  const [activeTab, setActiveTab] = useState<'sql' | 'python'>('sql');
  const [selectedTable, setSelectedTable] = useState<TableKey>(
    (defaultTable as TableKey) || 'StudentClass'
  );
  const [selectedFile, setSelectedFile] = useState<string>(VIRTUAL_FILES[0].name);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 20;
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [pythonDownloadSuccess, setPythonDownloadSuccess] = useState(false);

  if (!isOpen) return null;

  const tablesMeta: Record<TableKey, TableMeta> = {
    StudentClass: {
      key: 'StudentClass',
      label: 'StudentClass',
      description: 'Master roster of 100 students across Class 10, 11, 12 with demographics.',
      columns: STUDENT_CLASS_TABLE_COLUMNS,
      data: SAMPLE_STUDENT_CLASS as unknown as Record<string, unknown>[],
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    },
    StudentAttendance: {
      key: 'StudentAttendance',
      label: 'StudentAttendance',
      description: '180 daily attendance records with statuses (Present, Absent, On Leave) and remarks.',
      columns: STUDENT_ATTENDANCE_TABLE_COLUMNS,
      data: SAMPLE_STUDENT_ATTENDANCE as unknown as Record<string, unknown>[],
      badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
    },
    StudentMarklist: {
      key: 'StudentMarklist',
      label: 'StudentMarklist',
      description: '250 exam mark records across Quarterly, Half-Yearly, and Annual terms.',
      columns: STUDENT_MARKLIST_TABLE_COLUMNS,
      data: SAMPLE_STUDENT_MARKLIST as unknown as Record<string, unknown>[],
      badgeColor: 'bg-purple-100 text-purple-800 border-purple-300',
    },
    Teachers: {
      key: 'Teachers',
      label: 'Teachers',
      description: '12 faculty members across departments with hire dates, salaries, and contacts.',
      columns: TEACHERS_TABLE_COLUMNS,
      data: SAMPLE_TEACHERS as unknown as Record<string, unknown>[],
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
    },
    StudentSubject: {
      key: 'StudentSubject',
      label: 'StudentSubject',
      description: '10 academic courses linked to Teacher faculty with credits and max marks.',
      columns: STUDENT_SUBJECT_TABLE_COLUMNS,
      data: SAMPLE_SUBJECTS as unknown as Record<string, unknown>[],
      badgeColor: 'bg-rose-100 text-rose-800 border-rose-300',
    },
  };

  const currentMeta = tablesMeta[selectedTable];
  const currentVFile = VIRTUAL_FILES.find(f => f.name === selectedFile) || VIRTUAL_FILES[0];

  // Filter SQL data by search
  const filteredData = currentMeta.data.filter(row => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return Object.values(row).some(v => v !== null && String(v).toLowerCase().includes(q));
  });

  const totalPages = Math.ceil(filteredData.length / pageSize) || 1;
  const currentPage = Math.min(page, totalPages);
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleDownload = () => {
    downloadStudentDbSqlFile();
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const handleDownloadPython = () => {
    downloadPythonPackage();
    setPythonDownloadSuccess(true);
    setTimeout(() => setPythonDownloadSuccess(false), 3000);
  };

  const handleTableChange = (tKey: TableKey) => {
    setSelectedTable(tKey);
    setSearchQuery('');
    setPage(1);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div
        id="sample-database-modal"
        className="bg-white rounded-xl shadow-2xl border border-gray-200 w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden"
      >
        {/* Modal Header with Category Tabs */}
        <div className="p-4 border-b border-gray-200 bg-[#f8fafc] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-100 rounded-lg text-emerald-800 shadow-2xs">
              {activeTab === 'sql' ? <Database className="w-5 h-5" /> : <Folder className="w-5 h-5 text-blue-700" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-gray-900">
                  {activeTab === 'sql' ? (
                    <>
                      Relational Database: <span className="text-emerald-700 font-mono font-black">StudentDB</span>
                    </>
                  ) : (
                    <>
                      Python Data Files: <span className="text-blue-700 font-mono font-black">Chapter 6 Data Pack</span>
                    </>
                  )}
                </h2>
                <span className="text-[11px] font-semibold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-200">
                  {activeTab === 'sql' ? '5 Tables • 550+ Rows' : 'TXT • CSV • BIN (.dat)'}
                </span>
              </div>
              <p className="text-xs text-gray-500">
                {activeTab === 'sql'
                  ? 'Full relational school management practice database schema'
                  : 'Sample data files for reading, writing, pickling, and CSV parsing'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* View Mode Switcher */}
            <div className="flex items-center bg-gray-200 p-0.5 rounded-lg text-xs font-semibold">
              <button
                onClick={() => setActiveTab('sql')}
                className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                  activeTab === 'sql' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                SQL StudentDB
              </button>
              <button
                onClick={() => setActiveTab('python')}
                className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                  activeTab === 'python' ? 'bg-white text-blue-700 shadow-xs' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Python Data Files
              </button>
            </div>

            {/* Download Button */}
            {activeTab === 'sql' ? (
              <button
                id="btn-download-sql-modal"
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-[#04AA6D] hover:bg-[#039860] active:scale-95 rounded-md shadow-xs transition-all"
                title="Download StudentDB.sql script"
              >
                {downloadSuccess ? (
                  <>
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-100" />
                    <span>Downloaded!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    <span>Download .sql</span>
                  </>
                )}
              </button>
            ) : (
              <button
                onClick={handleDownloadPython}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 active:scale-95 rounded-md shadow-xs transition-all"
                title="Download Python File Handling Master script"
              >
                {pythonDownloadSuccess ? (
                  <>
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-100" />
                    <span>Downloaded!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    <span>Download .py</span>
                  </>
                )}
              </button>
            )}

            <button
              onClick={onClose}
              className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {activeTab === 'sql' ? (
          <>
            {/* Table Selection Tabs */}
            <div className="px-4 py-2 border-b border-gray-200 bg-gray-50 flex flex-wrap items-center gap-2 overflow-x-auto">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider shrink-0 mr-1">
                Select Table:
              </span>
              {(Object.keys(tablesMeta) as TableKey[]).map(tKey => {
                const meta = tablesMeta[tKey];
                const isSel = selectedTable === tKey;
                return (
                  <button
                    key={tKey}
                    id={`tab-table-${tKey}`}
                    onClick={() => handleTableChange(tKey)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      isSel
                        ? 'bg-emerald-700 text-white shadow-sm ring-1 ring-emerald-700'
                        : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-100'
                    }`}
                  >
                    <TableIcon className="w-3.5 h-3.5" />
                    <span>{meta.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        isSel ? 'bg-emerald-800 text-emerald-100' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {meta.data.length}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Table Meta Summary & Search Bar */}
            <div className="p-4 bg-white border-b border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shrink-0">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-mono text-sm font-extrabold text-gray-900">{currentMeta.label}</h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${currentMeta.badgeColor}`}>
                    {filteredData.length} records {searchQuery ? '(filtered)' : 'total'}
                  </span>
                </div>
                <p className="text-xs text-gray-600 mt-0.5">{currentMeta.description}</p>
              </div>

              {/* Search Field */}
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="input-table-search"
                  type="text"
                  placeholder="Filter rows..."
                  value={searchQuery}
                  onChange={e => {
                    setSearchQuery(e.target.value);
                    setPage(1);
                  }}
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Schema Info Bar */}
            <div className="px-4 py-2 bg-slate-50 border-b border-gray-200 text-xs text-gray-600 flex flex-wrap items-center gap-x-4 gap-y-1 overflow-x-auto shrink-0">
              <span className="font-bold text-gray-700 flex items-center gap-1">
                <Key className="w-3 h-3 text-amber-500" />
                Columns:
              </span>
              {currentMeta.columns.map(col => (
                <span key={col.name} className="inline-flex items-center gap-1 font-mono text-[11px]">
                  <span className="font-semibold text-gray-900">{col.name}</span>
                  <span className="text-gray-400">({col.type})</span>
                  {col.isPrimaryKey && (
                    <span className="bg-amber-100 text-amber-800 text-[9px] px-1 rounded font-bold">PK</span>
                  )}
                  {col.isForeignKey && (
                    <span className="bg-blue-100 text-blue-800 text-[9px] px-1 rounded font-bold">FK</span>
                  )}
                </span>
              ))}
            </div>

            {/* Data Table Grid */}
            <div className="flex-1 overflow-auto bg-white min-h-[260px]">
              {paginatedData.length === 0 ? (
                <div className="p-12 text-center text-gray-500 text-sm">
                  No matching records found for "{searchQuery}". Try clearing the search.
                </div>
              ) : (
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="bg-slate-100 text-slate-700 font-semibold sticky top-0 border-b border-gray-200 z-10">
                    <tr>
                      <th className="py-2.5 px-3 text-gray-400 font-mono text-[10px] w-12 text-center">#</th>
                      {currentMeta.columns.map(col => (
                        <th key={col.name} className="py-2.5 px-3 font-mono text-gray-800 whitespace-nowrap">
                          <div className="flex items-center gap-1">
                            <span>{col.name}</span>
                            {col.isPrimaryKey && <Key className="w-3 h-3 text-amber-500" />}
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {paginatedData.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-2 px-3 text-gray-400 font-mono text-[10px] text-center">
                          {(currentPage - 1) * pageSize + idx + 1}
                        </td>
                        {currentMeta.columns.map(col => {
                          const val = row[col.name];
                          return (
                            <td key={col.name} className="py-2 px-3 font-mono text-gray-800 whitespace-nowrap">
                              {val === null || val === undefined ? (
                                <span className="text-gray-400 italic">NULL</span>
                              ) : typeof val === 'number' ? (
                                <span className="text-blue-700 font-semibold">{val}</span>
                              ) : (
                                String(val)
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            {/* Pagination Footer */}
            <div className="p-3 border-t border-gray-200 bg-gray-50 flex items-center justify-between text-xs text-gray-600 shrink-0">
              <span>
                Showing {(currentPage - 1) * pageSize + 1} to{' '}
                {Math.min(currentPage * pageSize, filteredData.length)} of {filteredData.length} entries
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-1 rounded border border-gray-300 bg-white hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="font-semibold">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage >= totalPages}
                  className="p-1 rounded border border-gray-300 bg-white hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        ) : (
          /* Python Virtual Data Files Inspector */
          <div className="flex-1 overflow-auto p-4 space-y-4 bg-slate-50">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {VIRTUAL_FILES.map(vf => (
                  <button
                    key={vf.name}
                    onClick={() => setSelectedFile(vf.name)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer border ${
                      selectedFile === vf.name
                        ? 'bg-blue-600 text-white border-blue-700 shadow-xs'
                        : 'bg-white text-slate-700 hover:bg-slate-100 border-slate-300'
                    }`}
                  >
                    {vf.name}
                  </button>
                ))}
              </div>

              <button
                onClick={() => downloadFile(currentVFile.name, currentVFile.content)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg transition-colors cursor-pointer shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save {currentVFile.name}</span>
              </button>
            </div>

            <div className="bg-white rounded-lg border border-slate-200 p-4 space-y-3">
              <div>
                <h4 className="font-mono font-bold text-sm text-blue-800">{currentVFile.name}</h4>
                <p className="text-xs text-slate-500">{currentVFile.description}</p>
              </div>

              {currentVFile.type === 'dat' ? (
                <div className="space-y-2">
                  <div className="p-3 bg-slate-900 text-emerald-300 font-mono text-xs rounded-lg overflow-x-auto max-h-80">
                    <p className="text-slate-500 mb-2 font-sans text-[11px]">
                      Deserialized Python Objects (`pickle.load()` representation):
                    </p>
                    {currentVFile.binaryRecords?.map((rec, rIdx) => (
                      <div key={rIdx} className="py-0.5">
                        <span className="text-slate-500 font-bold">Record {rIdx + 1}:</span> {JSON.stringify(rec)}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <pre className="p-3 bg-slate-900 text-emerald-300 font-mono text-xs rounded-lg overflow-x-auto max-h-80 whitespace-pre leading-relaxed">
                  {currentVFile.content}
                </pre>
              )}
            </div>
          </div>
        )}

        {/* Modal Footer with Quick Download Triggers */}
        <div className="p-3 bg-gray-50 border-t border-gray-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <FileCode2 className="w-4 h-4 text-emerald-600" />
            <span>Ready for MySQL Workbench, SQLite, PostgreSQL, Python 3.8+ pickle & CSV.</span>
          </div>

          <div className="flex items-center gap-2">
            {activeTab === 'sql' ? (
              <button
                onClick={handleDownload}
                className="px-3.5 py-1.5 text-xs font-bold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 rounded-md border border-emerald-300 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download StudentDB.sql</span>
              </button>
            ) : (
              <button
                onClick={handleDownloadPython}
                className="px-3.5 py-1.5 text-xs font-bold text-blue-800 bg-blue-100 hover:bg-blue-200 rounded-md border border-blue-300 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Python Scripts</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="px-4 py-1.5 text-xs font-semibold text-white bg-[#04AA6D] hover:bg-[#039860] rounded-md transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
