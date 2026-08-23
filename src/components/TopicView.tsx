import React, { useState } from 'react';
import { Topic } from '../types';
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  Info,
  Lightbulb,
  Check,
  HelpCircle,
  Sparkles,
  Download,
  Database,
  FileCode2,
  Table as TableIcon,
  CheckCircle,
  FileText,
} from 'lucide-react';
import { SqlPlayground } from './SqlPlayground';
import { PythonPlayground } from './PythonPlayground';
import { downloadStudentDbSqlFile } from '../data/sampleDatabase';
import { downloadPythonPackage } from '../data/sampleFiles';

interface TopicViewProps {
  topic: Topic;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onOpenSampleTable: () => void;
}

export const TopicView: React.FC<TopicViewProps> = ({
  topic,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  isCompleted,
  onToggleComplete,
  onOpenSampleTable,
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string | number>>({});
  const [showResults, setShowResults] = useState<Record<string, boolean>>({});
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [pythonDownloadSuccess, setPythonDownloadSuccess] = useState(false);

  const isPythonTopic = topic.chapterNumber === 6;

  const handleSelectOption = (quizId: string, option: string | number) => {
    setSelectedAnswers(prev => ({ ...prev, [quizId]: option }));
  };

  const handleCheckAnswer = (quizId: string) => {
    setShowResults(prev => ({ ...prev, [quizId]: true }));
  };

  const handleResetQuiz = (quizId: string) => {
    setSelectedAnswers(prev => {
      const copy = { ...prev };
      delete copy[quizId];
      return copy;
    });
    setShowResults(prev => {
      const copy = { ...prev };
      delete copy[quizId];
      return copy;
    });
  };

  const handleDownloadSql = () => {
    downloadStudentDbSqlFile();
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const handleDownloadPython = () => {
    downloadPythonPackage();
    setPythonDownloadSuccess(true);
    setTimeout(() => setPythonDownloadSuccess(false), 3000);
  };

  const isSampleDbTopic =
    topic.id === '11.4-sample-database' ||
    topic.topicNumber === '11.4' ||
    topic.title.toLowerCase().includes('sample database') ||
    topic.title.toLowerCase().includes('studentdb');

  return (
    <article id={`topic-content-${topic.id}`} className="max-w-4xl mx-auto px-4 sm:px-8 py-6 pb-20">
      {/* Top Chapter Breadcrumbs & Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-gray-200">
        <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
          <span className={isPythonTopic ? 'text-blue-700 font-semibold' : 'text-emerald-700 font-semibold'}>
            Chapter {topic.chapterNumber}
          </span>
          <span>/</span>
          <span className="font-mono text-gray-700 font-bold">{topic.topicNumber}</span>
          <span>/</span>
          <span className="text-gray-900 truncate max-w-[200px] sm:max-w-xs">{topic.title}</span>
        </div>

        {/* Top Prev/Next Buttons */}
        <div className="flex items-center gap-2">
          <button
            id="btn-prev-top"
            onClick={onPrev}
            disabled={!hasPrev}
            className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-md border transition-all ${
              hasPrev
                ? 'bg-white hover:bg-gray-100 text-gray-700 border-gray-300 shadow-2xs'
                : 'bg-gray-100 text-gray-300 border-gray-200 cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <button
            id="btn-next-top"
            onClick={onNext}
            disabled={!hasNext}
            className={`inline-flex items-center gap-1 px-4 py-1.5 text-xs font-bold rounded-md transition-all ${
              hasNext
                ? 'bg-[#04AA6D] hover:bg-[#039860] text-white shadow-xs'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Header */}
      <header className="mb-8">
        <div
          className={`inline-flex items-center gap-2 px-2.5 py-1 rounded text-xs font-semibold mb-2.5 border ${
            isPythonTopic
              ? 'bg-blue-50 text-blue-800 border-blue-200'
              : 'bg-emerald-50 text-emerald-800 border-emerald-200'
          }`}
        >
          <span>Topic {topic.topicNumber}</span>
          <span>•</span>
          <span>{isPythonTopic ? 'Python File Handling' : 'SQL Tutorial'}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight mb-2">
          {topic.title}
        </h1>
        {topic.subtitle && (
          <p className="text-base text-gray-600 font-normal leading-relaxed mb-4">
            {topic.subtitle}
          </p>
        )}
        <div
          className={`p-4 rounded-r-md text-gray-700 text-sm leading-relaxed border-l-4 ${
            isPythonTopic ? 'bg-blue-50/50 border-blue-500' : 'bg-gray-50 border-[#04AA6D]'
          }`}
        >
          {topic.description}
        </div>
      </header>

      {/* Prominent SQL Practice Download Callout (Special banner for Topic 11.4 or DB schema topics) */}
      {isSampleDbTopic && (
        <div
          id="studentdb-download-banner"
          className="mb-8 p-5 bg-gradient-to-br from-emerald-900 via-slate-900 to-slate-800 text-white rounded-xl shadow-lg border border-emerald-700/40 relative overflow-hidden"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-emerald-500/20 text-emerald-300 rounded border border-emerald-400/30">
                  <Database className="w-4 h-4" />
                </span>
                <span className="font-bold text-sm text-emerald-200 uppercase tracking-wide">
                  Official Practice Dataset: StudentDB
                </span>
              </div>
              <h3 className="text-lg font-bold text-white">
                Download the Complete SQL Database & Seed Script
              </h3>
              <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
                Includes full DDL (tables & constraints) and hundreds of realistic records across{' '}
                <strong className="text-emerald-300">Teachers</strong>,{' '}
                <strong className="text-emerald-300">StudentSubject</strong>,{' '}
                <strong className="text-emerald-300">StudentClass</strong>,{' '}
                <strong className="text-emerald-300">StudentAttendance</strong>, and{' '}
                <strong className="text-emerald-300">StudentMarklist</strong>.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto shrink-0">
              <button
                id="btn-download-sql-banner"
                onClick={handleDownloadSql}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#04AA6D] hover:bg-[#039860] active:scale-95 text-white font-bold text-xs sm:text-sm rounded-lg shadow-md transition-all cursor-pointer"
              >
                {downloadSuccess ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-emerald-100" />
                    <span>Script Downloaded!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Download StudentDB.sql</span>
                  </>
                )}
              </button>

              <button
                id="btn-inspect-tables-banner"
                onClick={onOpenSampleTable}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs rounded-lg border border-white/20 transition-all cursor-pointer"
              >
                <TableIcon className="w-4 h-4 text-emerald-300" />
                <span>Explore Live Tables</span>
              </button>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-700/60 flex flex-wrap items-center justify-between text-[11px] text-slate-400 gap-2">
            <span className="flex items-center gap-1.5">
              <FileCode2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Format: Standard `.sql` (Ready for MySQL Workbench, SQLite, PostgreSQL)</span>
            </span>
            <span className="text-emerald-300/80 font-mono">5 Tables • 550+ Relational Rows</span>
          </div>
        </div>
      )}

      {/* Chapter 6 Python File Handling Download Banner */}
      {isPythonTopic && (
        <div
          id="python-files-download-banner"
          className="mb-8 p-5 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-800 text-white rounded-xl shadow-lg border border-blue-700/40 relative overflow-hidden"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-blue-500/20 text-blue-300 rounded border border-blue-400/30">
                  <FileText className="w-4 h-4" />
                </span>
                <span className="font-bold text-sm text-blue-200 uppercase tracking-wide">
                  Chapter 6 Data Files & Practice Package
                </span>
              </div>
              <h3 className="text-lg font-bold text-white">
                Python File Handling Master Scripts & Data Files
              </h3>
              <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
                Includes all code examples, pickling/unpickling routines, CSV parser, and sample data for{' '}
                <strong className="text-blue-300">students.txt</strong>,{' '}
                <strong className="text-blue-300">students.csv</strong>, and{' '}
                <strong className="text-blue-300">students.dat</strong>.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto shrink-0">
              <button
                id="btn-download-python-banner"
                onClick={handleDownloadPython}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-bold text-xs sm:text-sm rounded-lg shadow-md transition-all cursor-pointer"
              >
                {pythonDownloadSuccess ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-emerald-100" />
                    <span>Downloaded (.py)!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Download Master Python Script</span>
                  </>
                )}
              </button>

              <button
                onClick={onOpenSampleTable}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs rounded-lg border border-white/20 transition-all cursor-pointer"
              >
                <TableIcon className="w-4 h-4 text-blue-300" />
                <span>View Data Files</span>
              </button>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-700/60 flex flex-wrap items-center justify-between text-[11px] text-slate-400 gap-2">
            <span className="flex items-center gap-1.5">
              <FileCode2 className="w-3.5 h-3.5 text-blue-400" />
              <span>Packages: pickle, csv, sys, os • Tested on Python 3.8 - 3.12</span>
            </span>
            <span className="text-blue-300/80 font-mono">TXT • CSV • Binary (.dat)</span>
          </div>
        </div>
      )}

      {/* Interactive Try It Section */}
      {topic.tryItQuery && (
        <div className="mb-10">
          {isPythonTopic ? (
            <PythonPlayground
              initialCode={topic.tryItQuery}
              title={`Interactive Practice: ${topic.title}`}
              subtitle="Run this Python File Handling script live with virtual TXT, CSV, and Binary files"
              onOpenFileInspector={onOpenSampleTable}
            />
          ) : (
            <SqlPlayground
              initialQuery={topic.tryItQuery}
              title={`Interactive Practice: ${topic.title}`}
              subtitle="Test this SQL command live against the StudentDB database"
              onOpenSampleTable={onOpenSampleTable}
            />
          )}
        </div>
      )}

      {/* Topic Content Sections */}
      <div className="space-y-8 text-gray-800 text-sm sm:text-base leading-relaxed">
        {topic.sections.map(section => (
          <section key={section.id} id={section.id} className="space-y-4 pt-2">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 border-b border-gray-200 pb-2">
              {section.title}
            </h2>

            {/* Paragraph Content */}
            <div
              className="text-gray-700 leading-relaxed text-sm sm:text-[15px] space-y-2"
              dangerouslySetInnerHTML={{
                __html: section.content
                  .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-gray-900">$1</strong>')
                  .replace(/`([^`]+)`/g, '<code class="bg-gray-100 text-emerald-800 px-1.5 py-0.5 rounded text-xs font-mono font-semibold border border-gray-200">$1</code>'),
              }}
            />

            {/* Bullet Points */}
            {section.bulletPoints && section.bulletPoints.length > 0 && (
              <ul className="space-y-2 pl-2 text-sm sm:text-[15px]">
                {section.bulletPoints.map((bp, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2 text-gray-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#04AA6D] mt-2 shrink-0" />
                    <span
                      dangerouslySetInnerHTML={{
                        __html: bp
                          .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-gray-900">$1</strong>')
                          .replace(/`([^`]+)`/g, '<code class="bg-gray-100 text-emerald-800 px-1.5 py-0.5 rounded text-xs font-mono font-semibold border border-gray-200">$1</code>'),
                      }}
                    />
                  </li>
                ))}
              </ul>
            )}

            {/* Callout Boxes */}
            {section.calloutText && (
              <div
                className={`p-4 rounded-r-md border-l-4 text-sm leading-relaxed flex items-start gap-3 ${
                  section.calloutType === 'warning'
                    ? 'bg-amber-50/80 border-amber-500 text-amber-900'
                    : section.calloutType === 'tip'
                    ? 'bg-emerald-50/80 border-emerald-500 text-emerald-900'
                    : section.calloutType === 'info'
                    ? 'bg-blue-50/80 border-blue-500 text-blue-900'
                    : 'bg-gray-50 border-gray-500 text-gray-800'
                }`}
              >
                {section.calloutType === 'warning' && (
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                )}
                {section.calloutType === 'tip' && (
                  <Lightbulb className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                )}
                {section.calloutType === 'info' && (
                  <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                )}
                {!section.calloutType || section.calloutType === 'note' ? (
                  <HelpCircle className="w-5 h-5 text-gray-600 shrink-0 mt-0.5" />
                ) : null}

                <div
                  className="space-y-1"
                  dangerouslySetInnerHTML={{
                    __html: section.calloutText
                      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold">$1</strong>')
                      .replace(/`([^`]+)`/g, '<code class="bg-white/80 px-1 py-0.5 rounded text-xs font-mono font-semibold">$1</code>'),
                  }}
                />
              </div>
            )}

            {/* Comparison Table */}
            {section.comparisonTable && (
              <div className="my-4 overflow-x-auto rounded-lg border border-gray-200 shadow-2xs">
                <table className="w-full text-left text-xs sm:text-sm border-collapse font-sans">
                  <thead>
                    <tr className="bg-[#f1f5f9] text-gray-900 font-bold border-b border-gray-200">
                      {section.comparisonTable.headers.map((h, hIdx) => (
                        <th key={hIdx} className="px-3.5 py-2.5 border-r border-gray-200 last:border-r-0">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {section.comparisonTable.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className="px-3.5 py-2.5 text-gray-700 border-r border-gray-100 last:border-r-0 align-top"
                          >
                            <span
                              dangerouslySetInnerHTML={{
                                __html: cell
                                  .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-gray-900">$1</strong>')
                                  .replace(/`([^`]+)`/g, '<code class="bg-gray-100 text-emerald-800 px-1 py-0.5 rounded text-xs font-mono font-semibold">$1</code>'),
                              }}
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Code Examples */}
            {section.codeExamples && section.codeExamples.length > 0 && (
              <div className="space-y-4 my-4">
                {section.codeExamples.map((ex, exIdx) => (
                  <div
                    key={exIdx}
                    className="rounded-lg border border-gray-200 bg-white overflow-hidden shadow-2xs"
                  >
                    <div className="bg-[#f8fafc] px-4 py-2.5 border-b border-gray-200 flex items-center justify-between">
                      <span className="text-xs font-bold text-gray-800">
                        Example: {ex.title}
                      </span>
                    </div>

                    <div className="p-4 bg-[#1e293b] text-emerald-300 font-mono text-xs sm:text-sm overflow-x-auto whitespace-pre leading-relaxed">
                      {ex.query}
                    </div>

                    {ex.explanation && (
                      <div className="p-3 bg-gray-50 border-t border-gray-200 text-xs text-gray-600 space-y-1">
                        <span className="font-bold text-gray-800 block mb-1">
                          Query Breakdown:
                        </span>
                        {ex.explanation.map((exp, eIdx) => (
                          <div key={eIdx} className="flex items-start gap-1.5">
                            <span className="text-emerald-700 font-bold">•</span>
                            <span
                              dangerouslySetInnerHTML={{
                                __html: exp
                                  .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-gray-800">$1</strong>')
                                  .replace(/`([^`]+)`/g, '<code class="bg-gray-200 text-emerald-800 px-1 py-0.2 rounded font-mono font-semibold">$1</code>'),
                              }}
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Interactive Quiz / Practice Card */}
      {topic.quizzes && topic.quizzes.length > 0 && (
        <div id="topic-quiz-section" className="mt-12 p-6 bg-slate-50 border border-gray-200 rounded-xl">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <h3 className="text-base font-bold text-gray-900">
              Test Yourself With Exercises
            </h3>
          </div>

          <div className="space-y-6">
            {topic.quizzes.map((quiz, qIdx) => {
              const userAns = selectedAnswers[quiz.id];
              const isChecked = showResults[quiz.id];
              const isCorrect = userAns === quiz.correctAnswer;

              return (
                <div
                  key={quiz.id}
                  className="p-4 bg-white rounded-lg border border-gray-200 shadow-2xs space-y-3"
                >
                  <p className="text-sm font-semibold text-gray-900">
                    {qIdx + 1}. {quiz.question}
                  </p>

                  {quiz.options && (
                    <div className="space-y-2">
                      {quiz.options.map((opt, oIdx) => {
                        const isSelected = userAns === opt;
                        return (
                          <button
                            key={oIdx}
                            onClick={() => !isChecked && handleSelectOption(quiz.id, opt)}
                            disabled={isChecked}
                            className={`w-full text-left px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-all flex items-center justify-between border ${
                              isChecked
                                ? opt === quiz.correctAnswer
                                  ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold'
                                  : isSelected
                                  ? 'bg-rose-50 border-rose-400 text-rose-900'
                                  : 'bg-gray-50 border-gray-200 text-gray-400'
                                : isSelected
                                ? 'bg-emerald-50 border-[#04AA6D] text-emerald-900'
                                : 'bg-white hover:bg-gray-50 border-gray-200 text-gray-700'
                            }`}
                          >
                            <span>{opt}</span>
                            {isChecked && opt === quiz.correctAnswer && (
                              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Actions & Result Explanation */}
                  <div className="pt-2 flex items-center justify-between">
                    {!isChecked ? (
                      <button
                        onClick={() => handleCheckAnswer(quiz.id)}
                        disabled={!userAns}
                        className={`px-4 py-1.5 text-xs font-bold rounded transition-colors ${
                          userAns
                            ? 'bg-[#04AA6D] hover:bg-[#039860] text-white cursor-pointer'
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        Submit Answer »
                      </button>
                    ) : (
                      <div className="space-y-2 w-full">
                        <div
                          className={`p-3 rounded text-xs font-medium ${
                            isCorrect
                              ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                              : 'bg-rose-100 text-rose-900 border border-rose-300'
                          }`}
                        >
                          <span className="font-bold block mb-0.5">
                            {isCorrect ? 'Correct! 🎉' : 'Incorrect.'}
                          </span>
                          <span>{quiz.explanation}</span>
                        </div>

                        <button
                          onClick={() => handleResetQuiz(quiz.id)}
                          className="text-xs text-gray-500 hover:text-gray-800 underline"
                        >
                          Try again
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Key Takeaways Card */}
      {topic.keyTakeaways && topic.keyTakeaways.length > 0 && (
        <div className="mt-10 p-5 bg-emerald-50/60 border border-emerald-200 rounded-xl">
          <h3 className="text-sm font-bold text-emerald-950 uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            <span>Topic Summary & Key Takeaways</span>
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-emerald-900">
            {topic.keyTakeaways.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2 shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Completion Tracker Checkbox */}
      <div className="mt-8 p-4 bg-gray-50 border border-gray-200 rounded-lg flex items-center justify-between">
        <label className="flex items-center gap-2.5 cursor-pointer text-xs sm:text-sm font-medium text-gray-800">
          <input
            type="checkbox"
            checked={isCompleted}
            onChange={onToggleComplete}
            className="w-4 h-4 text-[#04AA6D] rounded focus:ring-emerald-500 border-gray-300 cursor-pointer"
          />
          <span>I have read and understood this topic</span>
        </label>

        {isCompleted && (
          <span className="inline-flex items-center gap-1 text-xs text-emerald-700 font-bold">
            <Check className="w-3.5 h-3.5" />
            <span>Marked Complete</span>
          </span>
        )}
      </div>

      {/* Bottom Prev / Next Navigation Bar */}
      <footer className="mt-8 pt-6 border-t border-gray-200 flex items-center justify-between gap-4">
        <button
          id="btn-prev-bottom"
          onClick={onPrev}
          disabled={!hasPrev}
          className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-md border transition-all ${
            hasPrev
              ? 'bg-white hover:bg-gray-100 text-gray-800 border-gray-300 shadow-2xs'
              : 'bg-gray-100 text-gray-300 border-gray-200 cursor-not-allowed'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Chapter</span>
        </button>

        <button
          id="btn-next-bottom"
          onClick={onNext}
          disabled={!hasNext}
          className={`inline-flex items-center gap-1.5 px-5 py-2 text-xs sm:text-sm font-bold rounded-md transition-all ${
            hasNext
              ? 'bg-[#04AA6D] hover:bg-[#039860] text-white shadow-xs'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          <span>Next Chapter</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </footer>
    </article>
  );
};
