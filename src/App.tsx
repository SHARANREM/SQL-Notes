import { useState, useEffect, useMemo } from 'react';
import { CHAPTERS_DATA } from './data/chaptersData';
import { Topic } from './types';
import { Sidebar } from './components/Sidebar';
import { TopicView } from './components/TopicView';
import { TableViewerModal } from './components/TableViewerModal';
import { Menu, Database } from 'lucide-react';

export default function App() {
  // Flatten all topics for sequential navigation
  const allTopics: Topic[] = useMemo(() => {
    return CHAPTERS_DATA.flatMap(ch => ch.topics);
  }, []);

  // Current active topic state
  const [currentTopicId, setCurrentTopicId] = useState<string>(() => {
    const saved = localStorage.getItem('sql_active_topic_id');
    if (saved && allTopics.some(t => t.id === saved)) {
      return saved;
    }
    return allTopics[0]?.id || '10.1-introduction';
  });

  // Track completed topics
  const [completedTopicIds, setCompletedTopicIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('sql_completed_topics');
      if (saved) {
        return new Set(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
    return new Set();
  });

  // Mobile sidebar state
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Sample database modal state
  const [isTableModalOpen, setIsTableModalOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('sql_active_topic_id', currentTopicId);
  }, [currentTopicId]);

  useEffect(() => {
    localStorage.setItem('sql_completed_topics', JSON.stringify(Array.from(completedTopicIds)));
  }, [completedTopicIds]);

  const currentTopic = useMemo(() => {
    return allTopics.find(t => t.id === currentTopicId) || allTopics[0];
  }, [allTopics, currentTopicId]);

  const currentIndex = allTopics.findIndex(t => t.id === currentTopic.id);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < allTopics.length - 1;

  const handlePrev = () => {
    if (hasPrev) {
      const prevTopic = allTopics[currentIndex - 1];
      setCurrentTopicId(prevTopic.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    if (hasNext) {
      const nextTopic = allTopics[currentIndex + 1];
      setCurrentTopicId(nextTopic.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleComplete = (topicId?: string) => {
    const targetId = topicId || currentTopic.id;
    setCompletedTopicIds(prev => {
      const next = new Set(prev);
      if (next.has(targetId)) {
        next.delete(targetId);
      } else {
        next.add(targetId);
      }
      return next;
    });
  };

  // Keyboard navigation shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'ArrowLeft' && hasPrev) {
        handlePrev();
      } else if (e.key === 'ArrowRight' && hasNext) {
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasPrev, hasNext, currentIndex]);

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#282a35] font-sans antialiased flex flex-col md:flex-row">
      {/* Mobile Floating Trigger Buttons (Only on narrow screens when top nav is absent) */}
      <div className="md:hidden fixed top-3 right-3 z-30 flex items-center gap-2">
        <button
          id="btn-mobile-open-db"
          onClick={() => setIsTableModalOpen(true)}
          className="p-2.5 bg-white text-emerald-800 rounded-full shadow-md border border-emerald-200 hover:bg-emerald-50 transition-transform active:scale-95"
          title="Inspect sample database"
        >
          <Database className="w-4 h-4" />
        </button>

        <button
          id="btn-mobile-open-sidebar"
          onClick={() => setIsMobileSidebarOpen(true)}
          className="p-2.5 bg-[#04AA6D] text-white rounded-full shadow-md hover:bg-[#039860] transition-transform active:scale-95"
          title="Open Chapter Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Left Navigation Sidebar for all Chapters (NO TOP NAV) */}
      <Sidebar
        chapters={CHAPTERS_DATA}
        currentTopic={currentTopic}
        onSelectTopic={topic => {
          setCurrentTopicId(topic.id);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        completedTopicIds={completedTopicIds}
        onToggleComplete={handleToggleComplete}
        isOpenMobile={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
        onOpenSampleTable={() => setIsTableModalOpen(true)}
      />

      {/* Main Content Area (Offset by left sidebar width on desktop) */}
      <main
        id="main-w3schools-content"
        className="flex-1 md:pl-72 sm:md:pl-80 min-h-screen bg-white transition-all"
      >
        <TopicView
          topic={currentTopic}
          onPrev={handlePrev}
          onNext={handleNext}
          hasPrev={hasPrev}
          hasNext={hasNext}
          isCompleted={completedTopicIds.has(currentTopic.id)}
          onToggleComplete={() => handleToggleComplete(currentTopic.id)}
          onOpenSampleTable={() => setIsTableModalOpen(true)}
        />
      </main>

      {/* Sample Database Schema & Data Modal */}
      <TableViewerModal
        isOpen={isTableModalOpen}
        onClose={() => setIsTableModalOpen(false)}
      />
    </div>
  );
}
