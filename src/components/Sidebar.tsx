import React from 'react';
import { Chapter, Topic } from '../types';
import { BookOpen, Search, CheckCircle2, Circle, Database, Sparkles, ChevronRight, ChevronDown } from 'lucide-react';

interface SidebarProps {
  chapters: Chapter[];
  currentTopic: Topic;
  onSelectTopic: (topic: Topic) => void;
  completedTopicIds: Set<string>;
  onToggleComplete: (topicId: string) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  onOpenSampleTable: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  chapters,
  currentTopic,
  onSelectTopic,
  completedTopicIds,
  onToggleComplete,
  isOpenMobile,
  onCloseMobile,
  onOpenSampleTable,
}) => {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [collapsedChapters, setCollapsedChapters] = React.useState<Record<string, boolean>>({});

  const toggleChapterCollapse = (chapterId: string) => {
    setCollapsedChapters(prev => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  };

  const totalTopicsCount = chapters.reduce((acc, ch) => acc + ch.topics.length, 0);
  const completedCount = completedTopicIds.size;
  const progressPercent = Math.round((completedCount / (totalTopicsCount || 1)) * 100);

  // Filter topics based on search query
  const filteredChapters = chapters.map(ch => {
    if (!searchQuery.trim()) return ch;
    const q = searchQuery.toLowerCase();
    const filteredTopics = ch.topics.filter(
      t =>
        t.title.toLowerCase().includes(q) ||
        t.topicNumber.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        (t.subtitle && t.subtitle.toLowerCase().includes(q))
    );
    return {
      ...ch,
      topics: filteredTopics,
    };
  }).filter(ch => ch.topics.length > 0 || !searchQuery.trim());

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          id="sidebar-backdrop"
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs md:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Main Sidebar Container */}
      <aside
        id="chapters-sidebar"
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col w-72 sm:w-80 bg-[#f7f9fa] border-r border-[#e2e8f0] transition-transform duration-200 ease-in-out md:translate-x-0 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Header: Brand & Progress */}
        <div className="p-4 border-b border-[#e2e8f0] bg-[#ffffff] shrink-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-md bg-[#04AA6D] flex items-center justify-center text-white font-black text-xs shadow-xs">
                W3
              </div>
              <div>
                <h1 className="font-bold text-gray-900 text-sm tracking-tight leading-tight">
                  CS Tutorial Suite
                </h1>
                <p className="text-[11px] text-gray-500 font-medium">
                  Python Files & SQL Reference
                </p>
              </div>
            </div>

            <button
              id="btn-inspect-sample-db"
              onClick={onOpenSampleTable}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-md border border-emerald-200 transition-colors cursor-pointer"
              title="Inspect StudentDB SQL tables and Python data files"
            >
              <Database className="w-3.5 h-3.5" />
              <span>Data Files</span>
            </button>
          </div>

          {/* Progress Tracker */}
          <div className="mt-3.5 pt-3 border-t border-gray-100">
            <div className="flex items-center justify-between text-xs text-gray-600 mb-1.5 font-medium">
              <span>Learning Progress</span>
              <span className="font-semibold text-emerald-700">{progressPercent}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-[#04AA6D] h-1.5 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Search Box */}
          <div className="mt-3 relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              id="sidebar-topic-search"
              type="text"
              placeholder="Search topics, clauses, functions..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-md text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#04AA6D] focus:border-[#04AA6D] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-gray-400 hover:text-gray-600 px-1 bg-gray-200 rounded"
              >
                ESC
              </button>
            )}
          </div>
        </div>

        {/* Topic Navigation Scrollable List */}
        <nav
          id="sidebar-navigation-list"
          className="flex-1 overflow-y-auto px-2 py-3 space-y-4 text-xs select-none"
        >
          {filteredChapters.map(chapter => {
            const isCollapsed = Boolean(collapsedChapters[chapter.id]);
            const chCompletedCount = chapter.topics.filter(t => completedTopicIds.has(t.id)).length;

            return (
              <div key={chapter.id} className="space-y-1">
                {/* Chapter Title Collapsible Header */}
                <button
                  id={`chapter-heading-${chapter.id}`}
                  onClick={() => toggleChapterCollapse(chapter.id)}
                  className="w-full flex items-center justify-between px-2.5 py-2 text-left font-bold text-gray-900 hover:bg-gray-200/70 rounded-md transition-colors group"
                >
                  <div className="flex items-center gap-2 truncate">
                    <BookOpen className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span className="truncate text-xs text-gray-800">
                      Ch {chapter.number}: {chapter.title.replace(`Chapter ${chapter.number} - `, '')}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[10px] font-semibold text-gray-400 bg-gray-200/80 px-1.5 py-0.5 rounded">
                      {chCompletedCount}/{chapter.topics.length}
                    </span>
                    {isCollapsed ? (
                      <ChevronRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-gray-700" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5 text-gray-400 group-hover:text-gray-700" />
                    )}
                  </div>
                </button>

                {/* Topics inside this chapter */}
                {!isCollapsed && (
                  <div className="space-y-0.5 pl-1.5 pr-0.5">
                    {chapter.topics.map(topic => {
                      const isCurrent = currentTopic.id === topic.id;
                      const isDone = completedTopicIds.has(topic.id);

                      return (
                        <div
                          key={topic.id}
                          className={`group flex items-center justify-between rounded-md transition-all ${
                            isCurrent
                              ? 'bg-[#04AA6D] text-white font-medium shadow-xs'
                              : 'text-gray-700 hover:bg-gray-200/60 hover:text-gray-900'
                          }`}
                        >
                          <button
                            id={`nav-topic-${topic.id}`}
                            onClick={() => {
                              onSelectTopic(topic);
                              if (isOpenMobile) onCloseMobile();
                            }}
                            className="flex-1 text-left px-2.5 py-1.5 flex items-center gap-2 truncate"
                          >
                            <span
                              className={`text-[11px] font-mono shrink-0 ${
                                isCurrent ? 'text-emerald-100 font-bold' : 'text-gray-400'
                              }`}
                            >
                              {topic.topicNumber}
                            </span>
                            <span className="truncate text-xs">{topic.title}</span>
                          </button>

                          {/* Completed Status Check Toggle */}
                          <button
                            id={`check-complete-${topic.id}`}
                            onClick={e => {
                              e.stopPropagation();
                              onToggleComplete(topic.id);
                            }}
                            className={`p-1.5 mr-1 rounded-sm transition-colors ${
                              isCurrent
                                ? 'hover:bg-emerald-700/50 text-white'
                                : 'text-gray-300 hover:text-emerald-600'
                            }`}
                            title={isDone ? 'Mark as unread' : 'Mark as read'}
                          >
                            {isDone ? (
                              <CheckCircle2
                                className={`w-3.5 h-3.5 ${
                                  isCurrent ? 'text-white' : 'text-emerald-600'
                                }`}
                              />
                            ) : (
                              <Circle className="w-3.5 h-3.5 text-gray-300 group-hover:text-gray-400" />
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-[#e2e8f0] bg-white text-[11px] text-gray-500 flex items-center justify-between shrink-0">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Interactive SQL Engine</span>
          </span>
          <span className="font-mono text-gray-400">100% Client-Side</span>
        </div>
      </aside>
    </>
  );
};
