import { useState, useEffect, useRef, useMemo } from "react";
import {
  Volume2,
  CheckCircle,
  XCircle,
  Flame,
  Clock,
  RotateCcw,
  Award,
  TrendingUp,
  Activity,
  Search,
  Check,
  X,
  HelpCircle,
  Sparkles,
  BookOpen,
  Filter,
  Eye,
  EyeOff,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
  Brain,
  Layers,
  Sparkle
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from "recharts";
import { CATEGORIES, DATA, getCleanImage } from "./data";
import { TrainItem, TrainMode, ScoreTrack, LeitnerProgress, DifficultyLevel, Achievement } from "./types";

export default function App() {
  // Navigation & Category states
  const [currentCategory, setCurrentCategory] = useState<string>("nomen");
  const [currentMode, setCurrentMode] = useState<TrainMode>("smart_study");
  const [difficulty, setDifficulty] = useState<DifficultyLevel>("easy");
  
  // Smart Repetition System (Leitner boxes)
  // Box 1: learning/hard, Box 2: medium, Box 3: easy/mastered
  const [leitner, setLeitner] = useState<Record<string, LeitnerProgress>>({});
  
  // Game states
  const [currentItem, setCurrentItem] = useState<TrainItem | null>(null);
  const [builderPool, setBuilderPool] = useState<string[]>([]);
  const [builderAnswer, setBuilderAnswer] = useState<string[]>([]);
  const [fillBlankInput, setFillBlankInput] = useState<string>("");
  const [blankIndex, setBlankIndex] = useState<number>(-1);
  const [blankOriginalWord, setBlankOriginalWord] = useState<string>("");
  const [sentenceWords, setSentenceWords] = useState<string[]>([]);
  const [cardFlipped, setCardFlipped] = useState<boolean>(false);
  const [showImagesGlobal, setShowImagesGlobal] = useState<boolean>(true);
  
  // Progress & Scores
  const [itemScores, setItemScores] = useState<Record<string, ScoreTrack>>({});
  const [streak, setStreak] = useState<number>(0);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [hasAnswered, setHasAnswered] = useState<boolean>(false);
  
  // Search state for browsing mode
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [browseCategoryFilter, setBrowseCategoryFilter] = useState<string>("all");

  // Timer states for Hard difficulty
  const [timeLeft, setTimeLeft] = useState<number>(20);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Load persistence configurations on startup
  useEffect(() => {
    // Leitner system loading
    const savedLeitner = localStorage.getItem("trainer_leitner_v6");
    if (savedLeitner) {
      try {
        setLeitner(JSON.parse(savedLeitner));
      } catch (e) {
        console.error("Error loading leitner boxes from local storage:", e);
      }
    }

    // Classic score tracking
    const savedScores = localStorage.getItem("trainer_scores_v6");
    if (savedScores) {
      try {
        setItemScores(JSON.parse(savedScores));
      } catch (e) {
        console.error("Error loading scores:", e);
      }
    }
  }, []);

  // Set next item on tab or mode changes
  useEffect(() => {
    loadNextSmartItem();
  }, [currentCategory, currentMode]);

  // Handle count down timer for Hard mode
  useEffect(() => {
    if (difficulty === "hard" && currentMode !== "browse_list" && currentMode !== "statistics" && currentItem && !hasAnswered) {
      setTimeLeft(20);
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            handleTimeOut();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentItem, hasAnswered, difficulty, currentMode]);

  const handleTimeOut = () => {
    if (hasAnswered || !currentItem) return;
    setHasAnswered(true);
    setFeedback({
      isCorrect: false,
      message: "⏱️ انتهى وقت التفكير (20 ثانية)! تم احتساب محاولة بحاجة لتكرار في الطور الصعب."
    });
    updateLeitnerProgress(currentItem.id, 1); // demote to Box 1
    setStreak(0);
  };

  const speakGerman = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      // speak the main german word cleanly
      const cleanText = text.replace(/der |die |das /g, "").trim();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = "de-DE";
      utterance.rate = difficulty === "easy" ? 0.75 : 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Helper to compile a smart queue list
  // Calculates weights so Box 1 (new/error) gets 70% priority, Box 2 (learning) 25%, Box 3 (mastered) 5%.
  const loadNextSmartItem = (forceItem?: TrainItem) => {
    setFeedback(null);
    setHasAnswered(false);
    setCardFlipped(false);
    setBuilderAnswer([]);
    setFillBlankInput("");

    if (forceItem) {
      setCurrentItem(forceItem);
      if (currentCategory !== "saetze") {
        speakGerman(forceItem.wort);
      }
      setupInteractiveModes(forceItem);
      return;
    }

    const wordsList = DATA[currentCategory] || [];
    if (wordsList.length === 0) return;

    // Sorting or finding a weighted item smartly
    const box1Items: TrainItem[] = [];
    const box2Items: TrainItem[] = [];
    const box3Items: TrainItem[] = [];

    wordsList.forEach(item => {
      const state = leitner[item.id]?.box || 1;
      if (state === 1) box1Items.push(item);
      else if (state === 2) box2Items.push(item);
      else box3Items.push(item);
    });

    let selected: TrainItem;
    const randomPercent = Math.random() * 100;

    if (randomPercent < 65 && box1Items.length > 0) {
      selected = box1Items[Math.floor(Math.random() * box1Items.length)];
    } else if (randomPercent < 90 && box2Items.length > 0) {
      selected = box2Items[Math.floor(Math.random() * box2Items.length)];
    } else if (box3Items.length > 0) {
      selected = box3Items[Math.floor(Math.random() * box3Items.length)];
    } else {
      // Fallback
      const allExist = [...box1Items, ...box2Items, ...box3Items];
      selected = allExist[Math.floor(Math.random() * allExist.length)] || wordsList[0];
    }

    setCurrentItem(selected);
    if (currentMode !== "browse_list" && currentCategory !== "saetze") {
      speakGerman(selected.wort);
    }

    setupInteractiveModes(selected);
  };

  const setupInteractiveModes = (item: TrainItem) => {
    if (currentMode === "builder") {
      const parts = item.wort.split(" ");
      const shuffled = [...parts].sort(() => Math.random() - 0.5);
      setBuilderPool(shuffled);
    } else if (currentMode === "fill_blank") {
      const parts = item.wort.split(" ");
      const cleanParts = parts.map(w => w.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, ""));
      const eligibleIdx = cleanParts
        .map((w, i) => (w.length > 2 ? i : -1))
        .filter(idx => idx !== -1);
      
      const blankIdx = eligibleIdx.length > 0
        ? eligibleIdx[Math.floor(Math.random() * eligibleIdx.length)]
        : Math.floor(Math.random() * parts.length);

      setBlankIndex(blankIdx);
      setBlankOriginalWord(cleanParts[blankIdx]);
      setSentenceWords(parts);
    }
  };

  // Progress modifiers (Box levels)
  const updateLeitnerProgress = (itemId: string, newBox: 1 | 2 | 3) => {
    // update state
    const nextLeitner = { ...leitner };
    nextLeitner[itemId] = {
      id: itemId,
      box: newBox,
      lastPracticed: Date.now()
    };
    setLeitner(nextLeitner);
    localStorage.setItem("trainer_leitner_v6", JSON.stringify(nextLeitner));

    // Also update classic scores
    const nextScores = { ...itemScores };
    if (!nextScores[itemId]) {
      nextScores[itemId] = { id: itemId, word: currentItem?.wort || "", correct: 0, wrong: 0 };
    }

    if (newBox > 1) {
      nextScores[itemId].correct += 1;
      setStreak(prev => prev + 1);
    } else {
      nextScores[itemId].wrong += 1;
      setStreak(0);
    }
    setItemScores(nextScores);
    localStorage.setItem("trainer_scores_v6", JSON.stringify(nextScores));
  };

  // Active exercises submission triggers
  const handleArtikelSelect = (selectedArtikel: "der" | "die" | "das") => {
    if (hasAnswered || !currentItem) return;
    setHasAnswered(true);
    
    const correctVal = currentItem.artikel;
    const isCorrect = correctVal === selectedArtikel;
    
    if (isCorrect) {
      setFeedback({
        isCorrect: true,
        message: `🏆 أصبت! الجنس النحوي للاسم هو فعلاً: [ ${correctVal.toUpperCase()} ]`
      });
      updateLeitnerProgress(currentItem.id, 3); // Upgrade to box 3 directly on good answer
      speakGerman(currentItem.wort);
    } else {
      setFeedback({
        isCorrect: false,
        message: `❌ الاسم المذكور أداة تعريفه هي: [ ${correctVal ? correctVal.toUpperCase() : "غير محدد"} ]`
      });
      updateLeitnerProgress(currentItem.id, 1); // Drop to Box 1
    }
  };

  const handleTileClick = (word: string, source: "pool" | "answer", index: number) => {
    if (hasAnswered) return;
    if (source === "pool") {
      const nextPool = [...builderPool];
      nextPool.splice(index, 1);
      setBuilderPool(nextPool);
      setBuilderAnswer([...builderAnswer, word]);
    } else {
      const nextAnswer = [...builderAnswer];
      nextAnswer.splice(index, 1);
      setBuilderAnswer(nextAnswer);
      setBuilderPool([...builderPool, word]);
    }
  };

  const checkSentenceBuilder = () => {
    if (hasAnswered || !currentItem) return;
    setHasAnswered(true);

    const userSentence = builderAnswer.join(" ");
    const correctSentence = currentItem.wort;
    const isCorrect = userSentence.trim().toLowerCase() === correctSentence.trim().toLowerCase();

    if (isCorrect) {
      setFeedback({
        isCorrect: true,
        message: "🏆 ترتيب ممتاز ومتقن! لقد ركّبت الجملة الألمانية بنجاح."
      });
      updateLeitnerProgress(currentItem.id, 3);
      speakGerman(currentItem.wort);
    } else {
      setFeedback({
        isCorrect: false,
        message: `❌ تفتقد التركيب الدقيق. الترتيب النموذجي هو:\n[ ${correctSentence} ]`
      });
      updateLeitnerProgress(currentItem.id, 1);
    }
  };

  const verifyFillBlank = () => {
    if (hasAnswered || !currentItem) return;
    if (!fillBlankInput.trim()) return;

    setHasAnswered(true);
    const userClean = fillBlankInput.trim().toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "");
    const correctClean = blankOriginalWord.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "");

    const isCorrect = userClean === correctClean;

    if (isCorrect) {
      setFeedback({
        isCorrect: true,
        message: `🏆 هائل! كتبت الكلمة المفقودة [ ${blankOriginalWord} ] بدقة لغوية متميزة.`
      });
      updateLeitnerProgress(currentItem.id, 3);
      speakGerman(currentItem.wort);
    } else {
      setFeedback({
        isCorrect: false,
        message: `❌ خطأ في الإملاء. الكلمة الصحيحة الناقصة هي: [ ${blankOriginalWord} ]`
      });
      updateLeitnerProgress(currentItem.id, 1);
    }
  };

  // Stats aggregate computations
  const totalCorrectCount = useMemo(() => {
    return (Object.values(itemScores) as ScoreTrack[]).reduce((acc, curr) => acc + (curr.correct || 0), 0);
  }, [itemScores]);

  const totalWrongCount = useMemo(() => {
    return (Object.values(itemScores) as ScoreTrack[]).reduce((acc, curr) => acc + (curr.wrong || 0), 0);
  }, [itemScores]);

  // Leitner Status box counts
  const boxStatuses = useMemo(() => {
    let box1 = 0;
    let box2 = 0;
    let box3 = 0;

    // Check all words in metadata database
    const categoriesKeys = Object.keys(DATA);
    categoriesKeys.forEach(cat => {
      DATA[cat].forEach(word => {
        const currentBox = leitner[word.id]?.box || 1;
        if (currentBox === 1) box1++;
        else if (currentBox === 2) box2++;
        else if (currentBox === 3) box3++;
      });
    });

    const totalWords = box1 + box2 + box3;

    return { box1, box2, box3, totalWords };
  }, [leitner]);

  // Dictionary/Browse selector lists
  const filteredBrowserItems = useMemo(() => {
    let list: TrainItem[] = [];
    if (browseCategoryFilter === "all") {
      Object.keys(DATA).forEach(cat => {
        list = [...list, ...DATA[cat]];
      });
    } else {
      list = DATA[browseCategoryFilter] || [];
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(item => 
        item.wort.toLowerCase().includes(q) || 
        item.bedeutung.includes(q) ||
        (item.plural && item.plural.toLowerCase().includes(q))
      );
    }
    return list;
  }, [searchQuery, browseCategoryFilter]);

  // Reset scores securely
  const wipeProgress = () => {
    if (window.confirm("⚠️ تصفير التقدم؟ سيتم حذف جميع مستويات الحفظ، الإحصائيات، والصناديق الذكية للبدء من جديد.")) {
      localStorage.removeItem("trainer_leitner_v6");
      localStorage.removeItem("trainer_scores_v6");
      setLeitner({});
      setItemScores({});
      setStreak(0);
      loadNextSmartItem();
    }
  };

  // Recharts parameters by categories
  const rechartData = useMemo(() => {
    return CATEGORIES.map(cat => {
      const words = DATA[cat.id] || [];
      let b1 = 0;
      let b2 = 0;
      let b3 = 0;
      words.forEach(item => {
        const b = leitner[item.id]?.box || 1;
        if (b === 1) b1++;
        else if (b === 2) b2++;
        else if (b === 3) b3++;
      });
      return {
        name: cat.label.split(" (")[0],
        "جديدة/صعبة": b1,
        "مألوفة": b2,
        "متقنة ✨": b3
      };
    });
  }, [leitner]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900 font-sans flex flex-col transition-all duration-300 pb-16">
      
      {/* Brand Top bar with Orange Fresher tone */}
      <header className="bg-gradient-to-br from-orange-500 via-amber-500 to-orange-600 text-white rounded-b-[2.5rem] shadow-xl overflow-hidden relative border-b border-orange-200">
        <div className="absolute top-0 right-0 w-44 h-44 bg-white/10 rounded-full blur-2xl mt-[-20px] mr-[-20px]" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-200/20 rounded-full blur-xl mb-[-30px] ml-[-20px]" />
        
        <div className="max-w-6xl mx-auto px-6 py-6 md:py-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Title & Slogan */}
            <div className="text-right space-y-2">
              <span className="inline-flex items-center gap-1.5 bg-white/20 px-3.5 py-1 rounded-full text-xs font-bold font-mono tracking-wider backdrop-blur-md text-amber-50 shadow-inner">
                🇩🇪 DEUTSCH INTELLIGENTE BOX v2
              </span>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white drop-shadow-xs">
                مطور المفردات الألماني الذكي
              </h1>
              <p className="text-xs md:text-sm text-amber-100 max-w-lg font-normal leading-relaxed opacity-95">
                تطبيق ذكي ومتقن لتعلم وممارسة مفردات وجمل وقواعد اللغة الألمانية بأسلوب منهجي شيق ومبرهن.
              </p>
            </div>

            {/* Quick Stats Bento card */}
            <div className="flex items-center gap-4 bg-stone-900/15 p-4 rounded-3xl backdrop-blur-md border border-white/20 shadow-lg text-right">
              <div className="px-3 border-l border-white/20">
                <span className="text-[10px] text-amber-100 uppercase tracking-widest font-bold block mb-1">نسبة الحفظ</span>
                <strong className="text-2xl font-black block tracking-dense text-white">
                  {boxStatuses.totalWords > 0 
                    ? `${Math.round((boxStatuses.box3 / boxStatuses.totalWords) * 100)}%` 
                    : "0%"}
                </strong>
              </div>
              
              <div className="px-3">
                <span className="text-[10px] text-amber-100 uppercase tracking-widest font-bold block mb-1">متقن ✨</span>
                <strong className="text-2xl font-black block text-emerald-300">{boxStatuses.box3}</strong>
              </div>

              {streak > 0 && (
                <div className="flex flex-col items-center justify-center bg-amber-400 text-stone-950 px-3.5 py-1.5 rounded-2xl shadow-md space-y-0.5 animate-bounce">
                  <Flame className="h-4 w-4 fill-stone-950" />
                  <span className="text-xs font-black">{streak}</span>
                </div>
              )}
            </div>

          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl w-full mx-auto px-4 mt-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Right Panel: Controls, Categories and Modes Selector (col-span-4) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Quick Real-Time Leitner Spaced Repetition Box State (Smart Queue Status) */}
          <div className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-md">
            <h3 className="text-stone-850 text-sm font-extrabold flex items-center gap-2 mb-3">
              <Brain className="h-4 w-4 text-orange-500 animate-pulse" />
              <span>أداء الذاكرة المتكامل (خوارزمية لايتنر)</span>
            </h3>
            
            <p className="text-[11px] text-stone-500 leading-relaxed mb-4">
              تلقائياً، تعطي الخوارزمية الأولوية للكلمات الجديدة والصعبة حتى تتقنها، متبوعة بالكلمات المألوفة.
            </p>

            <div className="space-y-3 font-mono text-xs">
              {/* Box 1 */}
              <div>
                <div className="flex justify-between items-center mb-1 text-stone-600">
                  <span className="font-sans font-bold flex items-center gap-1 text-rose-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    صندوق 1 (جديد / يحتاج تركيز)
                  </span>
                  <span>{boxStatuses.box1} / {boxStatuses.totalWords}</span>
                </div>
                <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-rose-500 h-full transition-all duration-500"
                    style={{ width: `${(boxStatuses.box1 / (boxStatuses.totalWords || 1)) * 100}%` }}
                  />
                </div>
              </div>

              {/* Box 2 */}
              <div>
                <div className="flex justify-between items-center mb-1 text-stone-600">
                  <span className="font-sans font-bold flex items-center gap-1 text-amber-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    صندوق 2 (مألوف / أتدرب عليه)
                  </span>
                  <span>{boxStatuses.box2} / {boxStatuses.totalWords}</span>
                </div>
                <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-amber-500 h-full transition-all duration-500"
                    style={{ width: `${(boxStatuses.box2 / (boxStatuses.totalWords || 1)) * 100}%` }}
                  />
                </div>
              </div>

              {/* Box 3 */}
              <div>
                <div className="flex justify-between items-center mb-1 text-stone-600">
                  <span className="font-sans font-bold flex items-center gap-1 text-emerald-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    صندوق 3 (متقن تماماً ✨)
                  </span>
                  <span>{boxStatuses.box3} / {boxStatuses.totalWords}</span>
                </div>
                <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-emerald-500 h-full transition-all duration-500"
                    style={{ width: `${(boxStatuses.box3 / (boxStatuses.totalWords || 1)) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Practice Modes Tabs (Clean Bento list) */}
          <div className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-md">
            <h3 className="text-stone-850 text-sm font-extrabold flex items-center gap-2 mb-3">
              <Layers className="h-4 w-4 text-orange-500" />
              <span>أنماط الممارسة الذكية</span>
            </h3>
            
            <div className="space-y-2">
              <button
                onClick={() => setCurrentMode("smart_study")}
                className={`w-full flex items-center justify-between p-3 rounded-2xl border text-right transition-all ${
                  currentMode === "smart_study"
                    ? "bg-stone-900 text-white border-transparent shadow-md font-semibold"
                    : "bg-[#FAF9F6] text-stone-700 border-stone-200/60 hover:bg-stone-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">🧠</span>
                  <div className="text-right">
                    <span className="text-xs font-bold block">مراجعة الذاكرة التفاعلية</span>
                    <span className="text-[10px] opacity-80 block">بطاقات فلاش ذكية لحفظ المفاهيم</span>
                  </div>
                </div>
                <Sparkle className={`h-3 w-3 ${currentMode === "smart_study" ? "text-amber-400" : "text-stone-300"}`} />
              </button>

              <button
                onClick={() => setCurrentMode("artikel")}
                className={`w-full flex items-center justify-between p-3 rounded-2xl border text-right transition-all ${
                  currentMode === "artikel"
                    ? "bg-stone-900 text-white border-transparent shadow-md font-semibold"
                    : "bg-[#FAF9F6] text-stone-700 border-stone-200/60 hover:bg-stone-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">🎯</span>
                  <div className="text-right">
                    <span className="text-xs font-bold block">تخمين أداة التعريف (Artikel)</span>
                    <span className="text-[10px] opacity-80 block">التدريب على الأجناس: der, die, das</span>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setCurrentMode("builder")}
                className={`w-full flex items-center justify-between p-3 rounded-2xl border text-right transition-all ${
                  currentMode === "builder"
                    ? "bg-stone-900 text-white border-transparent shadow-md font-semibold"
                    : "bg-[#FAF9F6] text-stone-700 border-stone-200/60 hover:bg-stone-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">🧩</span>
                  <div className="text-right">
                    <span className="text-xs font-bold block">مركّب الجمل والفراغات</span>
                    <span className="text-[10px] opacity-80 block">ترتيب الكلمات لتكوين صياغة صحيحة</span>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setCurrentMode("fill_blank")}
                className={`w-full flex items-center justify-between p-3 rounded-2xl border text-right transition-all ${
                  currentMode === "fill_blank"
                    ? "bg-stone-900 text-white border-transparent shadow-md font-semibold"
                    : "bg-[#FAF9F6] text-stone-700 border-stone-200/60 hover:bg-stone-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">✍️</span>
                  <div className="text-right">
                    <span className="text-xs font-bold block">تحدي إكمال النص النحوي</span>
                    <span className="text-[10px] opacity-80 block">كتابة الكلمة الصحيحة الناقصة في الجملة</span>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setCurrentMode("browse_list")}
                className={`w-full flex items-center justify-between p-3 rounded-2xl border text-right transition-all ${
                  currentMode === "browse_list"
                    ? "bg-stone-900 text-white border-transparent shadow-md font-semibold"
                    : "bg-[#FAF9F6] text-stone-700 border-stone-200/60 hover:bg-stone-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">🔍</span>
                  <div className="text-right">
                    <span className="text-xs font-bold block">معاجم المفردات والتنقيب</span>
                    <span className="text-[10px] opacity-80 block">تصفح وقراءة والبحث في كل القاموس</span>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setCurrentMode("statistics")}
                className={`w-full flex items-center justify-between p-3 rounded-2xl border text-right transition-all ${
                  currentMode === "statistics"
                    ? "bg-stone-900 text-white border-transparent shadow-md font-semibold"
                    : "bg-[#FAF9F6] text-stone-700 border-stone-200/60 hover:bg-stone-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">📊</span>
                  <div className="text-right">
                    <span className="text-xs font-bold block">لوحة التحليلات والإحصاء</span>
                    <span className="text-[10px] opacity-80 block">رسوم بيانية لمستوى تقدمك بالكامل</span>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Difficulty Setting */}
          <div className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-md">
            <h3 className="text-stone-850 text-sm font-extrabold flex items-center justify-between mb-3">
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-orange-500" />
                <span>مستوى الصعوبة الزمني</span>
              </span>
              <span className="text-[10px] text-stone-400 font-mono font-bold uppercase">Timer</span>
            </h3>
            
            <div className="grid grid-cols-3 gap-2 bg-[#FAF9F6] p-1 rounded-2xl border border-stone-200/50">
              <button
                onClick={() => setDifficulty("easy")}
                className={`py-1.5 px-3 rounded-xl text-xs font-black transition-all ${
                  difficulty === "easy"
                    ? "bg-white text-stone-900 shadow-xs"
                    : "text-stone-500 hover:text-stone-900"
                }`}
              >
                سهل
              </button>
              <button
                onClick={() => setDifficulty("medium")}
                className={`py-1.5 px-3 rounded-xl text-xs font-black transition-all ${
                  difficulty === "medium"
                    ? "bg-white text-stone-900 shadow-xs"
                    : "text-stone-500 hover:text-stone-900"
                }`}
              >
                متوسط
              </button>
              <button
                onClick={() => setDifficulty("hard")}
                className={`py-1.5 px-3 rounded-xl text-xs font-black transition-all ${
                  difficulty === "hard"
                    ? "bg-amber-500 text-stone-950 shadow-xs"
                    : "text-stone-500 hover:text-stone-900"
                }`}
              >
                صعب ⚡
              </button>
            </div>

            {difficulty === "hard" && (
              <p className="text-[10px] text-amber-700 mt-2 text-center bg-amber-50 rounded-lg p-2 border border-amber-100">
                ⚠️ الصعوبة الفائقة فعّلت محاكاة المهلة (20 ثانية) للحفظ السريع!
              </p>
            )}
          </div>

          {/* Wipe Progress action */}
          <div className="text-center">
            <button 
              onClick={wipeProgress}
              className="text-[10px] text-stone-400 hover:text-rose-600 font-bold transition-all underline decoration-dotted"
            >
              هل ترغب في إعادة تصفير تقدمك بالكامل للبدء بصفحة جديدة؟
            </button>
          </div>

        </div>

        {/* Left Panel: Active Arena Canvas (col-span-8) */}
        <div className="lg:col-span-8 flex flex-col space-y-6">
          
          {/* Category Tabs (Horizontal Swiper at top of left panel) */}
          {currentMode !== "browse_list" && currentMode !== "statistics" && (
            <div className="bg-white rounded-3xl p-3 border border-stone-200/80 shadow-sm">
              <span className="text-[11px] font-bold text-stone-400 uppercase tracking-widest px-3 block mb-1">
                صنف المفردة النشط:
              </span>
              <div className="flex gap-2 overflow-x-auto pb-1 pt-1 scrollbar-none snap-x h-12 items-center">
                {CATEGORIES.map(cat => {
                  const isActive = currentCategory === cat.id;
                  const count = DATA[cat.id]?.length || 0;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setCurrentCategory(cat.id)}
                      className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl whitespace-nowrap snap-center transition-all ${
                        isActive
                          ? "bg-orange-500 text-white font-extrabold shadow-sm shadow-orange-100"
                          : "bg-stone-50 border border-stone-250/50 text-stone-600 hover:bg-stone-100"
                      }`}
                    >
                      <span className="text-sm">{cat.icon}</span>
                      <span className="text-xs font-bold">{cat.label.split(" (")[0]}</span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? "bg-white/20 text-white" : "bg-stone-200/50 text-stone-600"}`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Main Workspace Frame */}
          <div className="flex-1 flex flex-col min-h-[480px]">
            
            {/* Case 1: SMART STUDY FLIP-CARDS */}
            {currentMode === "smart_study" && currentItem && (
              <div className="bg-white rounded-[2.5rem] border border-stone-200/80 shadow-lg p-6 md:p-8 flex-1 flex flex-col justify-between space-y-6 glow-orange-active">
                
                {/* Header elements inside card */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-black uppercase">
                      Leitner Box {leitner[currentItem.id]?.box || 1}
                    </span>
                    <span className="text-xs text-stone-500 font-mono">#{currentItem.id}</span>
                  </div>

                  {/* Toggle Images switch to keep minimalist and academic */}
                  <button
                    onClick={() => setShowImagesGlobal(!showImagesGlobal)}
                    className="flex items-center gap-1.5 text-xs text-stone-500 hover:text-stone-900 bg-[#FAF9F6] border border-stone-200/80 px-3 py-1.5 rounded-full transition-all"
                    title="تفعيل/تعطيل المعاون البصري للتركيز الكامل"
                  >
                    {showImagesGlobal ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                    <span>{showImagesGlobal ? "إخفاء الصورة" : "عرض الصورة"}</span>
                  </button>
                </div>

                {/* Core Flashcard area */}
                <div className="flex-1 flex flex-col items-center justify-center p-4 text-center space-y-6">
                  
                  {/* Auxiliary Visual Image */}
                  {showImagesGlobal && (
                    <div className="relative w-44 h-28 rounded-2xl overflow-hidden shadow-xs border border-stone-100 bg-stone-50">
                      <img 
                        src={getCleanImage(currentItem.wort)} 
                        alt="German word illustration representation" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover select-none object-center opacity-90 transition-all hover:opacity-100"
                      />
                    </div>
                  )}

                  {/* German Target word typography pairs */}
                  <div className="space-y-3">
                    <span className="text-[10px] bg-stone-100 text-stone-500 px-3 py-1 rounded-full font-bold uppercase tracking-widest">
                      الكلمة الألمانية
                    </span>
                    
                    <h2 className="text-4xl md:text-5xl font-black text-stone-900 tracking-tight select-all">
                      {currentItem.wort}
                    </h2>

                    {currentItem.plural && currentItem.plural !== "-" && (
                      <span className="text-xs text-orange-600 bg-orange-50 font-black px-3 py-1 rounded-full inline-block">
                        الجمع: [ {currentItem.plural} ]
                      </span>
                    )}
                  </div>

                  {/* Audio Speaker */}
                  <div className="pt-2">
                    <button 
                      onClick={() => speakGerman(currentItem.wort)}
                      className="w-14 h-14 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center shadow-lg transform active:scale-95 transition-all hover:-translate-y-0.5"
                    >
                      <Volume2 className="h-6 w-6" />
                    </button>
                  </div>

                  {/* Flipped Answer Area */}
                  <div className="w-full max-w-md pt-4">
                    {!cardFlipped ? (
                      <button
                        onClick={() => setCardFlipped(true)}
                        className="w-full py-4 px-6 bg-stone-900 hover:bg-stone-850 text-white font-extrabold rounded-2xl shadow-md transition-all active:scale-98"
                      >
                        إظهار قيمة الكلمة والترجمة ومثال الجملة 👁️
                      </button>
                    ) : (
                      <div className="bg-[#FAF9F6] border border-stone-200 p-5 rounded-2xl text-stone-900 text-right space-y-4 animate-fade-in">
                        
                        <div>
                          <span className="text-[10px] text-stone-400 font-bold block mb-0.5">الدلالة والتفصيل بالعربية:</span>
                          <strong className="text-lg font-black text-stone-850 block">{currentItem.bedeutung}</strong>
                        </div>

                        {currentItem.beispiel && (
                          <div className="border-t border-stone-200/50 pt-3">
                            <span className="text-[10px] text-stone-400 font-bold block mb-0.5">مثال في جملة تفاعلية:</span>
                            <p className="text-xs font-mono font-bold text-stone-700 bg-white p-2 rounded-xl border border-stone-200/50 block text-left" dir="ltr">
                              {currentItem.beispiel}
                            </p>
                          </div>
                        )}

                        <div className="border-t border-stone-200/50 pt-3">
                          <span className="text-[10px] text-emerald-700 font-bold block mb-1">حدد مستوى تمكنك لترقية الكلمة ذكياً:</span>
                          
                          <div className="grid grid-cols-3 gap-2">
                            <button
                              onClick={() => {
                                updateLeitnerProgress(currentItem.id, 1);
                                loadNextSmartItem();
                              }}
                              className="px-2 py-2 bg-rose-50 border border-rose-200 hover:bg-rose-100 text-rose-800 rounded-xl text-xs font-bold text-center"
                            >
                              🔴 صعب / كرر
                            </button>
                            <button
                              onClick={() => {
                                updateLeitnerProgress(currentItem.id, 2);
                                loadNextSmartItem();
                              }}
                              className="px-2 py-2 bg-amber-50 border border-amber-200 hover:bg-amber-100 text-amber-800 rounded-xl text-xs font-bold text-center"
                            >
                              🟡 مألوف
                            </button>
                            <button
                              onClick={() => {
                                updateLeitnerProgress(currentItem.id, 3);
                                loadNextSmartItem();
                              }}
                              className="px-2 py-2 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-800 rounded-xl text-xs font-bold text-center"
                            >
                              🟢 متقن تماماً
                            </button>
                          </div>
                        </div>

                      </div>
                    )}
                  </div>

                </div>

                {/* Footer Controls */}
                <div className="flex items-center justify-between border-t border-stone-100 pt-5 text-xs text-stone-400 font-bold">
                  <span>أنفق ذهنك وركّز على نبرة الكلمة</span>
                  <button 
                    onClick={() => loadNextSmartItem()}
                    className="flex items-center gap-1 hover:text-stone-900 transition-all font-black text-xs text-orange-600 bg-orange-50 px-4 py-2 rounded-xl border border-orange-100"
                  >
                    <span>اللفظ التالي</span>
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                </div>

              </div>
            )}

            {/* Case 2: ARTIKEL TRAINING GAME */}
            {currentMode === "artikel" && currentItem && (
              <div className="bg-white rounded-[2.5rem] border border-stone-200/80 shadow-lg p-6 md:p-8 flex-1 flex flex-col justify-between space-y-6">
                
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-[10px] font-black uppercase">
                    تحدي أداة التعريف (Nomen Artikel)
                  </span>
                  <span className="text-xs text-stone-400 font-mono">#{currentItem.id}</span>
                </div>

                <div className="text-center py-6 space-y-6">
                  
                  {/* Timer display if Hard mode */}
                  {difficulty === "hard" && !hasAnswered && (
                    <div className="inline-flex items-center gap-2 bg-rose-50 text-rose-700 px-3 py-1 rounded-full text-xs font-bold">
                      <Clock className="w-3.5 h-3.5 animate-spin" />
                      <span>{timeLeft} ثانية متبقية!</span>
                    </div>
                  )}

                  <div className="space-y-2">
                    <span className="text-[10px] bg-stone-100 text-stone-500 px-3 py-1 rounded-full font-bold uppercase tracking-widest">
                      ما هي أداة التعريف المناسبة للاسم الآتي؟
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black text-stone-900 tracking-tight">
                      {currentItem.wort.replace(/der |die |das /g, "")}
                    </h2>
                    {currentItem.plural && currentItem.plural !== "-" && (
                      <p className="text-xs text-stone-500 font-mono">صيغة الجمع من الاسم: [ {currentItem.plural} ]</p>
                    )}
                  </div>

                  {/* interactive options */}
                  <div className="grid grid-cols-3 gap-3 max-w-md mx-auto pt-4">
                    <button
                      onClick={() => handleArtikelSelect("der")}
                      disabled={hasAnswered}
                      className={`py-4 rounded-2xl text-lg font-black transition-all ${
                        hasAnswered && currentItem.artikel === "der"
                          ? "bg-blue-600 text-white shadow-lg"
                          : "bg-blue-50/50 hover:bg-blue-100/50 text-blue-700 border border-blue-100/80 disabled:opacity-50"
                      }`}
                    >
                      der
                    </button>
                    <button
                      onClick={() => handleArtikelSelect("die")}
                      disabled={hasAnswered}
                      className={`py-4 rounded-2xl text-lg font-black transition-all ${
                        hasAnswered && currentItem.artikel === "die"
                          ? "bg-rose-600 text-white shadow-lg"
                          : "bg-rose-50/50 hover:bg-rose-100/50 text-rose-700 border border-rose-100/80 disabled:opacity-50"
                      }`}
                    >
                      die
                    </button>
                    <button
                      onClick={() => handleArtikelSelect("das")}
                      disabled={hasAnswered}
                      className={`py-4 rounded-2xl text-lg font-black transition-all ${
                        hasAnswered && currentItem.artikel === "das"
                          ? "bg-amber-600 text-white shadow-lg"
                          : "bg-amber-50/50 hover:bg-amber-100/50 text-amber-700 border border-amber-100/80 disabled:opacity-50"
                      }`}
                    >
                      das
                    </button>
                  </div>

                  {/* Feedback Overlay */}
                  {feedback && (
                    <div className={`p-4 rounded-2xl text-right space-y-2 max-w-md mx-auto animate-fade-in ${
                      feedback.isCorrect ? "bg-emerald-50 text-emerald-950 border border-emerald-200" : "bg-rose-50 text-rose-950 border border-rose-200"
                    }`}>
                      <div className="flex items-center justify-between">
                        <strong className="text-xs font-extrabold">التقييم الفوري:</strong>
                        {feedback.isCorrect ? <Check className="w-5 h-5 text-emerald-600" /> : <X className="w-5 h-5 text-rose-600" />}
                      </div>
                      <p className="text-xs font-bold leading-relaxed">{feedback.message}</p>
                      
                      {/* Detailed info reveal */}
                      <div className="bg-white/60 p-2.5 rounded-xl border border-stone-200/40 text-stone-800 space-y-1">
                        <span className="text-[10px] text-stone-500 font-bold block">الترجمة والدلالة:</span>
                        <span className="text-xs font-black">{currentItem.bedeutung}</span>
                        {currentItem.beispiel && (
                          <div className="border-t border-stone-200/30 pt-1.5 mt-1">
                            <span className="text-[10px] text-stone-400 font-bold block">المثال:</span>
                            <span className="text-xs italic font-mono block text-left" dir="ltr">{currentItem.beispiel}</span>
                          </div>
                        )}
                      </div>

                      <button
                        onClick={() => loadNextSmartItem()}
                        className="w-full mt-2 py-2 bg-stone-900 text-stone-50 font-bold rounded-xl text-xs"
                      >
                        الاستمرار والمتابعة
                      </button>
                    </div>
                  )}

                </div>

                <div className="flex justify-between items-center border-t border-stone-100 pt-4 text-xs text-stone-400">
                  <span>تم تبرير اختيار التكرار المتباعد للمفردة</span>
                  <button 
                    onClick={() => loadNextSmartItem()}
                    className="text-orange-600 hover:underline font-bold"
                  >
                    تجاوز هذه الكلمة
                  </button>
                </div>

              </div>
            )}

            {/* Case 3: SENTENCE BUILDER */}
            {currentMode === "builder" && currentItem && (
              <div className="bg-white rounded-[2.5rem] border border-stone-200/80 shadow-lg p-6 md:p-8 flex-1 flex flex-col justify-between space-y-6">
                
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-800 text-[10px] font-black uppercase">
                    تحدي تركيب وصياغة المفردات
                  </span>
                  <span className="text-xs text-stone-400 font-mono">#{currentItem.id}</span>
                </div>

                <div className="space-y-6 py-4">
                  <div className="text-center space-y-2">
                    <span className="text-[10px] bg-stone-100 text-stone-500 px-3 py-1 rounded-full font-bold uppercase tracking-widest">
                      المعنى المطلوب صياغته بالألمانية:
                    </span>
                    <h2 className="text-2xl font-black text-stone-850">
                      {currentItem.bedeutung}
                    </h2>
                  </div>

                  {/* Built sentence area */}
                  <div className="bg-[#FAF9F6] border border-stone-200 rounded-3xl p-5 min-h-20 flex flex-wrap gap-2 items-center justify-center">
                    {builderAnswer.length === 0 ? (
                      <span className="text-xs text-stone-400 font-bold">انقر فوق البلاطات في الأسفل لتركيب البنية الألمانية...</span>
                    ) : (
                      builderAnswer.map((word, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleTileClick(word, "answer", idx)}
                          className="px-3.5 py-2 bg-stone-900 text-white hover:bg-rose-600 rounded-xl font-bold font-mono text-xs transition-colors shadow-xs"
                          disabled={hasAnswered}
                        >
                          {word}
                        </button>
                      ))
                    )}
                  </div>

                  {/* Word tiles pool */}
                  <div className="flex flex-wrap gap-2.5 items-center justify-center p-3 bg-stone-50 rounded-2xl border border-stone-200/50">
                    {builderPool.map((word, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleTileClick(word, "pool", idx)}
                        className="px-4 py-2.5 bg-white border border-stone-250 hover:bg-stone-50 text-stone-800 rounded-xl font-bold font-mono text-xs transition-colors shadow-xs active:scale-95"
                        disabled={hasAnswered}
                      >
                        {word}
                      </button>
                    ))}
                  </div>

                  {/* Builder Actions */}
                  {!hasAnswered && builderAnswer.length > 0 && (
                    <button
                      onClick={checkSentenceBuilder}
                      className="w-full py-3.5 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl font-black shadow-md block transition-colors"
                    >
                      تأكيد والتحقق من الترتيب الإملائي والتركيبي
                    </button>
                  )}

                  {/* Feedback overlay */}
                  {feedback && (
                    <div className={`p-4 rounded-2xl text-right space-y-2 max-w-md mx-auto animate-fade-in ${
                      feedback.isCorrect ? "bg-emerald-50 text-emerald-950 border border-emerald-200" : "bg-rose-50 text-rose-950 border border-rose-200"
                    }`}>
                      <p className="text-xs font-bold leading-relaxed">{feedback.message}</p>
                      
                      <div className="bg-white/60 p-2.5 rounded-xl border border-stone-200/40 text-stone-800 space-y-1">
                        <span className="text-[10px] text-stone-500 font-bold block">الترجمة بالعربية:</span>
                        <strong className="text-xs font-black block">{currentItem.bedeutung}</strong>
                      </div>

                      {currentItem.beispiel && (
                        <div className="bg-white/60 p-2 text-stone-800 text-xs rounded-xl font-mono block text-left" dir="ltr">
                          {currentItem.beispiel}
                        </div>
                      )}
                      <button
                        onClick={() => loadNextSmartItem()}
                        className="w-full mt-2 py-2 bg-stone-900 text-stone-50 font-bold rounded-xl text-xs"
                      >
                        الإصطلاح القادم
                      </button>
                    </div>
                  )}

                </div>

                <div className="flex justify-between items-center border-t border-stone-100 pt-4 text-xs text-stone-400">
                  <span>تم استخلاص الكلمات المبعثرة بالترتيب</span>
                  <button 
                    onClick={() => loadNextSmartItem()}
                    className="text-orange-600 hover:underline font-bold"
                  >
                    تخطي
                  </button>
                </div>

              </div>
            )}

            {/* Case 4: FILL IN THE BLANK */}
            {currentMode === "fill_blank" && currentItem && (
              <div className="bg-white rounded-[2.5rem] border border-stone-200/80 shadow-lg p-6 md:p-8 flex-1 flex flex-col justify-between space-y-6">
                
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-850 text-[10px] font-black uppercase">
                    إكمال النص النحوي (Fill in the blanks)
                  </span>
                  <span className="text-xs text-stone-400 font-mono">#{currentItem.id}</span>
                </div>

                <div className="space-y-6 py-4">
                  <div className="text-center space-y-2">
                    <span className="text-[10px] bg-stone-100 text-stone-500 px-3 py-1 rounded-full font-bold uppercase tracking-widest">
                      الدلالة والمفهوم باللغة العربية:
                    </span>
                    <h3 className="text-xl font-black text-stone-800">{currentItem.bedeutung}</h3>
                  </div>

                  {/* Sentence representation with blank */}
                  <div className="p-5 bg-[#FAF9F6] border border-stone-200 rounded-3xl text-center">
                    <span className="text-[10px] text-stone-400 font-bold block mb-2 uppercase">الجملة الألمانية وبها فراغ:</span>
                    <h2 className="text-2xl font-black tracking-wide font-sans text-stone-900">
                      {sentenceWords.map((word, idx) => 
                        idx === blankIndex ? (
                          <span key={idx} className="text-orange-500 font-black border-b-2 border-orange-500 px-2 blink">
                            [ _ _ _ _ ]
                          </span>
                        ) : (
                          word + " "
                        )
                      )}
                    </h2>
                  </div>

                  {/* Manual input form */}
                  <div className="max-w-md mx-auto space-y-3 text-right">
                    <label className="text-xs font-bold text-stone-600 block">اكتب اللفظ المفقود بدقة تامة:</label>
                    <input
                      type="text"
                      value={fillBlankInput}
                      onChange={(e) => setFillBlankInput(e.target.value)}
                      placeholder="املاء الفراغ الإملائي..."
                      dir="ltr"
                      disabled={hasAnswered}
                      className="w-full px-4 py-3 bg-white border border-stone-300 focus:ring-2 focus:ring-orange-500 rounded-xl text-center font-mono font-bold text-stone-900"
                    />

                    {!hasAnswered && (
                      <button
                        onClick={verifyFillBlank}
                        disabled={!fillBlankInput.trim()}
                        className="w-full py-3.5 bg-stone-900 hover:bg-stone-850 text-white rounded-2xl font-black shadow-md block transition-colors disabled:opacity-40"
                      >
                        التحقق من إملاء الكلمة
                      </button>
                    )}
                  </div>

                  {/* Feedback overlay */}
                  {feedback && (
                    <div className={`p-4 rounded-2xl text-right space-y-2 max-w-md mx-auto animate-fade-in ${
                      feedback.isCorrect ? "bg-emerald-50 text-emerald-950 border border-emerald-200" : "bg-rose-50 text-rose-950 border border-rose-200"
                    }`}>
                      <p className="text-xs font-bold leading-relaxed">{feedback.message}</p>
                      
                      <div className="bg-white/60 p-2.5 rounded-xl border border-stone-200/40 text-stone-800 space-y-1">
                        <span className="text-[10px] text-stone-500 font-bold block">الترجمة بالعربية:</span>
                        <strong className="text-xs font-black block">{currentItem.bedeutung}</strong>
                      </div>

                      <div className="bg-white/60 p-2.5 rounded-xl border border-stone-200/40 text-stone-800 space-y-1">
                        <span className="text-[10px] text-stone-500 font-bold block">الجملة الكاملة النموذجية:</span>
                        <p className="text-xs font-mono font-bold text-left" dir="ltr">{currentItem.wort}</p>
                      </div>

                      <button
                        onClick={() => loadNextSmartItem()}
                        className="w-full mt-2 py-2 bg-stone-900 text-stone-50 font-bold rounded-xl text-xs"
                      >
                        الاستمرار
                      </button>
                    </div>
                  )}

                </div>

                <div className="flex justify-between items-center border-t border-stone-100 pt-4 text-xs text-stone-400">
                  <span>اللغز النحوي المعتمد على المفردة</span>
                  <button 
                    onClick={() => loadNextSmartItem()}
                    className="text-orange-600 hover:underline font-bold"
                  >
                    تخطي
                  </button>
                </div>

              </div>
            )}

            {/* Case 5: DICTIONARY BROWSER */}
            {currentMode === "browse_list" && (
              <div className="bg-white rounded-[2.5rem] border border-stone-200/80 shadow-lg p-6 md:p-8 flex-1 flex flex-col space-y-5">
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-100 pb-4">
                  <div>
                    <h3 className="text-base font-extrabold text-stone-900">معاجم المفردات والتنقيب الدقيق</h3>
                    <p className="text-xs text-stone-500">تصفح الكلمات النموذجية، واضرب في اللفظ الصوتي.</p>
                  </div>
                  
                  {/* Category Filter */}
                  <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
                    <button
                      onClick={() => setBrowseCategoryFilter("all")}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                        browseCategoryFilter === "all" ? "bg-orange-500 text-white" : "bg-stone-100 text-stone-600 hover:bg-stone-200/50"
                      }`}
                    >
                      كل الفئات
                    </button>
                    {CATEGORIES.map(cat => (
                      <button
                        key={cat.id}
                        onClick={() => setBrowseCategoryFilter(cat.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                          browseCategoryFilter === cat.id ? "bg-orange-500 text-white" : "bg-stone-100 text-stone-600 hover:bg-stone-200/50"
                        }`}
                      >
                        {cat.label.split(" (")[0]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Search Bar Block */}
                <div className="relative">
                  <Search className="absolute right-4 top-3.5 h-4 w-4 text-stone-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="ابحث عن كلمة بالألمانية أو بمعناها بالعربية..."
                    className="w-full px-4 pr-11 py-3 bg-[#FAF9F6] border border-stone-200 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 rounded-2xl text-xs font-bold text-stone-800"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery("")}
                      className="absolute left-4 top-3 h-5 w-5 bg-stone-200 text-stone-700 hover:bg-stone-300 rounded-full flex items-center justify-center text-xs"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>

                {/* Virtualized grid items list scrollable */}
                <div className="flex-1 overflow-y-auto max-h-[500px] space-y-2.5 pr-1">
                  {filteredBrowserItems.length === 0 ? (
                    <div className="text-center py-12 text-stone-400 space-y-2">
                      <Search className="h-8 w-8 mx-auto stroke-1" />
                      <p className="text-xs font-extrabold">عذراً، لم نثبت مفردة في المعجم تطابق الكلمات المبحوثة.</p>
                    </div>
                  ) : (
                    filteredBrowserItems.map((item, index) => {
                      const box = leitner[item.id]?.box || 1;
                      return (
                        <div
                          key={item.id}
                          className="p-4 bg-[#FAF9F6] border border-stone-200 hover:border-orange-200 rounded-2xl flex items-center justify-between gap-4 transition-all"
                        >
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => speakGerman(item.wort)}
                              className="w-10 h-10 bg-white hover:bg-orange-500 hover:text-white text-stone-700 border border-stone-200 rounded-full flex items-center justify-center shadow-xs shrink-0 transition-colors"
                              title="استمع للفظ"
                            >
                              <Volume2 className="h-4.5 w-4.5" />
                            </button>
                            <div className="text-right space-y-0.5">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <h4 className="text-sm font-black text-stone-900 leading-tight">
                                  {item.wort}
                                </h4>
                                {item.artikel && (
                                  <span className={`px-1.5 py-0.2 rounded-md text-[9px] font-black uppercase text-white ${
                                    item.artikel === "der" ? "bg-blue-500" : item.artikel === "die" ? "bg-rose-500" : "bg-amber-500"
                                  }`}>
                                    {item.artikel}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-stone-600 font-bold">{item.bedeutung}</p>
                              {item.beispiel && (
                                <p className="text-[10px] text-stone-400 font-mono" dir="ltr">{item.beispiel}</p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className={`text-[10px] px-2.5 py-1 rounded-full font-black ${
                              box === 1 ? "bg-stone-200 text-stone-700" : box === 2 ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"
                            }`}>
                              صندوق {box}
                            </span>
                            
                            <button
                              onClick={() => {
                                setCurrentCategory(getCateogryByItemId(item.id));
                                setCurrentMode("smart_study");
                                loadNextSmartItem(item);
                              }}
                              className="text-xs text-orange-600 hover:text-orange-900 bg-white border border-stone-200 px-3 py-1.5 rounded-xl font-bold"
                            >
                              ممارسة 🧠
                            </button>
                          </div>
                      </div>
                    );
                  })
                )}
              </div>

                {/* Footer specs counts */}
                <div className="text-xs text-stone-400 font-bold text-center border-t border-stone-100 pt-3">
                  تصفح شامل لـ {filteredBrowserItems.length} مفردة وتركيب مصنف لغوياً بمشروعك
                </div>

              </div>
            )}

            {/* Case 6: STATISTICS FRAME & CHARTS */}
            {currentMode === "statistics" && (
              <div className="bg-white rounded-[2.5rem] border border-stone-200/80 shadow-lg p-6 md:p-8 flex-1 flex flex-col space-y-6">
                
                <div>
                  <h3 className="text-base font-extrabold text-stone-900">تحليلات الذاكرة ومؤشر الاستحواذ</h3>
                  <p className="text-xs text-stone-500">رسومات ومنحنيات توضّح أداء الحفظ التراكمي وتوزيع الصناديق.</p>
                </div>

                {/* Grid score indicators */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 bg-[#FAF9F6] border border-stone-200 rounded-2xl text-center space-y-1">
                    <span className="text-[10px] text-stone-400 font-bold block uppercase">إجمالي الكلمات</span>
                    <strong className="text-xl font-black text-stone-900 block">{boxStatuses.totalWords}</strong>
                  </div>
                  <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-center space-y-1">
                    <span className="text-[10px] text-emerald-700 font-bold block uppercase">الكلمات المتقنة (صندوق 3)</span>
                    <strong className="text-xl font-black text-emerald-700 block">{boxStatuses.box3}</strong>
                  </div>
                  <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl text-center space-y-1">
                    <span className="text-[10px] text-amber-700 font-bold block uppercase">مألوفة لم تكتمل (صندوق 2)</span>
                    <strong className="text-xl font-black text-amber-700 block">{boxStatuses.box2}</strong>
                  </div>
                  <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl text-center space-y-1">
                    <span className="text-[10px] text-rose-700 font-bold block uppercase">صعبة / جديدة (صندوق 1)</span>
                    <strong className="text-xl font-black text-rose-700 block">{boxStatuses.box1}</strong>
                  </div>
                </div>

                {/* Graphical charts visualization via Recharts */}
                <div className="bg-stone-50/50 p-4 border border-stone-200/60 rounded-3xl space-y-3">
                  <h4 className="text-xs font-black text-stone-700 flex items-center gap-1.5">
                    <TrendingUp className="h-3.5 w-3.5 text-orange-500" />
                    <span>توزيع مستويات الحفظ بصناديق لايتنر للمصنفات الأساسية:</span>
                  </h4>
                  
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={rechartData}>
                        <XAxis dataKey="name" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                        <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                        <Tooltip contentStyle={{ fontSize: "11px", borderRadius: "12px", border: "1px solid #e2e8f0" }} />
                        <Bar dataKey="جديدة/صعبة" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="مألوفة" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="متقنة ✨" fill="#10b981" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Mastery insights and tips */}
                <div className="bg-orange-50 border border-orange-100 p-4 rounded-2xl flex items-start gap-3">
                  <span className="text-xl">💡</span>
                  <div>
                    <h5 className="text-xs font-black text-orange-900 mb-0.5">توجيه ذكي لتسريع الحفظ والاستحواذ:</h5>
                    <p className="text-[11px] text-orange-950 leading-relaxed">
                      الكلمات المتقنة في صندوق 3 نوصي بمراجعتها كل 10-15 يوماً فقط. بينما الكلمات المتواجدة بصندوق 1 نوصيك بشدة بممارستها يومياً من خلال أنماط "تخمين أداة التعريف (Artikel)" و "مركّب الجمل والفراغات"!
                    </p>
                  </div>
                </div>

              </div>
            )}

          </div>

        </div>

      </main>

    </div>
  );

  // Quick helper to reverse identify parent category
  function getCateogryByItemId(id: string): string {
    const keys = Object.keys(DATA);
    for (const k of keys) {
      if (DATA[k].some(item => item.id === id)) {
        return k;
      }
    }
    return "nomen";
  }
}
