import React, { useCallback, useState } from 'react';
import { WorkId, WordItem } from './types';
import { AudioProvider } from './context/AudioContext';
import { NotebookProvider } from './context/NotebookContext';
import { AiChatProvider } from './context/AiChatContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { AboutView } from './components/AboutView';
import { WorkView } from './components/WorkView';
import { NotebookView } from './components/notebook/NotebookView';
import { FeedbackView } from './components/feedback/FeedbackView';
import { DataManagerModal } from './components/DataManagerModal';
import { WordLookupModal } from './components/reader/WordLookupModal';
import { AiChatModal } from './components/chat/AiChatModal';
import { TeachingAssistantView } from './components/teaching-assistant/TeachingAssistantView';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [activeWorkId, setActiveWorkId] = useState<WorkId>('hamlet');
  const [targetParagraphId, setTargetParagraphId] = useState<string | null>(null);
  const [isDataManagerOpen, setIsDataManagerOpen] = useState(false);
  const [globalModalWord, setGlobalModalWord] = useState<{ word: WordItem; workId: WorkId } | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const closeSidebar = useCallback(() => setIsSidebarOpen(false), []);

  const handleSelectTab = (tab: string, workId?: WorkId) => {
    setCurrentTab(tab);
    if (workId) {
      setActiveWorkId(workId);
    }
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartReading = (workId: WorkId = 'hamlet') => {
    setActiveWorkId(workId);
    setCurrentTab('work');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToParagraph = (workId: WorkId, paragraphId: string) => {
    setActiveWorkId(workId);
    setCurrentTab('work');
    setTargetParagraphId(paragraphId);
  };

  return (
    <AudioProvider>
      <NotebookProvider>
        <AiChatProvider>
          <div className="min-h-screen flex flex-col bg-[#F7F3EB] text-[#302A25] font-sans selection:bg-[#E8DDCE] selection:text-[#302A25]">
          
          {/* Navigation Bar */}
          <Navbar
            currentTab={currentTab}
            onSelectTab={handleSelectTab}
            onOpenDataManager={() => setIsDataManagerOpen(true)}
            sidebarOpen={isSidebarOpen}
            onToggleSidebar={() => setIsSidebarOpen((open) => !open)}
          />

          <div className="flex-1 flex">
            {/* Sidebar Navigation */}
            <Sidebar
              currentTab={currentTab}
              activeWorkId={activeWorkId}
              onSelectTab={handleSelectTab}
              mobileOpen={isSidebarOpen}
              onCloseMobile={closeSidebar}
            />

            <div className="flex-1 min-w-0 flex flex-col">
              {/* Main Body */}
              <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
                {currentTab === 'home' && (
                  <HomeView
                    onStartReading={handleStartReading}
                    onSelectTab={handleSelectTab}
                  />
                )}

                {currentTab === 'about' && (
                  <AboutView
                    onSelectTab={handleSelectTab}
                  />
                )}

                {currentTab === 'work' && (
                  <WorkView
                    key={activeWorkId}
                    workId={activeWorkId}
                    targetParagraphId={targetParagraphId}
                  />
                )}

                {currentTab === 'notebook' && (
                  <NotebookView
                    onJumpToParagraph={handleJumpToParagraph}
                    onOpenWordLookup={(word, wId) => setGlobalModalWord({ word, workId: wId })}
                  />
                )}

                {currentTab === 'feedback' && (
                  <FeedbackView />
                )}

                {currentTab === 'teaching-assistant' && (
                  <TeachingAssistantView />
                )}
              </main>

              {/* Footer */}
              <Footer onSelectTab={handleSelectTab} />
            </div>
          </div>

          {/* Data Manager Transparency Modal */}
          <DataManagerModal
            isOpen={isDataManagerOpen}
            onClose={() => setIsDataManagerOpen(false)}
          />

          {/* Global Word Lookup Modal (if opened from notebook or search) */}
          {globalModalWord && (
            <WordLookupModal
              word={globalModalWord.word}
              workId={globalModalWord.workId}
              onClose={() => setGlobalModalWord(null)}
              onJumpToParagraph={(pId) => handleJumpToParagraph(globalModalWord.workId, pId)}
            />
          )}

          {/* AI Academic Assistant Chat Modal & Floating Button */}
          <AiChatModal />

        </div>
        </AiChatProvider>
      </NotebookProvider>
    </AudioProvider>
  );
}
