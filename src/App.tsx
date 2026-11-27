import React, { useState, useEffect } from 'react';
import {
  initialSiteConfig,
  initialMilestones,
  initialGalleryPhotos,
  initialVideoMemories,
  initialFamilyMemories,
} from './data/memories';
import {
  SiteConfig,
  Milestone,
  GalleryPhoto,
  VideoMemory,
  FamilyMemberMemory,
} from './types';
import { getAllSavedMedia } from './utils/mediaStorage';
import { LoadingIntro } from './components/common/LoadingIntro';
import { MusicPlayer } from './components/common/MusicPlayer';
import { Navbar } from './components/common/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { LittleNoteSection } from './components/sections/LittleNoteSection';
import { TimelineSection } from './components/sections/TimelineSection';
import { GallerySection } from './components/sections/GallerySection';
import { VideoSection } from './components/sections/VideoSection';
import { FamilySection } from './components/sections/FamilySection';
import { BirthdaySection } from './components/sections/BirthdaySection';
import { WishesSection } from './components/sections/WishesSection';
import { FooterSection } from './components/sections/FooterSection';
import { LightboxModal } from './components/modals/LightboxModal';
import { VideoModal } from './components/modals/VideoModal';

export const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [config, setConfig] = useState<SiteConfig>(initialSiteConfig);
  const [milestones, setMilestones] = useState<Milestone[]>(initialMilestones);
  const [galleryPhotos, setGalleryPhotos] = useState<GalleryPhoto[]>(initialGalleryPhotos);
  const [videos, setVideos] = useState<VideoMemory[]>(initialVideoMemories);
  const [familyMembers, setFamilyMembers] = useState<FamilyMemberMemory[]>(initialFamilyMemories);

  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    currentIndex: number;
  }>({
    isOpen: false,
    currentIndex: 0,
  });

  const [selectedVideo, setSelectedVideo] = useState<VideoMemory | null>(null);

  useEffect(() => {
    async function loadSavedMedia() {
      try {
        const savedMedia = await getAllSavedMedia();
        if (Object.keys(savedMedia).length === 0) return;

        if (savedMedia['hero_image']) {
          setConfig((prev) => ({ ...prev, heroImage: savedMedia['hero_image'] }));
        }

        setMilestones((prev) =>
          prev.map((m) => {
            const saved = savedMedia[`milestone_${m.id}`];
            return saved ? { ...m, image: saved } : m;
          })
        );

        setGalleryPhotos((prev) =>
          prev.map((p) => {
            const saved = savedMedia[p.id];
            return saved ? { ...p, image: saved } : p;
          })
        );

        setVideos((prev) =>
          prev.map((v) => {
            const saved = savedMedia[`video_${v.id}`];
            return saved ? { ...v, videoSrc: saved } : v;
          })
        );

        setFamilyMembers((prev) =>
          prev.map((f) => {
            const saved = savedMedia[`family_${f.id}`];
            return saved ? { ...f, image: saved } : f;
          })
        );
      } catch (e) {
        console.error('Error loading saved media:', e);
      }
    }
    loadSavedMedia();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Khali functions taake purane components error na dein
  const dummyUpload = () => { };
  const dummyOpenHelp = () => { };

  return (
    <div className="relative min-h-screen bg-[#070D18] text-slate-100 selection:bg-pastel-gold selection:text-slate-950">
      {showIntro && (
        <LoadingIntro
          onComplete={() => {
            setShowIntro(false);
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
          }}
        />
      )}

      <Navbar onOpenHelp={dummyOpenHelp} onQuickUpload={dummyUpload} />

      <HeroSection
        config={config}
        onExploreClick={() => scrollToSection('milestones')}
        onWatchVideosClick={() => scrollToSection('videos')}
        onUploadHeroPhoto={dummyUpload}
      />

      <LittleNoteSection noteText={config.heroNote} />

      <TimelineSection
        milestones={milestones}
        onUploadPhoto={dummyUpload}
      />

      <GallerySection
        photos={galleryPhotos}
        onPhotoClick={(index) => setLightboxState({ isOpen: true, currentIndex: index })}
        onUploadPhoto={dummyUpload}
      />

      <VideoSection
        videos={videos}
        onVideoClick={(vid) => setSelectedVideo(vid)}
        onUploadVideo={dummyUpload}
      />

      <FamilySection
        familyMembers={familyMembers}
        onUploadPhoto={dummyUpload}
      />

      <BirthdaySection birthdayDate={config.birthdayDate} />

      <WishesSection />

      <FooterSection />

      <MusicPlayer />

      <LightboxModal
        photos={galleryPhotos}
        currentIndex={lightboxState.currentIndex}
        isOpen={lightboxState.isOpen}
        onClose={() => setLightboxState((prev) => ({ ...prev, isOpen: false }))}
        onPrev={() =>
          setLightboxState((prev) => ({
            ...prev,
            currentIndex:
              prev.currentIndex > 0 ? prev.currentIndex - 1 : galleryPhotos.length - 1,
          }))
        }
        onNext={() =>
          setLightboxState((prev) => ({
            ...prev,
            currentIndex:
              prev.currentIndex < galleryPhotos.length - 1 ? prev.currentIndex + 1 : 0,
          }))
        }
        onTriggerUpload={dummyUpload}
      />

      <VideoModal
        video={selectedVideo}
        isOpen={Boolean(selectedVideo)}
        onClose={() => setSelectedVideo(null)}
        onTriggerUpload={dummyUpload}
      />
    </div>
  );
};