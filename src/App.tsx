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
import { UploadModal } from './components/modals/UploadModal';
import { LightboxModal } from './components/modals/LightboxModal';
import { VideoModal } from './components/modals/VideoModal';
import { HelpModal } from './components/modals/HelpModal';

export const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [config, setConfig] = useState<SiteConfig>(initialSiteConfig);
  const [milestones, setMilestones] = useState<Milestone[]>(initialMilestones);
  const [galleryPhotos, setGalleryPhotos] = useState<GalleryPhoto[]>(initialGalleryPhotos);
  const [videos, setVideos] = useState<VideoMemory[]>(initialVideoMemories);
  const [familyMembers, setFamilyMembers] = useState<FamilyMemberMemory[]>(initialFamilyMemories);

  // Modals state
  const [uploadModal, setUploadModal] = useState<{
    isOpen: boolean;
    targetKey: string;
    targetTitle: string;
    isVideo: boolean;
  }>({
    isOpen: false,
    targetKey: '',
    targetTitle: '',
    isVideo: false,
  });

  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    currentIndex: number;
  }>({
    isOpen: false,
    currentIndex: 0,
  });

  const [selectedVideo, setSelectedVideo] = useState<VideoMemory | null>(null);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Load custom saved media on mount
  useEffect(() => {
    async function loadSavedMedia() {
      try {
        const savedMedia = await getAllSavedMedia();
        if (Object.keys(savedMedia).length === 0) return;

        // Apply hero image if exists
        if (savedMedia['hero_image']) {
          setConfig((prev) => ({ ...prev, heroImage: savedMedia['hero_image'] }));
        }

        // Apply milestones
        setMilestones((prev) =>
          prev.map((m) => {
            const saved = savedMedia[`milestone_${m.id}`];
            return saved ? { ...m, image: saved } : m;
          })
        );

        // Apply gallery photos
        setGalleryPhotos((prev) => {
          let updated = prev.map((p) => {
            const saved = savedMedia[p.id];
            return saved ? { ...p, image: saved } : p;
          });

          // Also check for custom added photos
          Object.keys(savedMedia).forEach((key) => {
            if (key.startsWith('gal_custom_') && !updated.find((p) => p.id === key)) {
              updated.push({
                id: key,
                title: 'Little Prince Memory',
                caption: 'Cherished baby moment',
                date: '2026',
                category: 'All Memories' as any,
                image: savedMedia[key],
                favorite: true,
              });
            }
          });

          return updated;
        });

        // Apply videos
        setVideos((prev) =>
          prev.map((v) => {
            const saved = savedMedia[`video_${v.id}`];
            return saved ? { ...v, videoSrc: saved } : v;
          })
        );

        // Apply family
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

  // Upload trigger helpers
  const handleOpenUpload = (key: string, title: string, isVideo: boolean = false) => {
    setUploadModal({
      isOpen: true,
      targetKey: key,
      targetTitle: title,
      isVideo,
    });
  };

  const handleMediaUploaded = (newUrl: string) => {
    const key = uploadModal.targetKey;

    if (key === 'hero_image') {
      setConfig((prev) => ({ ...prev, heroImage: newUrl }));
    } else if (key.startsWith('milestone_')) {
      const milestoneId = key.replace('milestone_', '');
      setMilestones((prev) =>
        prev.map((m) => (m.id === milestoneId ? { ...m, image: newUrl } : m))
      );
    } else if (key.startsWith('video_')) {
      const videoId = key.replace('video_', '');
      setVideos((prev) =>
        prev.map((v) => (v.id === videoId ? { ...v, videoSrc: newUrl } : v))
      );
      if (selectedVideo && selectedVideo.id === videoId) {
        setSelectedVideo((prev) => (prev ? { ...prev, videoSrc: newUrl } : null));
      }
    } else if (key.startsWith('family_')) {
      const familyId = key.replace('family_', '');
      setFamilyMembers((prev) =>
        prev.map((f) => (f.id === familyId ? { ...f, image: newUrl } : f))
      );
    } else {
      // Gallery photo (existing or new)
      setGalleryPhotos((prev) => {
        const exists = prev.find((p) => p.id === key);
        if (exists) {
          return prev.map((p) => (p.id === key ? { ...p, image: newUrl } : p));
        } else {
          return [
            {
              id: key,
              title: uploadModal.targetTitle || 'Precious Memory',
              caption: 'Special moment of our little prince',
              date: 'November 2026',
              category: 'Cute Smiles',
              image: newUrl,
              favorite: true,
            },
            ...prev,
          ];
        }
      });
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#070D18] text-slate-100 selection:bg-pastel-gold selection:text-slate-950">
      {/* Loading Intro Animation */}
      {showIntro && (
        <LoadingIntro
          onComplete={() => {
            setShowIntro(false);
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
          }}
        />
      )}

      {/* Top Navbar */}
      <Navbar
        onOpenHelp={() => setIsHelpOpen(true)}
        onQuickUpload={() => handleOpenUpload('hero_image', 'Hero Baby Photo')}
      />

      {/* Hero Section */}
      <HeroSection
        config={config}
        onExploreClick={() => scrollToSection('milestones')}
        onWatchVideosClick={() => scrollToSection('videos')}
        onUploadHeroPhoto={() => handleOpenUpload('hero_image', 'Hero Baby Photo')}
      />

      {/* Section 2: Little Note */}
      <LittleNoteSection noteText={config.heroNote} />

      {/* Section 3: Month-by-Month Milestones */}
      <TimelineSection
        milestones={milestones}
        onUploadPhoto={(key, title) => handleOpenUpload(key, title)}
      />

      {/* Section 4: Photo Gallery */}
      <GallerySection
        photos={galleryPhotos}
        onPhotoClick={(index) => setLightboxState({ isOpen: true, currentIndex: index })}
        onUploadPhoto={(key, title) => handleOpenUpload(key, title)}
      />

      {/* Section 5: Video Memories */}
      <VideoSection
        videos={videos}
        onVideoClick={(vid) => setSelectedVideo(vid)}
        onUploadVideo={(key, title) => handleOpenUpload(key, title, true)}
      />

      {/* Section 6: Family Love */}
      <FamilySection
        familyMembers={familyMembers}
        onUploadPhoto={(key, title) => handleOpenUpload(key, title)}
      />

      {/* Section 7: Birthday Celebration */}
      <BirthdaySection birthdayDate={config.birthdayDate} />

      {/* Section 8: Wishes */}
      <WishesSection />

      {/* Section 9: Footer */}
      <FooterSection />

      {/* Background Lullaby Music Box */}
      <MusicPlayer />

      {/* Upload & Replacement Modal */}
      <UploadModal
        isOpen={uploadModal.isOpen}
        onClose={() => setUploadModal((prev) => ({ ...prev, isOpen: false }))}
        targetKey={uploadModal.targetKey}
        targetTitle={uploadModal.targetTitle}
        isVideo={uploadModal.isVideo}
        onSuccess={handleMediaUploaded}
      />

      {/* Fullscreen Lightbox Modal */}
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
        onTriggerUpload={(key, title) => {
          setLightboxState((prev) => ({ ...prev, isOpen: false }));
          handleOpenUpload(key, title);
        }}
      />

      {/* Video Playback Modal */}
      <VideoModal
        video={selectedVideo}
        isOpen={Boolean(selectedVideo)}
        onClose={() => setSelectedVideo(null)}
        onTriggerUpload={(key, title) => {
          setSelectedVideo(null);
          handleOpenUpload(key, title, true);
        }}
      />

      {/* Help & Upload Instructions Guide */}
      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
    </div>
  );
};
