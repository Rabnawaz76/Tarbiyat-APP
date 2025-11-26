import React, { useState, useEffect, createContext, useContext, useMemo, useCallback, useRef } from 'react';
import { HashRouter, Routes, Route, Link, useNavigate, useLocation, useParams } from 'react-router-dom';
import { Home, Heart, Settings, Play, CheckCircle, ChevronLeft, ChevronRight, Volume2, ChevronDown, ArrowRight, Search, Clock } from 'lucide-react';
import { AppSettings, Language, ContentItem, Category } from './types';
import { CONTENT_DATA, CATEGORIES, SECTIONS, UI_TEXT } from './data/content';

// --- Global Context ---
interface AppContextType {
  settings: AppSettings;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
  toggleFavorite: (id: string) => void;
  completeLesson: (id: string) => void;
  t: (key: string) => string;
  speak: (text: string, langOverride?: Language) => void;
  startTime: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

// --- Helper Functions ---
const getFilteredContent = (categoryId: string) => 
  CONTENT_DATA.filter(c => c.category === categoryId).sort((a, b) => a.index - b.index);

const getFavorites = (favIds: string[]) => 
  CONTENT_DATA.filter(c => favIds.includes(c.id));

const ContentImage = ({ src, className = "", size = "text-[120px]" }: { src: string, className?: string, size?: string }) => {
    // Check if it's an URL or Data URI
    const isImage = src.startsWith('http') || src.startsWith('data:');
    
    if (isImage) {
        return <img src={src} alt="" className={`object-contain ${className}`} />;
    }
    // Assume it's an Emoji
    return <span className={`${size} leading-none filter drop-shadow-lg cursor-default select-none block text-center`} role="img" aria-label="emoji">{src}</span>;
};

// --- Components ---

const TTSButton: React.FC<{ text: string; lang: Language; label: string }> = ({ text, lang, label }) => {
  const { speak } = useApp();
  return (
    <button 
      onClick={(e) => { e.stopPropagation(); speak(text, lang); }}
      className="flex items-center gap-2 bg-white/90 border border-cream-300 shadow-sm px-4 py-2 rounded-full active:scale-95 transition-transform"
    >
      <Volume2 size={18} className="text-primary-blue" />
      <span className={lang === 'ur' ? 'font-urdu text-lg' : lang === 'hi' ? 'font-hindi' : 'font-poppins font-medium'}>
        {label}
      </span>
    </button>
  );
};

// Timer Badge Component
const TimerBadge = () => {
    const { startTime, t } = useApp();
    const [elapsed, setElapsed] = useState(0);
    useEffect(() => {
        const update = () => setElapsed(Math.max(0, Math.floor((Date.now() - startTime)/60000)));
        update();
        const i = setInterval(update, 10000);
        return () => clearInterval(i);
    }, [startTime]);
    
    return (
        <div className="bg-[#FF8C42] px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md">
           <Clock size={14} className="text-white" />
           <span className="text-xs font-bold text-white whitespace-nowrap">
              {elapsed} {t('mins')}
           </span>
        </div>
    );
};

const Header: React.FC<{ title?: string; showBack?: boolean; backTo?: string; showTimer?: boolean }> = ({ title, showBack, backTo, showTimer }) => {
  const navigate = useNavigate();
  const { settings, toggleFavorite } = useApp();
  const params = useParams();
  const location = useLocation();
  
  // Check if current page is a lesson to show favorite button
  const isLesson = location.pathname.includes('/lesson/');
  const lessonId = params.lessonId;
  const isFav = lessonId && settings.favorites.includes(lessonId);

  const handleBack = () => {
    if (backTo) {
      navigate(backTo);
    } else {
      navigate(-1);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-cream-50/95 backdrop-blur-md z-40 flex items-center justify-between px-4 shadow-sm border-b border-cream-200 shrink-0">
      <div className="flex items-center gap-6">
        {showBack && (
          <button 
            onClick={handleBack} 
            className="p-2 bg-white rounded-full shadow-md active:scale-90 transition z-50 hover:bg-slate-50 border border-slate-100 cursor-pointer"
            aria-label="Back"
          >
            <ChevronLeft size={24} className="text-slate-600" />
          </button>
        )}
        {title && <h1 className="text-xl font-bold text-slate-700 truncate max-w-[200px] font-poppins">{title}</h1>}
      </div>
      <div className="flex items-center gap-3">
        {showTimer && <TimerBadge />}
        {isLesson && lessonId && (
          <button 
            onClick={() => toggleFavorite(lessonId)} 
            className="p-2 bg-white rounded-full shadow-md active:scale-90 transition z-50 hover:bg-slate-50 border border-slate-100"
          >
            <Heart size={24} className={isFav ? "fill-red-500 text-red-500" : "text-slate-400"} />
          </button>
        )}
      </div>
    </header>
  );
};

const BottomNav = () => {
  const { t } = useApp();
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  const NavItem = ({ to, icon: Icon, label }: { to: string, icon: any, label: string }) => {
    const active = isActive(to);
    return (
      <Link to={to} className="flex-1 flex flex-col items-center justify-center h-full relative group">
          <div className={`relative flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 ${active ? 'bg-primary-orange shadow-lg -translate-y-2' : 'bg-transparent'}`}>
              <Icon 
                  size={24} 
                  className={`transition-colors duration-300 ${active ? 'text-white' : 'text-slate-400'}`} 
                  strokeWidth={2.5}
              />
          </div>
          <span className={`text-[10px] font-bold mt-1 transition-colors duration-300 ${active ? 'text-primary-orange' : 'text-slate-400'}`}>
              {label}
          </span>
      </Link>
    );
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-cream-100 flex justify-between items-center px-2 z-50 rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.03)] shrink-0">
      <NavItem to="/home" icon={Home} label={t('home')} />
      <NavItem to="/favorites" icon={Heart} label={t('favorites')} />
      <NavItem to="/practice" icon={Play} label={t('play')} />
      <NavItem to="/settings" icon={Settings} label={t('settings')} />
    </nav>
  );
};

// --- Pages ---

const SplashPage = () => {
  const { settings, updateSettings } = useApp();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  
  const [localName, setLocalName] = useState(settings.kidName || '');
  const [localMode, setLocalMode] = useState<'kids' | 'parents'>(settings.userMode || 'kids');
  
  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'Hindi' },
    { code: 'ur', label: 'Urdu' }
  ];

  const currentLangLabel = languages.find(l => l.code === settings.language)?.label || 'English';

  const handleStart = () => {
    updateSettings({ 
      kidName: localName, 
      userMode: localMode, 
      parentMode: localMode === 'parents' 
    });
    navigate('/home', { replace: true });
  };

  const selectLanguage = (code: Language) => {
    updateSettings({ language: code });
    setIsOpen(false);
  };

  return (
    <div className="h-full w-full flex flex-col items-center bg-[#FFFBF0] px-6 py-12 relative animate-fade-in font-poppins overflow-y-auto">
      
      <div className="flex flex-col items-center mt-12 mb-16 space-y-2 shrink-0">
        <h2 className="text-2xl font-bold text-slate-800 tracking-wide">Welcome to</h2>
        <h1 className="text-4xl font-black text-slate-900 tracking-wider uppercase">TARBIYAT</h1>
      </div>

      <div className="w-full flex flex-col items-center mb-8 shrink-0">
        <label className="text-sm font-bold text-slate-900 mb-3">User Mode</label>
        <div className="flex bg-white rounded-full p-1.5 shadow-sm border border-cream-200 w-64 relative">
            <button 
                onClick={() => setLocalMode('kids')}
                className={`flex-1 py-2.5 rounded-full text-sm font-bold transition-all duration-300 z-10 ${localMode === 'kids' ? 'text-white' : 'text-slate-400'}`}
            >
                For Kids
            </button>
            <button 
                onClick={() => setLocalMode('parents')}
                className={`flex-1 py-2.5 rounded-full text-sm font-bold transition-all duration-300 z-10 ${localMode === 'parents' ? 'text-white' : 'text-slate-400'}`}
            >
                For Parents
            </button>
            <div 
                className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-primary-orange rounded-full transition-all duration-300 ease-in-out shadow-md ${localMode === 'kids' ? 'left-1.5' : 'left-[calc(50%+3px)]'}`}
            />
        </div>
      </div>

      <div className="w-full flex justify-center mb-10 shrink-0">
        <input 
            type="text" 
            value={localName}
            onChange={(e) => setLocalName(e.target.value)}
            placeholder="Enter Kid Name"
            className="w-64 bg-transparent border border-slate-800 rounded-xl px-5 py-3.5 text-center font-semibold text-slate-800 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-orange/20"
        />
      </div>

      <div className="w-full flex flex-col items-center mb-12 relative z-20 shrink-0">
        <label className="text-sm font-bold text-slate-900 mb-3">Select Language</label>
        <button 
            onClick={() => setIsOpen(!isOpen)}
            className="w-48 bg-white rounded-full px-6 py-3.5 shadow-sm flex items-center justify-between active:scale-95 transition border border-cream-200"
        >
            <span className="font-semibold text-slate-600">{currentLangLabel}</span>
            <ChevronDown size={20} className="text-slate-400" />
        </button>

        {isOpen && (
            <div className="absolute top-24 w-48 bg-white rounded-2xl shadow-xl border border-cream-200 overflow-hidden animate-fade-in-up">
                {languages.map((lang) => (
                    <button
                        key={lang.code}
                        onClick={() => selectLanguage(lang.code)}
                        className="w-full text-left px-6 py-3 hover:bg-cream-50 font-medium text-slate-600 first:border-b-0 border-b border-cream-100 last:border-0"
                    >
                        {lang.label}
                    </button>
                ))}
            </div>
        )}
      </div>

      <div className="mt-auto pb-8 shrink-0">
        <button 
            onClick={handleStart}
            className="flex items-center gap-2 bg-slate-900 text-white px-8 py-3 rounded-full font-bold shadow-lg active:scale-90 transition hover:bg-slate-800"
        >
            Let's Start <ArrowRight size={20} />
        </button>
      </div>

    </div>
  );
};

const HomePage = () => {
  const { t, settings, startTime } = useApp();
  const navigate = useNavigate();
  const [elapsedMinutes, setElapsedMinutes] = useState(0);

  useEffect(() => {
    const updateTime = () => {
        const now = Date.now();
        const diff = Math.max(0, Math.floor((now - startTime) / 60000));
        setElapsedMinutes(diff);
    };
    updateTime();
    const interval = setInterval(updateTime, 10000); 
    return () => clearInterval(interval);
  }, [startTime]);

  return (
    <div className="h-full flex flex-col bg-cream-100 font-poppins">
      
      <div className="px-5 pt-8 pb-4 flex-shrink-0 z-10 bg-cream-100">
        <div className="flex justify-between items-start mb-6">
            <div className="flex flex-col">
               <h1 className="text-lg font-black text-slate-800 uppercase tracking-tight leading-none flex items-baseline gap-2">
                 <span>{t('welcome')},</span>
                 <span className="text-xl text-primary-orange truncate max-w-[150px]">{settings.kidName || 'User'}</span>
               </h1>
               <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wide">{t('kids_mode')}</p>
            </div>
            
            <div className="bg-white px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm border border-cream-200">
               <Clock size={14} className="text-primary-orange" />
               <span className="text-xs font-bold text-slate-600">
                  {elapsedMinutes} {t('mins')}
               </span>
            </div>
        </div>

        <div className="relative mb-4">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <Search size={18} />
            </div>
            <input 
                type="text" 
                placeholder={t('search')} 
                className="w-full bg-white h-12 rounded-2xl pl-12 pr-4 text-sm font-semibold text-slate-700 placeholder-slate-300 focus:outline-none shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
            />
        </div>

        <h2 className="text-lg font-bold text-slate-700 mb-2">{t('select_type')}</h2>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-24 no-scrollbar">
         <div className="grid grid-cols-2 gap-4 pb-4">
            {SECTIONS.map((section) => (
                <button 
                    key={section.id}
                    onClick={() => navigate(`/section/${section.id}`)}
                    className="bg-white rounded-3xl p-4 flex flex-col items-center justify-between text-center shadow-sm active:scale-95 transition-all group min-h-[180px] border-2 border-transparent hover:border-cream-200"
                >
                    <div className="flex-1 w-full flex items-center justify-center p-2">
                        <img 
                            src={section.image} 
                            alt="" 
                            className="w-full h-full max-h-28 object-contain"
                        />
                    </div>
                    
                    <div className="w-full px-1 pb-1">
                        <div className="h-14 flex items-center justify-center mb-1">
                            <h3 className={`text-lg font-black text-slate-800 leading-tight line-clamp-2 text-center whitespace-pre-line ${settings.language === 'ur' ? 'font-urdu' : ''}`}>
                                {section.title[settings.language]}
                            </h3>
                        </div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{section.subtitle}</p>
                    </div>
                </button>
            ))}
         </div>
      </div>

      <BottomNav />
    </div>
  );
};

const SectionView = () => {
    const { sectionId } = useParams();
    const { settings, t } = useApp();
    const navigate = useNavigate();

    const section = SECTIONS.find(s => s.id === sectionId);
    const categories = CATEGORIES.filter(c => c.sectionId === sectionId);

    if (!section) return <div>Not Found</div>;

    return (
        <div className="h-full flex flex-col bg-cream-100">
            <Header title={section.title[settings.language]} showBack backTo="/home" showTimer />
            
            <div className="flex-1 overflow-y-auto no-scrollbar pb-24 pt-20 px-4 animate-fade-in">
                {categories.length > 0 ? (
                    <div className="grid grid-cols-2 gap-4">
                    {categories.map(cat => (
                    <Link to={`/category/${cat.id}`} key={cat.id} className={`block rounded-3xl p-4 shadow-sm bg-gradient-to-br ${cat.bgGradient} active:scale-95 transition-transform relative overflow-hidden h-40 flex flex-col justify-between`}>
                        <div className="text-6xl relative z-10 drop-shadow-sm mb-2">{cat.icon}</div>
                        <h3 className={`text-lg font-bold text-slate-800 relative z-10 ${settings.language === 'ur' ? 'font-urdu text-right' : settings.language === 'hi' ? 'font-hindi' : 'font-poppins'}`}>
                        {cat.title[settings.language]}
                        </h3>
                        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/30 rounded-full blur-2xl pointer-events-none"></div>
                    </Link>
                    ))}
                </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-[50vh] text-slate-400">
                        <p>Coming Soon</p>
                    </div>
                )}
            </div>
            <BottomNav />
        </div>
    );
}

const CategoryList = () => {
  const { categoryId } = useParams();
  const { settings, speak, completeLesson } = useApp();
  const navigate = useNavigate();
  
  const category = CATEGORIES.find(c => c.id === categoryId);
  const items = useMemo(() => getFilteredContent(categoryId || ''), [categoryId]);
  const sectionId = category?.sectionId || 'section1';

  const [currentIndex, setCurrentIndex] = useState(0);

  const currentItem = items[currentIndex];
  
  useEffect(() => {
    if (currentItem) completeLesson(currentItem.id);
  }, [currentItem, completeLesson]);

  if (!category || items.length === 0) return (
      <div className="h-full flex flex-col bg-cream-100">
         <Header title={category?.title[settings.language]} showBack backTo={`/section/${sectionId}`} showTimer />
         <div className="flex-1 flex items-center justify-center text-slate-400">Empty Category</div>
      </div>
  );

  const nextItems = items.slice(currentIndex + 1, currentIndex + 3);

  const handleNext = () => {
    if (currentIndex < items.length - 1) setCurrentIndex(p => p + 1);
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(p => p - 1);
  };

  // Fixed layout without scrolling
  return (
    <div className="h-full flex flex-col bg-cream-100 font-poppins relative overflow-hidden">
      <Header title={category.title[settings.language]} showBack backTo={`/section/${sectionId}`} showTimer />
      
      {/* Centered Content Container */}
      <div className="flex-1 flex flex-col items-center justify-center w-full px-4 gap-4 relative z-10 pt-16">
        
        {/* Main Card - Enlarged and made wider as requested */}
        <div className="w-full max-w-sm bg-white rounded-[2.5rem] p-6 shadow-xl flex flex-col gap-4 relative z-10 animate-fade-in border-4 border-white ring-1 ring-cream-200/50">
            
            {/* Main Image - Using ContentImage helper for Emojis */}
            <div className="flex justify-center py-2 h-40 items-center">
                <ContentImage src={currentItem.image} className="h-32 w-32" size="text-[9rem]" />
            </div>

            {/* Title & English Audio */}
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-black text-slate-800 tracking-tight">{currentItem.en.sentence || currentItem.en.title || currentItem.en.word}</h2>
                <button 
                  onClick={() => speak(currentItem.en.tts, 'en')}
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-cream-200 rounded-full shadow-sm active:scale-95 transition hover:bg-slate-50"
                >
                    <Volume2 size={18} className="text-primary-blue" />
                    <span className="font-bold text-slate-600">En</span>
                </button>
            </div>

            {/* Translations Row */}
            <div className="flex items-start justify-between">
                {/* Hindi */}
                <div className="flex flex-col gap-1 w-[45%]">
                    <p className="text-2xl font-bold font-hindi text-[#FF5252] leading-relaxed">{currentItem.hi.word || currentItem.hi.title}</p>
                    <p className="text-sm text-slate-400 font-medium truncate">{currentItem.hi.transliteration}</p>
                    <button 
                        onClick={() => speak(currentItem.hi.tts, 'hi')}
                        className="flex items-center gap-2 mt-2 px-3 py-1.5 bg-orange-50 border border-orange-100 rounded-full w-fit active:scale-95 transition"
                    >
                        <Volume2 size={14} className="text-[#FF5252]" />
                        <span className="font-bold text-[10px] text-[#FF5252]">HI</span>
                    </button>
                </div>

                {/* Vertical Divider */}
                <div className="w-px bg-slate-100 h-20 mx-2"></div>

                {/* Urdu */}
                <div className="flex flex-col gap-1 w-[45%] text-right items-end">
                     <p className="text-2xl font-bold font-urdu text-[#4CAF50] leading-loose">{currentItem.ur.word || currentItem.ur.title}</p>
                     <p className="text-sm text-slate-400 font-medium truncate">{currentItem.ur.transliteration}</p>
                     <button 
                         onClick={() => speak(currentItem.ur.tts, 'ur')}
                         className="flex items-center gap-2 mt-2 px-3 py-1.5 bg-green-50 border border-green-100 rounded-full w-fit active:scale-95 transition flex-row-reverse"
                     >
                         <Volume2 size={14} className="text-[#4CAF50]" />
                         <span className="font-bold text-[10px] text-[#4CAF50]">UR</span>
                     </button>
                </div>
            </div>

            {/* Alternatives Footer */}
            {currentItem.en.alternatives && (
                <div className="pt-3 border-t border-cream-100 mt-1">
                    <p className="text-xs text-slate-400 font-medium">
                        Also {currentItem.en.word?.charAt(0)} For: <span className="text-slate-600 font-bold">{currentItem.en.alternatives.join(", ")}</span>
                    </p>
                </div>
            )}
        </div>

        {/* Next Preview Cards - Compact */}
        <div className="flex gap-3 w-full max-w-sm h-16">
            {nextItems.map(item => (
                <div key={item.id} className="bg-white/80 px-4 py-2 rounded-2xl shadow-sm flex-1 flex items-center gap-3 border border-white backdrop-blur-sm">
                        <ContentImage src={item.image} size="text-2xl" className="h-8 w-8" />
                        <p className="font-bold text-slate-600 text-xs truncate">{item.en.sentence || item.en.word}</p>
                </div>
            ))}
             {/* Filler if less than 2 items to maintain layout */}
            {nextItems.length < 2 && <div className="flex-1"></div>}
             {nextItems.length === 0 && <div className="flex-1"></div>}
        </div>

      </div>

      {/* Fixed Bottom Controls Area */}
      <div className="h-24 shrink-0 bg-cream-100 flex items-center justify-between px-8 pb-4 w-full max-w-md mx-auto">
          
          <button 
             onClick={handlePrev} 
             disabled={currentIndex === 0}
             className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-90 ${currentIndex === 0 ? 'bg-cream-200 text-cream-300 shadow-none' : 'bg-[#FFCCBC] text-white hover:bg-[#FFAB91]'}`}
          >
              <ChevronLeft size={32} strokeWidth={3} />
          </button>

          <span className="font-bold text-xl text-slate-400">
              Page: <span className="text-slate-800">{currentIndex + 1}</span> / {items.length}
          </span>

          <button 
             onClick={handleNext}
             disabled={currentIndex === items.length - 1}
             className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-90 ${currentIndex === items.length - 1 ? 'bg-cream-200 text-cream-300 shadow-none' : 'bg-[#FF5722] text-white hover:bg-[#F4511E]'}`}
          >
             <ChevronRight size={32} strokeWidth={3} />
          </button>
      </div>

    </div>
  );
};

const LessonView = () => {
  const { lessonId } = useParams();
  const { settings, completeLesson } = useApp();
  const navigate = useNavigate();
  
  const item = CONTENT_DATA.find(c => c.id === lessonId);
  
  useEffect(() => {
    if (item) completeLesson(item.id);
  }, [item, completeLesson]);

  if (!item) return <div>Not Found</div>;

  const categoryItems = getFilteredContent(item.category);
  const currentIndex = categoryItems.findIndex(c => c.id === item.id);
  const prevItem = currentIndex > 0 ? categoryItems[currentIndex - 1] : null;
  const nextItem = currentIndex < categoryItems.length - 1 ? categoryItems[currentIndex + 1] : null;

  return (
    <div className="h-full flex flex-col bg-cream-100 relative overflow-hidden">
      <Header showBack backTo={`/category/${item.category}`} showTimer />
      
      <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-6 pt-16 pb-24 overflow-y-auto no-scrollbar">
        
        <div className="w-64 h-64 bg-white rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex items-center justify-center animate-bounce-slight z-10 border-8 border-white p-8 shrink-0">
          <ContentImage src={item.image} className="w-full h-full" size="text-[8rem]" />
        </div>

        <div className="text-center z-10 shrink-0">
          <h1 className="text-5xl font-black text-slate-800 font-poppins tracking-tight mb-2 drop-shadow-sm">
            {item.en.word || item.en.title}
          </h1>
          <p className="text-xl text-slate-500 font-poppins">{item.en.sentence || item.en.text}</p>
        </div>

        <div className="w-full bg-white/60 rounded-3xl p-6 backdrop-blur-sm shadow-lg border border-white/50 space-y-4 shrink-0">
          <div className="flex justify-between items-center border-b border-cream-200 pb-2">
            <div>
              <p className="text-2xl font-bold font-hindi text-primary-orange">{item.hi.word || item.hi.title}</p>
              <p className="text-sm text-slate-400 font-poppins">{item.hi.transliteration}</p>
            </div>
            <TTSButton text={item.hi.tts} lang="hi" label="🔊 HI" />
          </div>
          
          <div className="flex justify-between items-center" dir="rtl">
            <div className="text-right">
              <p className="text-3xl font-bold font-urdu text-primary-green leading-loose">{item.ur.word || item.ur.title}</p>
              <p className="text-sm text-slate-400 font-poppins" dir="ltr">{item.ur.transliteration}</p>
            </div>
            <TTSButton text={item.ur.tts} lang="ur" label="🔊 UR" />
          </div>

           <div className="pt-2 flex justify-center">
              <TTSButton text={item.en.tts} lang="en" label="🔊 Listen English" />
           </div>
        </div>

      </div>

      <div className="fixed bottom-0 left-0 right-0 h-24 pointer-events-none flex justify-between items-center px-4 pb-4">
        {prevItem ? (
           <button onClick={() => navigate(`/lesson/${prevItem.id}`)} className="pointer-events-auto bg-white p-4 rounded-full shadow-lg text-slate-600 active:scale-90 transition border border-slate-100">
             <ChevronLeft size={32} />
           </button>
        ) : <div />}
        
        {nextItem ? (
           <button onClick={() => navigate(`/lesson/${nextItem.id}`)} className="pointer-events-auto bg-primary-blue p-4 rounded-full shadow-xl shadow-blue-200 text-white active:scale-90 transition animate-pulse hover:bg-blue-600">
             <ChevronRight size={32} />
           </button>
        ) : <div />}
      </div>
    </div>
  );
};

const PracticeGame = () => {
  const { t, settings, speak } = useApp();
  const [target, setTarget] = useState<ContentItem | null>(null);
  const [options, setOptions] = useState<ContentItem[]>([]);
  const [status, setStatus] = useState<'playing'|'won'|'lost'>('playing');

  const initGame = useCallback(() => {
    const pool = CONTENT_DATA.filter(i => i.category === 'alphabets' || i.category === 'animals' || i.category === 'fruits' || i.category === 'numbers');
    if(pool.length < 2) return; 
    
    const shuffled = [...pool].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 4);
    const answer = selected[Math.floor(Math.random() * selected.length)];
    
    setOptions(selected);
    setTarget(answer);
    setStatus('playing');
    
    setTimeout(() => {
      const phrase = settings.language === 'en' ? `Tap the ${answer.en.word}` 
        : settings.language === 'hi' ? `${answer.hi.word} को छुओ`
        : `${answer.ur.word} تلاش کریں`;
      speak(phrase, settings.language);
    }, 500);
  }, [settings.language, speak]);

  useEffect(() => {
    initGame();
  }, [initGame]);

  const handleTap = (id: string) => {
    if (status !== 'playing') return;
    if (id === target?.id) {
      setStatus('won');
      speak(t('correct'), settings.language);
      setTimeout(initGame, 2000);
    } else {
      speak(t('try_again'), settings.language);
    }
  };

  return (
    <div className="h-full flex flex-col bg-cream-100">
      <Header title={t('practice')} showBack backTo="/home" showTimer />
      
      {status === 'won' && <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
        <div className="text-8xl animate-bounce drop-shadow-2xl">🎉 ⭐ 🎉</div>
      </div>}

      <div className="flex-1 flex flex-col items-center justify-center p-4 pt-20 pb-24 space-y-8 overflow-y-auto no-scrollbar">
        <div className="w-full max-w-md space-y-8">
            <div className="text-center p-6 bg-white rounded-3xl shadow-sm border border-cream-200">
            <button onClick={() => target && speak(target[settings.language].word || '', settings.language)} className="bg-primary-blue text-white px-6 py-2 rounded-full font-bold mb-4 shadow-lg active:translate-y-1 hover:bg-blue-600 transition">
                🔊 {t('listen')}
            </button>
            <p className="text-slate-400 font-medium">{t('match_obj')}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
            {options.map(opt => (
                <button 
                key={opt.id}
                onClick={() => handleTap(opt.id)}
                className={`aspect-square bg-white rounded-3xl p-4 flex items-center justify-center shadow-md active:scale-95 transition border-4 ${status === 'won' && opt.id === target?.id ? 'border-green-400 bg-green-50' : 'border-transparent'}`}
                >
                <ContentImage src={opt.image} className="w-full h-full" size="text-6xl" />
                </button>
            ))}
            </div>
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

const SettingsPage = () => {
  const { t, settings, updateSettings } = useApp();
  
  return (
    <div className="h-full flex flex-col bg-cream-100">
      <Header title={t('settings')} />
      <div className="flex-1 overflow-y-auto no-scrollbar pt-20 pb-24 px-4 space-y-6">
        
        {settings.kidName && (
             <div className="bg-white p-6 rounded-3xl shadow-sm border border-cream-200 flex items-center gap-4 shrink-0">
                <div className="w-12 h-12 bg-primary-orange rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {settings.kidName.charAt(0).toUpperCase()}
                </div>
                <div>
                    <h3 className="font-bold text-lg text-slate-700">{settings.kidName}</h3>
                    <p className="text-xs text-slate-400 capitalize">{settings.userMode} Mode</p>
                </div>
             </div>
        )}

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-cream-200 shrink-0">
          <h3 className="font-bold text-lg mb-4 text-slate-700">Language / भाषा / زبان</h3>
          <div className="flex gap-2">
            {(['en', 'hi', 'ur'] as Language[]).map(l => (
              <button 
                key={l} 
                onClick={() => updateSettings({ language: l })}
                className={`flex-1 py-3 rounded-xl font-bold border-2 transition ${settings.language === l ? 'border-primary-blue bg-blue-50 text-primary-blue' : 'border-cream-200 text-slate-400'}`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-cream-200 flex items-center justify-between shrink-0">
           <div>
             <h3 className="font-bold text-lg text-slate-700">Progress</h3>
             <p className="text-slate-400">{settings.completed.length} lessons learned</p>
           </div>
           <CheckCircle className="text-green-500" size={32} />
        </div>

        <button 
          onClick={() => updateSettings({ completed: [], favorites: [], kidName: '', userMode: 'kids' })}
          className="w-full py-4 rounded-2xl bg-red-100 text-red-500 font-bold active:scale-95 transition shrink-0"
        >
          {t('reset_progress')}
        </button>

      </div>
      <BottomNav />
    </div>
  );
};

const FavoritesPage = () => {
    const { t, settings } = useApp();
    const navigate = useNavigate();
    const favorites = useMemo(() => getFavorites(settings.favorites), [settings.favorites]);

    return (
        <div className="h-full flex flex-col bg-cream-100">
            <Header title={t('favorites')} />
            <div className="flex-1 overflow-y-auto no-scrollbar pt-20 pb-24 px-4">
                {favorites.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-slate-400">
                        <Heart size={64} className="mb-4 opacity-20" />
                        <p>No favorites yet</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4">
                        {favorites.map(item => (
                            <div 
                                key={item.id}
                                onClick={() => navigate(`/lesson/${item.id}`)}
                                className="bg-white rounded-2xl p-3 shadow-sm flex items-center gap-4 active:scale-[0.98] transition cursor-pointer border border-transparent hover:border-blue-100"
                            >
                                <div className="w-16 h-16 p-2 bg-cream-50 rounded-lg flex items-center justify-center">
                                    <ContentImage src={item.image} className="w-full h-full" size="text-4xl" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold font-poppins">{item.en.word || item.en.title}</h3>
                                    <p className="text-sm text-slate-400">{item.hi.word || item.hi.title} / {item.ur.word || item.ur.title}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <BottomNav />
        </div>
    );
};

// --- Main App Logic ---

const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('app-settings');
    return saved ? JSON.parse(saved) : {
      language: 'en',
      parentMode: false,
      userMode: 'kids',
      kidName: '',
      voiceSpeed: 1.0,
      favorites: [],
      completed: []
    };
  });
  
  const startTime = useRef(Date.now()).current;

  useEffect(() => {
    localStorage.setItem('app-settings', JSON.stringify(settings));
  }, [settings]);

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const toggleFavorite = (id: string) => {
    setSettings(prev => {
      const favs = prev.favorites.includes(id) 
        ? prev.favorites.filter(f => f !== id)
        : [...prev.favorites, id];
      return { ...prev, favorites: favs };
    });
  };

  const completeLesson = (id: string) => {
    setSettings(prev => {
      if (prev.completed.includes(id)) return prev;
      return { ...prev, completed: [...prev.completed, id] };
    });
  };

  const t = (key: string) => UI_TEXT[settings.language][key] || key;

  const speak = (text: string, langOverride?: Language) => {
    const lang = langOverride || settings.language;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Language fallbacks
    if (lang === 'ur') {
        // Try to force Urdu region, but fallback to generic 'ur' if needed
        utterance.lang = 'ur-PK'; 
        // Fallback check if ur-PK is not supported is tricky in sync code, 
        // but modern browsers handle 'ur' reasonably well or fallback silently.
    } 
    else if (lang === 'hi') utterance.lang = 'hi-IN';
    else {
        utterance.lang = 'en-US';
        utterance.pitch = 1.3; // Higher/Softer pitch for friendly tone
        utterance.rate = 0.9; // Slightly slower for kids
    }

    // Allow slight user override on speed if they changed settings, but base it on our friendly default
    if (lang === 'en') {
       utterance.rate = 0.9 * settings.voiceSpeed;
    } else {
       utterance.rate = settings.voiceSpeed;
    }
    
    window.speechSynthesis.speak(utterance);
  };

  return (
    <AppContext.Provider value={{ settings, updateSettings, toggleFavorite, completeLesson, t, speak, startTime }}>
      {children}
    </AppContext.Provider>
  );
};

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<SplashPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/section/:sectionId" element={<SectionView />} />
          <Route path="/category/:categoryId" element={<CategoryList />} />
          <Route path="/lesson/:lessonId" element={<LessonView />} />
          <Route path="/practice" element={<PracticeGame />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Routes>
      </HashRouter>
    </AppProvider>
  );
}