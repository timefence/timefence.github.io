import { useCallback, useState } from 'react';
import { DownloadSection } from './components/DownloadSection';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PrivacySection } from './components/PrivacySection';
import { ScreenshotModal } from './components/ScreenshotModal';
import { SCREENSHOTS, type ScreenshotAsset } from './data/timefence';
import { LanguageProvider } from './i18n/LanguageContext';
import {
  findScreenshotIndexById,
  getNextScreenshotIndex,
  getPrevScreenshotIndex,
} from './utils/gallery';

export default function App() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleInspectScreenshot = useCallback((screenshot: ScreenshotAsset) => {
    const idx = findScreenshotIndexById(SCREENSHOTS, screenshot.id);
    setActiveIndex(idx >= 0 ? idx : 0);
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const handlePrevModal = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : getPrevScreenshotIndex(prev, SCREENSHOTS.length)
    );
  }, []);

  const handleNextModal = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : getNextScreenshotIndex(prev, SCREENSHOTS.length)
    );
  }, []);

  const activeScreenshot =
    activeIndex !== null ? SCREENSHOTS[activeIndex] ?? null : null;

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#0B1120] text-[#F8FAFC] flex flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection onInspectScreenshot={handleInspectScreenshot} />
          <FeaturesSection onInspectScreenshot={handleInspectScreenshot} />
          <PrivacySection />
          <DownloadSection />
        </main>
        <Footer />
        <ScreenshotModal
          screenshot={activeScreenshot}
          currentIndex={activeIndex ?? 0}
          totalCount={SCREENSHOTS.length}
          onClose={handleCloseModal}
          onPrev={handlePrevModal}
          onNext={handleNextModal}
        />
      </div>
    </LanguageProvider>
  );
}
