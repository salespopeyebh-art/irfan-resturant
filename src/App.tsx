import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { CategoryId, MENU_ITEMS, MenuItem } from './data/menu';
import { Language } from './data/site';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroShowcase } from './components/HeroShowcase';
import { MarqueeRibbon, ScrollingStatement } from './components/MarqueeRibbon';
import { TableBuilder, TableOrderItem } from './components/TableBuilder';
import { KitchenAndDining } from './components/KitchenAndDining';
import { MenuBook } from './components/MenuBook';
import { BookATable } from './components/BookATable';
import { DrinksAndOffers } from './components/DrinksAndOffers';
import { SplitKitchenAndReviews } from './components/SplitKitchenAndReviews';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

const STORAGE_LANG_KEY = 'irfan_lang_v1';
const STORAGE_TABLE_KEY = 'irfan_table_items_v1';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      return saved === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });

  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('chicken');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [tableItems, setTableItems] = useState<TableOrderItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_TABLE_KEY);
      if (!raw) return [];
      const parsed: { id: string; qty: number }[] = JSON.parse(raw);
      return parsed
        .map(({ id, qty }) => {
          const item = MENU_ITEMS.find((m) => m.id === id);
          return item && qty > 0 ? { item, qty } : null;
        })
        .filter((x): x is TableOrderItem => Boolean(x));
    } catch {
      return [];
    }
  });

  const [orderNumber] = useState('IR-0427');
  const lenisRef = useRef<Lenis | null>(null);

  // Sync HTML dir & lang + persist language
  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  // Persist table items to localStorage
  useEffect(() => {
    try {
      const compact = tableItems.map((entry) => ({
        id: entry.item.id,
        qty: entry.qty,
      }));
      localStorage.setItem(STORAGE_TABLE_KEY, JSON.stringify(compact));
    } catch {
      // ignore storage errors
    }
  }, [tableItems]);

  // Lenis smooth scroll + GSAP ScrollTrigger sync
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Track active section in navbar
  useEffect(() => {
    const sectionIds = [
      'hero',
      'table-builder',
      'tandoor-karahi',
      'drinks-bar',
      'visit-footer',
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -70 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleAddToTable = useCallback(
    (item: MenuItem, qty = 1) => {
      setTableItems((prev) => {
        const existing = prev.find((e) => e.item.id === item.id);
        if (existing) {
          return prev.map((e) =>
            e.item.id === item.id ? { ...e, qty: e.qty + qty } : e
          );
        }
        return [...prev, { item, qty }];
      });
      const label = lang === 'ar' ? item.nameAr : item.nameEn;
      showToast(
        lang === 'ar'
          ? `تمت إضافة ${label} إلى طاولتك`
          : `Added ${label} to your table`
      );
    },
    [lang, showToast]
  );

  const handleUpdateQty = useCallback((itemId: string, delta: number) => {
    setTableItems((prev) =>
      prev
        .map((e) =>
          e.item.id === itemId ? { ...e, qty: e.qty + delta } : e
        )
        .filter((e) => e.qty > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((itemId: string) => {
    setTableItems((prev) => prev.filter((e) => e.item.id !== itemId));
  }, []);

  const handleClearTable = useCallback(() => {
    setTableItems([]);
  }, []);

  const handleJumpToCategory = useCallback(
    (category: CategoryId) => {
      setActiveCategory(category);
      scrollToSection('table-builder');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen bg-[#FBF7F2] text-[#1E1414]">
      {!preloaderDone && (
        <Preloader lang={lang} onComplete={() => setPreloaderDone(true)} />
      )}

      <Navbar
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))}
        activeSection={activeSection}
        onNavigate={scrollToSection}
      />

      {/* Toast notification when adding items */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-[75] px-4 py-2 rounded-full bg-[#2A0A0E] text-[#F5C518] text-xs font-bold shadow-xl border border-[#F5C518]/30 flex items-center gap-2 whitespace-nowrap"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <HeroShowcase
          lang={lang}
          onAddToTable={handleAddToTable}
          onSeeMenu={() => scrollToSection('table-builder')}
        />

        <MarqueeRibbon lang={lang} />

        <TableBuilder
          lang={lang}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          tableItems={tableItems}
          onAddItem={handleAddToTable}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearTable={handleClearTable}
          orderNumber={orderNumber}
        />

        <KitchenAndDining
          lang={lang}
          onSeeMenu={() => scrollToSection('open-book')}
        />

        <MenuBook lang={lang} onAddToTable={handleAddToTable} />

        <BookATable lang={lang} tableItems={tableItems} />

        <ScrollingStatement lang={lang} />

        <DrinksAndOffers
          lang={lang}
          onAddToTable={handleAddToTable}
          onJumpToCategory={handleJumpToCategory}
        />

        <SplitKitchenAndReviews
          lang={lang}
          onBookTable={() => scrollToSection('book-table')}
        />
      </main>

      <Footer lang={lang} />
    </div>
  );
}
