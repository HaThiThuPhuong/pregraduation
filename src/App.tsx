import React, { useState, useEffect } from 'react';
import { HeaderNav } from './components/HeaderNav';
import { HeroSection } from './components/HeroSection';
import { FilmStripSection } from './components/FilmStripSection';
import { DetailsAndMapSection } from './components/DetailsAndMapSection';
import { RsvpFormSection } from './components/RsvpFormSection';
import { GiftBoxesModal } from './components/GiftBoxesModal';
import { OpeningCurtainScreen } from './components/OpeningCurtainScreen';
import { CalendarSection } from './components/CalendarSection';
import { HeartfeltNoteSection } from './components/HeartfeltNoteSection';
import { Footer } from './components/Footer';
import { HostDriveSyncModal } from './components/HostDriveSyncModal';
import { DEFAULT_PARTY_INFO, FILM_PHOTOS, INITIAL_RSVP_LIST } from './data/defaultData';
import { PartyInfo, RsvpRecord, FilmPhoto, GiftBoxSettings, SectionId } from './types';
import { Sparkles } from 'lucide-react';
import { fetchDrivePhotos } from './utils/driveSync';
import { soundManager } from './utils/audio';
import { fireGiftPopConfetti } from './utils/confetti';

function mergeWishesLists(primary: RsvpRecord[], secondary: RsvpRecord[]): RsvpRecord[] {
  const merged: RsvpRecord[] = [];
  const addUnique = (item: RsvpRecord) => {
    if (!item || typeof item.name !== 'string' || typeof item.wishes !== 'string') return;
    const normName = item.name.trim().toLowerCase();
    const normWish = item.wishes.trim().slice(0, 40).toLowerCase();
    const exists = merged.some(
      (m) =>
        (m.id && item.id && m.id === item.id) ||
        (m.name.trim().toLowerCase() === normName &&
          m.wishes.trim().slice(0, 40).toLowerCase() === normWish)
    );
    if (!exists) merged.push(item);
  };
  primary.forEach(addUnique);
  secondary.forEach(addUnique);
  return merged;
}

export default function App() {
  const [partyInfo, setPartyInfo] = useState<PartyInfo>(() => {
    try {
      const savedAvatar = localStorage.getItem('graduation_avatar_url_v1');
      const savedCutout = localStorage.getItem('graduation_avatar_cutout_url_v1');
      return {
        ...DEFAULT_PARTY_INFO,
        ...(savedAvatar ? { avatarUrl: savedAvatar } : {}),
        ...(savedCutout !== null ? { avatarCutoutUrl: savedCutout } : {}),
      };
    } catch {
      return DEFAULT_PARTY_INFO;
    }
  });

  const [filmPhotos, setFilmPhotos] = useState<FilmPhoto[]>(() => {
    try {
      const saved = localStorage.getItem('graduation_film_photos_v4');
      return saved ? JSON.parse(saved) : FILM_PHOTOS;
    } catch {
      return FILM_PHOTOS;
    }
  });

  const [openingPhotos, setOpeningPhotos] = useState<[string, string]>(() => {
    try {
      const saved = localStorage.getItem('graduation_opening_photos_v1');
      return saved ? JSON.parse(saved) : ['/images/photo-1.jpg', '/images/photo-2.jpg'];
    } catch {
      return ['/images/photo-1.jpg', '/images/photo-2.jpg'];
    }
  });

  const [ilyPhotos, setIlyPhotos] = useState<[string, string]>(() => {
    try {
      const saved = localStorage.getItem('graduation_ily_photos_v1');
      return saved ? JSON.parse(saved) : ['/images/photo-1.jpg', '/images/photo-2.jpg'];
    } catch {
      return ['/images/photo-1.jpg', '/images/photo-2.jpg'];
    }
  });

  const [wishes, setWishes] = useState<RsvpRecord[]>(() => {
    try {
      const isCleared = localStorage.getItem('graduation_wishes_cleared_v2');
      if (!isCleared) {
        localStorage.removeItem('graduation_rsvp_wishes');
        localStorage.setItem('graduation_wishes_cleared_v2', 'true');
        return [];
      }
      const saved = localStorage.getItem('graduation_rsvp_wishes');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [showOpeningCurtain, setShowOpeningCurtain] = useState(true);
  const [newlyAddedId, setNewlyAddedId] = useState<string | null>(null);
  const [isGiftModalOpen, setIsGiftModalOpen] = useState(() => {
    try {
      return (
        window.location.search.includes('hopqua=1') ||
        window.location.hash === '#hop-qua'
      );
    } catch {
      return false;
    }
  });
  const [notification, setNotification] = useState<string | null>(null);
  const [isHostSyncOpen, setIsHostSyncOpen] = useState<boolean>(() => {
    try {
      return window.location.hash === '#cai-dat';
    } catch {
      return false;
    }
  });
  const [giftBoxSettings, setGiftBoxSettings] = useState<GiftBoxSettings>(() => {
    try {
      const saved = localStorage.getItem('graduation_giftbox_settings_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.mode === 'hidden' || parsed?.mode === 'visible' || parsed?.mode === 'scheduled') {
          return { mode: parsed.mode, revealAt: parsed.revealAt || '' };
        }
      }
    } catch {}
    return { mode: 'hidden', revealAt: '' };
  });
  const [nowTs, setNowTs] = useState<number>(() => Date.now());

  // Sync avatarUrl & avatarCutoutUrl changes to localStorage
  useEffect(() => {
    try {
      if (partyInfo.avatarUrl) {
        localStorage.setItem('graduation_avatar_url_v1', partyInfo.avatarUrl);
      }
      if (partyInfo.avatarCutoutUrl !== undefined) {
        localStorage.setItem('graduation_avatar_cutout_url_v1', partyInfo.avatarCutoutUrl);
      }
    } catch {
      // Ignore
    }
  }, [partyInfo.avatarUrl, partyInfo.avatarCutoutUrl]);

  useEffect(() => {
    try {
      localStorage.setItem('graduation_film_photos_v4', JSON.stringify(filmPhotos));
    } catch {
      // Ignore
    }
  }, [filmPhotos]);

  useEffect(() => {
    try {
      localStorage.setItem('graduation_opening_photos_v1', JSON.stringify(openingPhotos));
    } catch {
      // Ignore
    }
  }, [openingPhotos]);

  useEffect(() => {
    try {
      localStorage.setItem('graduation_ily_photos_v1', JSON.stringify(ilyPhotos));
    } catch {
      // Ignore
    }
  }, [ilyPhotos]);

  useEffect(() => {
    try {
      localStorage.setItem('graduation_rsvp_wishes', JSON.stringify(wishes));
    } catch {
      // Ignore
    }
  }, [wishes]);

  // Real-time auto-synchronization with Google Drive folder:
  // Whenever the user uploads or replaces photos in Google Drive, the web interface reflects them!
  useEffect(() => {
    let isMounted = true;

    const syncPhotos = async () => {
      try {
        const driveResult = await fetchDrivePhotos(FILM_PHOTOS);
        if (!isMounted) return;

        if (driveResult.avatarUrl || driveResult.avatarCutoutUrl !== undefined) {
          setPartyInfo((prev) => {
            const nextAvatar = driveResult.avatarUrl ?? prev.avatarUrl;
            const nextCutout =
              driveResult.avatarCutoutUrl !== undefined
                ? driveResult.avatarCutoutUrl
                : prev.avatarCutoutUrl;

            if (prev.avatarUrl !== nextAvatar || prev.avatarCutoutUrl !== nextCutout) {
              return { ...prev, avatarUrl: nextAvatar, avatarCutoutUrl: nextCutout };
            }
            return prev;
          });
        }

        if (driveResult.openingPhotos) {
          const nextOpening = driveResult.openingPhotos;
          setOpeningPhotos((prev) =>
            prev[0] !== nextOpening[0] || prev[1] !== nextOpening[1] ? nextOpening : prev
          );
        }

        if (driveResult.ilyPhotos) {
          const nextIly = driveResult.ilyPhotos;
          setIlyPhotos((prev) =>
            prev[0] !== nextIly[0] || prev[1] !== nextIly[1] ? nextIly : prev
          );
        }

        if (driveResult.filmPhotos && driveResult.filmPhotos.length > 0) {
          const nextFilm = driveResult.filmPhotos;
          setFilmPhotos((prev) => {
            const hasChanged =
              prev.length !== nextFilm.length ||
              nextFilm.some(
                (p, i) =>
                  prev[i]?.imageUrl !== p.imageUrl ||
                  prev[i]?.frameNumber !== p.frameNumber ||
                  prev[i]?.caption !== p.caption
              );
            return hasChanged ? nextFilm : prev;
          });
        }

        if (driveResult.audioUrl !== undefined) {
          soundManager.setAudioTrackUrl(driveResult.audioUrl);
        }
      } catch (err) {
        console.warn('Auto sync drive photos error:', err);
      }
    };

    // Initial sync on mount
    syncPhotos();

    // Auto poll periodically (every 25 seconds) to catch new uploads on Google Drive
    const interval = setInterval(syncPhotos, 25000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  // Pre-warm official YouTube music player on mount so click-to-play works synchronously
  useEffect(() => {
    soundManager.initYouTubePlayer();
  }, []);

  // Fetch persisted wishes and Gift Box display settings from server
  useEffect(() => {
    fetch('/api/wishes')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.wishes)) {
          setWishes((prev) => mergeWishesLists(data.wishes, prev));
        }
        if (data.giftBoxSettings) {
          setGiftBoxSettings(data.giftBoxSettings);
          try {
            localStorage.setItem(
              'graduation_giftbox_settings_v1',
              JSON.stringify(data.giftBoxSettings)
            );
          } catch {}
        }
      })
      .catch((err) => console.warn('Wishes API load error:', err));
  }, []);

  // Re-evaluate scheduled reveal time every 15s when mode === 'scheduled'
  useEffect(() => {
    if (giftBoxSettings.mode !== 'scheduled') return;
    setNowTs(Date.now());
    const timer = setInterval(() => setNowTs(Date.now()), 15000);
    return () => clearInterval(timer);
  }, [giftBoxSettings.mode, giftBoxSettings.revealAt]);

  const isGiftBoxVisibleOnUi =
    giftBoxSettings.mode === 'visible' ||
    (giftBoxSettings.mode === 'scheduled' &&
      Boolean(giftBoxSettings.revealAt) &&
      nowTs >= new Date(giftBoxSettings.revealAt).getTime());

  const handleSaveGiftBoxSettings = async (next: GiftBoxSettings): Promise<boolean> => {
    setGiftBoxSettings(next);
    setNowTs(Date.now());
    try {
      localStorage.setItem('graduation_giftbox_settings_v1', JSON.stringify(next));
    } catch {}
    try {
      const res = await fetch('/api/giftbox-settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(next),
      });
      const data = await res.json();
      return Boolean(res.ok && data.success);
    } catch {
      return false;
    }
  };

  useEffect(() => {
    const checkHash = () => {
      if (window.location.search.includes('hopqua=1') || window.location.hash === '#hop-qua') {
        setIsGiftModalOpen(true);
      }
      if (window.location.hash === '#cai-dat') {
        setIsHostSyncOpen(true);
      }
    };
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  const SECTION_DOM_IDS: Record<SectionId, string> = {
    hero: 'hero',
    film: 'film-strip',
    calendar: 'graduation-calendar',
    venue: 'venue-details',
    note: 'heartfelt-note',
    rsvp: 'rsvp-form',
  };

  // Highlight active nav tab smoothly as user scrolls up/down
  useEffect(() => {
    if (showOpeningCurtain) return;

    const entries = Object.entries(SECTION_DOM_IDS) as [SectionId, string][];
    const observer = new IntersectionObserver(
      (observed) => {
        const visible = observed
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          const match = entries.find(([, domId]) => domId === visible.target.id);
          if (match) {
            setActiveSection(match[0]);
          }
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.15, 0.4, 0.7],
      }
    );

    entries.forEach(([, domId]) => {
      const el = document.getElementById(domId);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [showOpeningCurtain]);

  const scrollToSection = (section: SectionId) => {
    setActiveSection(section);
    const el = document.getElementById(SECTION_DOM_IDS[section]);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleScrollToRsvp = () => {
    scrollToSection('rsvp');
  };

  const handleAddRsvp = async (newRecord: RsvpRecord) => {
    // 1. Optimistic UI update
    setWishes((prev) => [newRecord, ...prev]);
    setNewlyAddedId(newRecord.id);

    // Play celebration sound & confetti without auto-opening the gift box modal
    soundManager.playSuccessFanfare();
    fireGiftPopConfetti(0.5, 0.45);

    // 2. Post to server to save in wishes.json & Excel
    try {
      const res = await fetch('/api/wishes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newRecord),
      });
      const data = await res.json();
      if (data.success && data.record) {
        setNewlyAddedId(data.record.id);
      }
    } catch (err) {
      console.warn('Error saving wish to server:', err);
    }

    setNotification('🎉 Lời chúc của bạn đã được gửi & đặt vào Hộp Quà Kỷ Niệm! 💌');
    setTimeout(() => {
      setNotification(null);
    }, 4500);
  };

  return (
    <div className="min-h-screen bg-rose-50/30 text-stone-800 flex flex-col font-sans selection:bg-rose-200 selection:text-rose-900 relative overflow-x-clip">
      {/* Auto-opening Pre-Entry Curtain Page (stays locked to 1 viewport) */}
      {showOpeningCurtain && (
        <OpeningCurtainScreen
          partyInfo={partyInfo}
          openingPhotos={openingPhotos}
          onComplete={() => setShowOpeningCurtain(false)}
        />
      )}

      {/* Top Notification Toast */}
      {notification && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-stone-900/90 text-white text-xs sm:text-sm font-semibold shadow-2xl backdrop-blur-md flex items-center gap-2 border border-rose-500/50 animate-bounce">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>{notification}</span>
        </div>
      )}

      {/* Sticky Top Header + Mobile Quick Switcher */}
      <HeaderNav
        activeSection={activeSection}
        onSelectSection={scrollToSection}
      />

      {/* Condensed Full-Screen-Framed Sections (Scrollable up & down across all sections) */}
      <main className="flex-1">
        <HeroSection
          partyInfo={partyInfo}
          onScrollToRsvp={handleScrollToRsvp}
          onNavigateSection={scrollToSection}
        />

        <FilmStripSection photos={filmPhotos} />

        <CalendarSection partyInfo={partyInfo} />

        <DetailsAndMapSection partyInfo={partyInfo} />

        <HeartfeltNoteSection partyInfo={partyInfo} ilyPhotos={ilyPhotos} />

        <RsvpFormSection
          onAddRsvp={handleAddRsvp}
          showGiftBoxButton={isGiftBoxVisibleOnUi}
          onViewGiftBoxes={() => setIsGiftModalOpen(true)}
          wishesCount={wishes.length}
        />
      </main>

      {/* Compact Single-Row Footer */}
      <Footer
        partyInfo={partyInfo}
        onOpenHostDriveSync={() => setIsHostSyncOpen(true)}
      />

      {/* Host-only Gift Box Display Settings Modal */}
      <HostDriveSyncModal
        isOpen={isHostSyncOpen}
        onClose={() => setIsHostSyncOpen(false)}
        wishes={wishes}
        giftBoxSettings={giftBoxSettings}
        isGiftBoxCurrentlyVisible={isGiftBoxVisibleOnUi}
        onSaveGiftBoxSettings={handleSaveGiftBoxSettings}
        onOpenGiftBoxPreview={() => setIsGiftModalOpen(true)}
      />

      {/* Interactive 3D Gift Box Popout Modal */}
      <GiftBoxesModal
        isOpen={isGiftModalOpen}
        onClose={() => setIsGiftModalOpen(false)}
        wishes={wishes}
        newlyAddedId={newlyAddedId}
        onOpenRsvpForm={handleScrollToRsvp}
      />
    </div>
  );
}
