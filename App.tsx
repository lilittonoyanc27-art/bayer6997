/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  Languages,
  Gamepad2,
  Sparkles,
  Volume2,
  VolumeX,
  Star,
  Search,
  Award,
  RotateCcw,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Lightbulb,
  ArrowRight,
  Shuffle,
  Volume,
  Smile,
  Flame,
  Check,
  X,
  Trophy,
  Activity,
  ThumbsUp,
  Layers,
  Bookmark
} from 'lucide-react';
import { SENTENCES, VOCABULARY, Sentence, VocabularyWord } from './data';

export default function App() {
  // Navigation Tabs
  const [activeTab, setActiveTab] = useState<'phrases' | 'vocab' | 'match' | 'quiz' | 'flashcards'>('phrases');

  // Persistence State
  const [learnedSentences, setLearnedSentences] = useState<number[]>([]);
  const [starredSentences, setStarredSentences] = useState<number[]>([]);
  const [learnedWords, setLearnedWords] = useState<number[]>([]);
  
  // Audio Speech Control
  const [speechSupported, setSpeechSupported] = useState(false);
  const [slowAudio, setSlowAudio] = useState(false);
  const [currentlySpeaking, setCurrentlySpeaking] = useState<string | null>(null);

  // Phrases Tab State
  const [phraseSearch, setPhraseSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [revealedPhrases, setRevealedPhrases] = useState<number[]>([]);

  // Vocab Tab State
  const [vocabSearch, setVocabSearch] = useState('');
  const [selectedVocabCategory, setSelectedVocabCategory] = useState<string>('all');

  // Match Game State
  const [matchCards, setMatchCards] = useState<Array<{ id: string; originalId: number; text: string; lang: 'arm' | 'esp'; matched: boolean; selected: boolean }>>([]);
  const [firstMatchCard, setFirstMatchCard] = useState<string | null>(null);
  const [secondMatchCard, setSecondMatchCard] = useState<string | null>(null);
  const [matchScore, setMatchScore] = useState(0);
  const [matchMoves, setMatchMoves] = useState(0);
  const [matchHighScore, setMatchHighScore] = useState(0);
  const [matchTime, setMatchTime] = useState(0);
  const [matchTimerActive, setMatchTimerActive] = useState(false);
  const [matchCompleted, setMatchCompleted] = useState(false);

  // Quiz Game State
  const [quizScore, setQuizScore] = useState(0);
  const [quizRound, setQuizRound] = useState(1);
  const [quizMaxRounds] = useState(10);
  const [currentQuestion, setCurrentQuestion] = useState<{
    word: VocabularyWord;
    options: string[];
    correctIndex: number;
    direction: 'arm-to-esp' | 'esp-to-arm';
  } | null>(null);
  const [quizSelectedOption, setQuizSelectedOption] = useState<number | null>(null);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [quizStreak, setQuizStreak] = useState(0);
  const [quizStreakMax, setQuizStreakMax] = useState(0);
  const [quizHistory, setQuizHistory] = useState<Array<{ word: VocabularyWord; correct: boolean; userSelection: string; correctSelection: string }>>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  // Flashcards Game State
  const [flashcardWords, setFlashcardWords] = useState<VocabularyWord[]>([]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [flashcardStreak, setFlashcardStreak] = useState(0);
  const [flashcardStreakMax, setFlashcardStreakMax] = useState(0);
  const [flashcardDirection, setFlashcardDirection] = useState<'arm-to-esp' | 'esp-to-arm'>('arm-to-esp');
  const [flashcardAutoplay, setFlashcardAutoplay] = useState(true);
  const [cardsStatus, setCardsStatus] = useState<Record<number, 'known' | 'learning' | 'unseen'>>({});

  // Initialize Speech Synthesis & Load Settings
  useEffect(() => {
    if ('speechSynthesis' in window) {
      setSpeechSupported(true);
      // Trigger voice pre-loading for Chrome/Safari
      window.speechSynthesis.getVoices();
    }

    // Load Local Storage
    const savedLearned = localStorage.getItem('learned_sentences');
    if (savedLearned) setLearnedSentences(JSON.parse(savedLearned));

    const savedStarred = localStorage.getItem('starred_sentences');
    if (savedStarred) setStarredSentences(JSON.parse(savedStarred));

    const savedLearnedWords = localStorage.getItem('learned_words');
    if (savedLearnedWords) setLearnedWords(JSON.parse(savedLearnedWords));

    const savedMatchHighScore = localStorage.getItem('match_high_score');
    if (savedMatchHighScore) setMatchHighScore(parseInt(savedMatchHighScore, 10));

    const savedFlashcardStreakMax = localStorage.getItem('flashcard_streak_max');
    if (savedFlashcardStreakMax) setFlashcardStreakMax(parseInt(savedFlashcardStreakMax, 10));
  }, []);

  // Save to Local Storage helpers
  const toggleLearnedSentence = (id: number) => {
    const updated = learnedSentences.includes(id)
      ? learnedSentences.filter(sid => sid !== id)
      : [...learnedSentences, id];
    setLearnedSentences(updated);
    localStorage.setItem('learned_sentences', JSON.stringify(updated));
  };

  const toggleStarredSentence = (id: number) => {
    const updated = starredSentences.includes(id)
      ? starredSentences.filter(sid => sid !== id)
      : [...starredSentences, id];
    setStarredSentences(updated);
    localStorage.setItem('starred_sentences', JSON.stringify(updated));
  };

  const toggleLearnedWord = (id: number) => {
    const updated = learnedWords.includes(id)
      ? learnedWords.filter(wid => wid !== id)
      : [...learnedWords, id];
    setLearnedWords(updated);
    localStorage.setItem('learned_words', JSON.stringify(updated));
  };

  // TTS Voice Speak Function
  const speakSpanish = (text: string) => {
    if (!speechSupported) return;
    window.speechSynthesis.cancel();
    
    // Strip punctuation to make it sound cleaner
    const cleanedText = text.replace(/[։]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanedText);
    utterance.lang = 'es-ES';
    utterance.rate = slowAudio ? 0.65 : 0.95;
    
    utterance.onstart = () => setCurrentlySpeaking(text);
    utterance.onend = () => setCurrentlySpeaking(null);
    utterance.onerror = () => setCurrentlySpeaking(null);

    const voices = window.speechSynthesis.getVoices();
    const spanishVoice = voices.find(voice => voice.lang.startsWith('es-'));
    if (spanishVoice) {
      utterance.voice = spanishVoice;
    }
    
    window.speechSynthesis.speak(utterance);
  };

  // --- PHRASES TAB COMPUTATIONS & ACTIONS ---
  const categories = useMemo(() => {
    const list = Array.from(new Set(SENTENCES.map(s => s.category)));
    return [
      { id: 'all', labelArm: 'Բոլորը', labelEn: 'All' },
      ...list.map(cat => {
        const matching = SENTENCES.find(s => s.category === cat);
        return {
          id: cat,
          labelArm: matching ? matching.categoryLabel.split(' / ')[0] : cat,
          labelEn: matching ? matching.categoryLabel.split(' / ')[1] : cat
        };
      })
    ];
  }, []);

  const filteredSentences = useMemo(() => {
    return SENTENCES.filter(s => {
      const matchesSearch = s.arm.toLowerCase().includes(phraseSearch.toLowerCase()) || 
                            s.esp.toLowerCase().includes(phraseSearch.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || s.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [phraseSearch, selectedCategory]);

  const toggleRevealPhrase = (id: number) => {
    if (revealedPhrases.includes(id)) {
      setRevealedPhrases(revealedPhrases.filter(pid => pid !== id));
    } else {
      setRevealedPhrases([...revealedPhrases, id]);
    }
  };

  const revealAllPhrases = () => {
    setRevealedPhrases(filteredSentences.map(s => s.id));
  };

  const hideAllPhrases = () => {
    setRevealedPhrases([]);
  };


  // --- VOCABULARY TAB COMPUTATIONS & ACTIONS ---
  const vocabCategories = useMemo(() => {
    const list = Array.from(new Set(VOCABULARY.map(v => v.category)));
    return ['all', ...list];
  }, []);

  const filteredVocab = useMemo(() => {
    return VOCABULARY.filter(v => {
      const matchesSearch = v.arm.toLowerCase().includes(vocabSearch.toLowerCase()) ||
                            v.esp.toLowerCase().includes(vocabSearch.toLowerCase());
      const matchesCategory = selectedVocabCategory === 'all' || v.category === selectedVocabCategory;
      return matchesSearch && matchesCategory;
    });
  }, [vocabSearch, selectedVocabCategory]);


  // --- MATCH GAME TIMER ---
  useEffect(() => {
    let interval: any;
    if (matchTimerActive && !matchCompleted) {
      interval = setInterval(() => {
        setMatchTime(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [matchTimerActive, matchCompleted]);

  // MATCH GAME INITIATION
  const startMatchGame = () => {
    // Select 6 random vocabulary words
    const shuffledVocab = [...VOCABULARY].sort(() => 0.5 - Math.random());
    const selected = shuffledVocab.slice(0, 6);

    const cards: any[] = [];
    selected.forEach((word) => {
      cards.push({
        id: `arm-${word.id}`,
        originalId: word.id,
        text: word.arm,
        lang: 'arm',
        matched: false,
        selected: false
      });
      cards.push({
        id: `esp-${word.id}`,
        originalId: word.id,
        text: word.esp,
        lang: 'esp',
        matched: false,
        selected: false
      });
    });

    // Shuffle the final cards
    const shuffledCards = cards.sort(() => 0.5 - Math.random());
    setMatchCards(shuffledCards);
    setFirstMatchCard(null);
    setSecondMatchCard(null);
    setMatchScore(0);
    setMatchMoves(0);
    setMatchTime(0);
    setMatchCompleted(false);
    setMatchTimerActive(true);
  };

  // HANDLE MATCH GAME CARD CLICK
  const handleMatchCardClick = (cardId: string) => {
    const card = matchCards.find(c => c.id === cardId);
    if (!card || card.matched || card.selected) return;

    // Start timer on first move
    if (!matchTimerActive) {
      setMatchTimerActive(true);
    }

    // Set selection
    setMatchCards(prev => prev.map(c => c.id === cardId ? { ...c, selected: true } : c));

    if (!firstMatchCard) {
      setFirstMatchCard(cardId);
    } else if (!secondMatchCard) {
      setSecondMatchCard(cardId);
      setMatchMoves(prev => prev + 1);

      // Compare
      const firstCardObj = matchCards.find(c => c.id === firstMatchCard)!;
      const secondCardObj = card;

      if (firstCardObj.originalId === secondCardObj.originalId && firstCardObj.lang !== secondCardObj.lang) {
        // MATCH!
        setTimeout(() => {
          setMatchCards(prev => prev.map(c => 
            (c.id === firstMatchCard || c.id === cardId) 
              ? { ...c, matched: true, selected: false } 
              : c
          ));
          setFirstMatchCard(null);
          setSecondMatchCard(null);
          setMatchScore(prev => {
            const nextScore = prev + 1;
            if (nextScore === 6) {
              setMatchCompleted(true);
              setMatchTimerActive(false);
              // Update High Score
              const elapsed = matchTime;
              if (matchHighScore === 0 || elapsed < matchHighScore) {
                setMatchHighScore(elapsed);
                localStorage.setItem('match_high_score', elapsed.toString());
              }
            }
            return nextScore;
          });
        }, 300);
      } else {
        // NO MATCH
        setTimeout(() => {
          setMatchCards(prev => prev.map(c => 
            (c.id === firstMatchCard || c.id === cardId) 
              ? { ...c, selected: false } 
              : c
          ));
          setFirstMatchCard(null);
          setSecondMatchCard(null);
        }, 1000);
      }
    }
  };


  // --- QUIZ GAME LOGIC ---
  const generateQuizQuestion = (currentRound: number, history: any[]) => {
    if (currentRound > quizMaxRounds) {
      setQuizCompleted(true);
      return;
    }

    // Pick a random word
    const randWord = VOCABULARY[Math.floor(Math.random() * VOCABULARY.length)];
    
    // Choose direction: Armenian to Spanish (70% probability) or Spanish to Armenian (30%)
    const direction = Math.random() > 0.3 ? 'arm-to-esp' : 'esp-to-arm';
    
    // Generate distractors of the same language
    const correctVal = direction === 'arm-to-esp' ? randWord.esp : randWord.arm;
    const others = VOCABULARY.filter(v => v.id !== randWord.id);
    const distractorVals = others
      .map(v => direction === 'arm-to-esp' ? v.esp : v.arm)
      // unique values
      .filter((v, i, arr) => arr.indexOf(v) === i)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    
    const options = [correctVal, ...distractorVals].sort(() => 0.5 - Math.random());
    const correctIndex = options.indexOf(correctVal);

    setCurrentQuestion({
      word: randWord,
      options,
      correctIndex,
      direction
    });
    setQuizSelectedOption(null);
    setQuizAnswered(false);
  };

  const startQuizGame = () => {
    setQuizScore(0);
    setQuizRound(1);
    setQuizStreak(0);
    setQuizStreakMax(0);
    setQuizHistory([]);
    setQuizCompleted(false);
    generateQuizQuestion(1, []);
  };

  const handleQuizAnswer = (optionIdx: number) => {
    if (quizAnswered || !currentQuestion) return;
    setQuizSelectedOption(optionIdx);
    setQuizAnswered(true);

    const isCorrect = optionIdx === currentQuestion.correctIndex;
    let nextStreak = quizStreak;
    if (isCorrect) {
      setQuizScore(prev => prev + 1);
      nextStreak += 1;
      setQuizStreak(nextStreak);
      if (nextStreak > quizStreakMax) {
        setQuizStreakMax(nextStreak);
      }
      // Auto speak the correct Spanish word
      const espText = currentQuestion.word.esp;
      speakSpanish(espText);
    } else {
      setQuizStreak(0);
    }

    setQuizHistory(prev => [
      ...prev,
      {
        word: currentQuestion.word,
        correct: isCorrect,
        userSelection: currentQuestion.options[optionIdx],
        correctSelection: currentQuestion.options[currentQuestion.correctIndex]
      }
    ]);
  };

  const handleNextQuizRound = () => {
    const nextRound = quizRound + 1;
    setQuizRound(nextRound);
    generateQuizQuestion(nextRound, quizHistory);
  };

  // --- FLASHCARDS GAME LOGIC ---
  const initFlashcardGame = (forceNewDeck = false) => {
    let deck = [...flashcardWords];
    if (deck.length === 0 || forceNewDeck) {
      // Get 30 random words from VOCABULARY
      const shuffled = [...VOCABULARY].sort(() => 0.5 - Math.random());
      deck = shuffled.slice(0, 30);
      setFlashcardWords(deck);
      
      // Initialize statuses
      const initialStatus: Record<number, 'known' | 'learning' | 'unseen'> = {};
      deck.forEach(w => {
        initialStatus[w.id] = 'unseen';
      });
      setCardsStatus(initialStatus);
    }
    
    setCurrentCardIndex(0);
    setCardFlipped(false);
  };

  const handleFlashcardFlip = () => {
    const nextFlipped = !cardFlipped;
    setCardFlipped(nextFlipped);
    
    // Auto-speak Spanish word when revealed (if autoplay is enabled)
    if (nextFlipped && flashcardAutoplay) {
      const activeWord = flashcardWords[currentCardIndex];
      if (activeWord) {
        speakSpanish(activeWord.esp);
      }
    }
  };

  const handleFlashcardRate = (isCorrect: boolean) => {
    const activeWord = flashcardWords[currentCardIndex];
    if (!activeWord) return;

    // Update status
    setCardsStatus(prev => ({
      ...prev,
      [activeWord.id]: isCorrect ? 'known' : 'learning'
    }));

    // Update Streak
    if (isCorrect) {
      const nextStreak = flashcardStreak + 1;
      setFlashcardStreak(nextStreak);
      if (nextStreak > flashcardStreakMax) {
        setFlashcardStreakMax(nextStreak);
        localStorage.setItem('flashcard_streak_max', nextStreak.toString());
      }
    } else {
      setFlashcardStreak(0);
    }

    // Move to next card (if not the last one)
    if (currentCardIndex < flashcardWords.length - 1) {
      setTimeout(() => {
        setCardFlipped(false);
        setCurrentCardIndex(prev => prev + 1);
        
        // Speak on transition if it's Spanish on front
        if (flashcardDirection === 'esp-to-arm' && flashcardAutoplay) {
          const nextWord = flashcardWords[currentCardIndex + 1];
          if (nextWord) {
            setTimeout(() => speakSpanish(nextWord.esp), 100);
          }
        }
      }, 300);
    } else {
      // Completed last card
      setTimeout(() => {
        setCardFlipped(false);
        setCurrentCardIndex(30); // 30 represents completion
      }, 300);
    }
  };

  const handleFlashcardNext = () => {
    if (currentCardIndex < flashcardWords.length - 1) {
      setCardFlipped(false);
      setCurrentCardIndex(prev => prev + 1);
      if (flashcardDirection === 'esp-to-arm' && flashcardAutoplay) {
        const nextWord = flashcardWords[currentCardIndex + 1];
        if (nextWord) {
          setTimeout(() => speakSpanish(nextWord.esp), 100);
        }
      }
    }
  };

  const handleFlashcardPrev = () => {
    if (currentCardIndex > 0) {
      setCardFlipped(false);
      setCurrentCardIndex(prev => prev - 1);
      if (flashcardDirection === 'esp-to-arm' && flashcardAutoplay) {
        const prevWord = flashcardWords[currentCardIndex - 1];
        if (prevWord) {
          setTimeout(() => speakSpanish(prevWord.esp), 100);
        }
      }
    }
  };

  const handleFlashcardDirectionToggle = () => {
    const nextDir = flashcardDirection === 'arm-to-esp' ? 'esp-to-arm' : 'arm-to-esp';
    setFlashcardDirection(nextDir);
    setCardFlipped(false);
    
    // Auto speak if Spanish is on front now
    if (nextDir === 'esp-to-arm' && flashcardAutoplay) {
      const activeWord = flashcardWords[currentCardIndex];
      if (activeWord) {
        setTimeout(() => speakSpanish(activeWord.esp), 100);
      }
    }
  };

  // Voice setup pre-fetch on interaction
  const warmSpeech = () => {
    if (speechSupported) {
      speakSpanish("Hola");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Top Notification Banner */}
      <div className="bg-gradient-to-r from-indigo-700 via-indigo-600 to-indigo-800 text-white text-xs md:text-sm py-2 px-4 text-center font-medium shadow-sm flex items-center justify-center gap-2">
        <Sparkles className="w-4 h-4 animate-pulse text-yellow-300" />
        <span>Իսպաներենի ինտերակտիվ ուսուցում հայերենով: Սովորեք նախադասություններ և խաղացեք բառախաղեր։</span>
      </div>

      {/* Main Header */}
      <header className="bg-white border-b border-slate-200/80 py-5 px-4 md:px-8 sticky top-0 z-50 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-md shadow-indigo-100 transform hover:scale-105 transition-transform">
              <Languages className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 font-display">
                <span className="text-xl font-extrabold tracking-tight text-slate-900">Linguist</span>
                <span className="text-slate-300 font-light">|</span>
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50/80 px-2.5 py-1 rounded-md">ARM ➔ ESP</span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">
                Ինտերակտիվ իսպաներենի ուսուցում և բառապաշարի խաղեր
              </p>
            </div>
          </div>

          {/* Core Stat Widgets */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="bg-slate-50 hover:bg-slate-100 border border-slate-200/60 rounded-xl px-3.5 py-1.5 flex items-center gap-2 text-xs md:text-sm font-semibold text-slate-700 transition-colors">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              <span>Սովորած՝ <b className="text-indigo-700 font-extrabold">{learnedSentences.length}</b> / 20</span>
            </div>
            
            <div className="bg-slate-50 hover:bg-slate-100 border border-slate-200/60 rounded-xl px-3.5 py-1.5 flex items-center gap-2 text-xs md:text-sm font-semibold text-slate-700 transition-colors">
              <CheckCircle2 className="w-4 h-4 text-indigo-600" />
              <span>Բառեր՝ <b className="text-indigo-700 font-extrabold">{learnedWords.length}</b> / 68</span>
            </div>

            {matchHighScore > 0 && (
              <div className="bg-amber-50 rounded-xl px-3.5 py-1.5 flex items-center gap-2 text-xs md:text-sm font-semibold text-amber-800 border border-amber-200">
                <Trophy className="w-4 h-4 text-amber-500" />
                <span>Ռեկորդ՝ <b className="font-extrabold">{matchHighScore}վ</b></span>
              </div>
            )}

            {/* Slow sound toggle */}
            <button
              onClick={() => {
                setSlowAudio(!slowAudio);
                warmSpeech();
              }}
              title={slowAudio ? "Դանդաղ արտասանությունը միացված է" : "Միացնել դանդաղ արտասանությունը"}
              className={`px-3 py-1.5 rounded-xl border text-xs md:text-sm font-semibold flex items-center gap-1.5 transition-all ${
                slowAudio 
                  ? 'bg-indigo-50 text-indigo-700 border-indigo-200 shadow-xs' 
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Activity className={`w-3.5 h-3.5 ${slowAudio ? 'animate-pulse text-indigo-600' : 'text-slate-400'}`} />
              <span>{slowAudio ? "Դանդաղ 🐢" : "Արագ ⚡"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex-1 w-full flex flex-col">
        {/* Navigation Tabs Bar */}
        <div className="bg-slate-100 p-1 rounded-2xl flex flex-wrap gap-1 mb-8 max-w-2xl mx-auto w-full border border-slate-200/60 shadow-xs font-display">
          <button
            onClick={() => { setActiveTab('phrases'); warmSpeech(); }}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs md:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'phrases'
                ? 'bg-indigo-50/80 text-indigo-600 border border-indigo-100 shadow-xs'
                : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/20'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Նախադասություններ</span>
          </button>
          <button
            onClick={() => { setActiveTab('vocab'); warmSpeech(); }}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs md:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'vocab'
                ? 'bg-indigo-50/80 text-indigo-600 border border-indigo-100 shadow-xs'
                : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/20'
            }`}
          >
            <Languages className="w-4 h-4" />
            <span>Բառարան</span>
          </button>
          <button
            onClick={() => { 
              setActiveTab('match'); 
              if (matchCards.length === 0) startMatchGame();
              warmSpeech();
            }}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs md:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'match'
                ? 'bg-indigo-50/80 text-indigo-600 border border-indigo-100 shadow-xs'
                : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/20'
            }`}
          >
            <Gamepad2 className="w-4 h-4" />
            <span>Զույգեր</span>
          </button>
          <button
            onClick={() => { 
              setActiveTab('quiz'); 
              if (!currentQuestion) startQuizGame();
              warmSpeech();
            }}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs md:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'quiz'
                ? 'bg-indigo-50/80 text-indigo-600 border border-indigo-100 shadow-xs'
                : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/20'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Գուշակիր</span>
          </button>
          <button
            onClick={() => { 
              setActiveTab('flashcards'); 
              if (flashcardWords.length === 0) initFlashcardGame();
              warmSpeech();
            }}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs md:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'flashcards'
                ? 'bg-indigo-50/80 text-indigo-600 border border-indigo-100 shadow-xs'
                : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/20'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Քարտեր (30 բառ)</span>
          </button>
        </div>

        {/* --- SECTION 1: PHRASES (Նախադասություններ) --- */}
        {activeTab === 'phrases' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Control & Search Bar */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="relative w-full md:max-w-md">
                <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Փնտրել հայերեն կամ իսպաներեն..."
                  value={phraseSearch}
                  onChange={(e) => setPhraseSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200/80 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-slate-800"
                />
                {phraseSearch && (
                  <button 
                    onClick={() => setPhraseSearch('')} 
                    className="absolute right-3 top-3.5 text-xs text-slate-400 hover:text-slate-600 font-medium cursor-pointer"
                  >
                    Մաքրել
                  </button>
                )}
              </div>

              {/* Quick Actions */}
              <div className="flex gap-2 w-full md:w-auto justify-end">
                <button
                  onClick={revealAllPhrases}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all cursor-pointer"
                >
                  Բացել բոլորը
                </button>
                <button
                  onClick={hideAllPhrases}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all cursor-pointer"
                >
                  Փակել բոլորը
                </button>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5 justify-center py-2 font-display">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span>{cat.labelArm}</span>
                  <span className="opacity-60 font-normal ml-1">({cat.labelEn})</span>
                </button>
              ))}
            </div>

            {/* Phrases Progress Meter */}
            <div className="bg-indigo-50/50 border border-indigo-100/80 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-100 text-indigo-700 rounded-xl">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-indigo-950 text-sm font-display">Ուսուցման ընթացքը</h4>
                  <p className="text-xs text-indigo-700 font-medium">
                    Դուք նշել եք որպես սովորած {learnedSentences.length} նախադասություն 20-ից։
                  </p>
                </div>
              </div>
              <div className="w-full md:w-64 bg-indigo-100/40 rounded-full h-3 overflow-hidden border border-indigo-100">
                <div 
                  className="bg-indigo-600 h-full transition-all duration-500 rounded-full" 
                  style={{ width: `${(learnedSentences.length / 20) * 100}%` }}
                />
              </div>
            </div>

            {/* Sentence List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredSentences.map((sentence, idx) => {
                const isRevealed = revealedPhrases.includes(sentence.id);
                const isLearned = learnedSentences.includes(sentence.id);
                const isStarred = starredSentences.includes(sentence.id);

                return (
                  <div
                    key={sentence.id}
                    id={`sentence-card-${sentence.id}`}
                    className={`bg-white border rounded-xl p-5 md:p-6 transition-all duration-300 flex flex-col justify-between hover:shadow-sm hover:-translate-y-0.5 active:translate-y-0 ${
                      isLearned ? 'border-indigo-200 bg-indigo-50/10' : 'border-slate-200/80'
                    }`}
                  >
                    {/* Card Top Utility Bar */}
                    <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
                      <span className="text-xs font-bold text-slate-400 font-display">
                        {idx + 1}. {sentence.categoryLabel.split(' / ')[0]}
                      </span>

                      <div className="flex items-center gap-2">
                        {/* Favorite button */}
                        <button
                          onClick={() => toggleStarredSentence(sentence.id)}
                          className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                          title="Ավելացնել սիրելիներում"
                        >
                          <Star className={`w-4 h-4 ${isStarred ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
                        </button>

                        {/* Learned mark toggle */}
                        <button
                          onClick={() => toggleLearnedSentence(sentence.id)}
                          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            isLearned
                              ? 'bg-indigo-50 text-indigo-700 border border-indigo-100'
                              : 'bg-slate-100 text-slate-500 border border-transparent hover:bg-slate-200'
                          }`}
                        >
                          <Check className={`w-3.5 h-3.5 ${isLearned ? 'text-indigo-600' : 'text-slate-400'}`} />
                          <span>{isLearned ? "Սովորված է" : "Սովորել"}</span>
                        </button>
                      </div>
                    </div>

                    {/* Armenian text (Main display) */}
                    <div className="mb-4">
                      <h3 className="text-[1.1rem] font-bold text-slate-900 leading-relaxed armenian-font">
                        {sentence.arm}
                      </h3>
                    </div>

                    {/* Reveal Button or Spanish Content */}
                    <div className="mt-2 pt-2 border-t border-slate-100/70">
                      {!isRevealed ? (
                        <button
                          onClick={() => {
                            toggleRevealPhrase(sentence.id);
                            speakSpanish(sentence.esp);
                          }}
                          className="w-full py-3 px-4 bg-indigo-50 hover:bg-indigo-100/80 text-indigo-700 text-xs font-extrabold tracking-wide rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <Languages className="w-4 h-4" />
                          <span>Տեսնել թարգմանությունը</span>
                        </button>
                      ) : (
                        <div className="space-y-4">
                          {/* Spanish Translation Block */}
                          <div className="bg-indigo-50/50 border border-indigo-100/80 text-slate-800 rounded-xl p-4 relative overflow-hidden shadow-inner group">
                            {/* Decorative accent */}
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 to-indigo-700" />
                            
                            <p className="text-[10px] text-indigo-400 font-bold mb-1 uppercase tracking-wider font-display">
                              Español
                            </p>
                            <p className="text-[0.95rem] font-semibold text-indigo-800 leading-relaxed pr-8 italic font-display">
                              {sentence.esp}
                            </p>

                            {/* Speak button inside card */}
                            <button
                              onClick={() => speakSpanish(sentence.esp)}
                              className={`absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full transition-colors cursor-pointer ${
                                currentlySpeaking === sentence.esp 
                                  ? 'bg-indigo-600 text-white animate-bounce' 
                                  : 'bg-indigo-100/80 text-indigo-600 hover:bg-indigo-200'
                              }`}
                              title="Լսել արտասանությունը"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </div>

                          {/* Quick Grammar / Vocabulary Breakdown Notes */}
                          {sentence.notes && (
                            <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5 text-xs text-slate-600 leading-relaxed">
                              <div className="flex items-center gap-1.5 font-bold text-slate-700 mb-1.5 font-display">
                                <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                                <span>Բառապաշարի վերլուծություն</span>
                              </div>
                              <p className="italic">{sentence.notes}</p>
                            </div>
                          )}

                          {/* Hide single sentence toggle */}
                          <button
                            onClick={() => toggleRevealPhrase(sentence.id)}
                            className="text-xs text-slate-400 hover:text-slate-600 font-semibold flex items-center gap-1 mx-auto mt-2 cursor-pointer"
                          >
                            <ChevronUp className="w-3.5 h-3.5" />
                            <span>Թաքցնել թարգմանությունը</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredSentences.length === 0 && (
              <div className="bg-white rounded-xl p-12 text-center border border-slate-200">
                <p className="text-slate-400 font-medium">Ոչինչ չի գտնվել ձեր որոնման հարցումով։</p>
                <button
                  onClick={() => { setPhraseSearch(''); setSelectedCategory('all'); }}
                  className="mt-3 text-indigo-600 font-bold hover:underline text-sm cursor-pointer"
                >
                  Չեղարկել զտիչները
                </button>
              </div>
            )}
          </motion.div>
        )}

        {/* --- SECTION 2: VOCABULARY DICTIONARY (Բառարան) --- */}
        {activeTab === 'vocab' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Header info */}
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h2 className="text-xl font-bold text-slate-900 font-display">Իսպաներեն-Հայերեն Բառարան</h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                Այստեղ ներկայացված են {VOCABULARY.length} հիմնական բառեր և բառակապակցություններ, որոնք քաղված են նախադասություններից։ Օգտագործեք դրանք նախքան խաղերը սկսելը։
              </p>
            </div>

            {/* Filter controls */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="relative w-full md:max-w-md">
                <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Փնտրել բառ..."
                  value={vocabSearch}
                  onChange={(e) => setVocabSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                />
                {vocabSearch && (
                  <button 
                    onClick={() => setVocabSearch('')} 
                    className="absolute right-3 top-3.5 text-xs text-slate-400 hover:text-slate-600 font-medium cursor-pointer"
                  >
                    Մաքրել
                  </button>
                )}
              </div>

              {/* Vocab Categories */}
              <div className="w-full md:w-auto">
                <select
                  value={selectedVocabCategory}
                  onChange={(e) => setSelectedVocabCategory(e.target.value)}
                  className="w-full md:w-56 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="all">Բոլոր Խմբերը (All Categories)</option>
                  {vocabCategories.filter(c => c !== 'all').map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Vocab study progress */}
            <div className="text-xs text-slate-500 font-semibold flex justify-between items-center bg-slate-100 px-4 py-2.5 rounded-xl border border-slate-200/40">
              <span>Ցուցադրված են {filteredVocab.length} բառեր</span>
              <span>Նշված որպես սովորած՝ {learnedWords.length} / {VOCABULARY.length}</span>
            </div>

            {/* Vocab cards grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredVocab.map((word) => {
                const isWordLearned = learnedWords.includes(word.id);
                return (
                  <div
                    key={word.id}
                    className={`bg-white border rounded-xl p-4 flex items-center justify-between transition-all hover:border-indigo-300 hover:shadow-xs ${
                      isWordLearned ? 'bg-indigo-50/10 border-indigo-200/80' : 'border-slate-200/80'
                    }`}
                  >
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded font-display">
                        {word.category}
                      </span>
                      <p className="font-bold text-slate-900 text-sm leading-tight mt-1">
                        {word.arm}
                      </p>
                      <div className="flex items-center gap-1.5 mt-1 font-display">
                        <span className="text-sm font-bold text-indigo-700 italic">
                          {word.esp}
                        </span>
                        <button
                          onClick={() => speakSpanish(word.esp)}
                          className="p-1 rounded-full text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors cursor-pointer"
                          title="Արտասանել"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Mark learned checkmark button */}
                    <button
                      onClick={() => toggleLearnedWord(word.id)}
                      className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                        isWordLearned
                          ? 'bg-indigo-600 border-indigo-600 text-white'
                          : 'border-slate-200 text-slate-300 hover:border-indigo-400 hover:text-indigo-500'
                      }`}
                      title={isWordLearned ? "Մոռանալ այս բառը" : "Նշել որպես սովորած"}
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>

            {filteredVocab.length === 0 && (
              <div className="bg-white rounded-xl p-12 text-center border border-slate-200">
                <p className="text-slate-400 font-medium">Ոչ մի բառ չի համապատասխանում ձեր որոնմանը։</p>
                <button
                  onClick={() => { setVocabSearch(''); setSelectedVocabCategory('all'); }}
                  className="mt-3 text-indigo-600 font-bold hover:underline text-sm cursor-pointer"
                >
                  Չեղարկել զտիչները
                </button>
              </div>
            )}
          </motion.div>
        )}

        {/* --- SECTION 3: MATCH GAME (Զույգերի Միացման Խաղ) --- */}
        {activeTab === 'match' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-6 max-w-4xl mx-auto"
          >
            {/* Game Header / Controls */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <h2 className="text-lg font-bold text-slate-900 flex items-center justify-center sm:justify-start gap-2 font-display">
                  <Gamepad2 className="w-5 h-5 text-indigo-600" />
                  <span>Բառերի Զուգորդում</span>
                </h2>
                <p className="text-xs text-slate-500">
                  Միացրեք հայերեն բառերը իրենց համապատասխան իսպաներեն թարգմանություններին:
                </p>
              </div>

              <div className="flex items-center gap-3">
                {/* Timer display */}
                <div className="bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2 text-center min-w-[80px]">
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider font-display">Ժամանակ</p>
                  <p className="text-sm font-extrabold text-slate-800">{matchTime} վայրկյան</p>
                </div>

                {/* Moves display */}
                <div className="bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2 text-center min-w-[80px]">
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider font-display font-display">Քայլեր</p>
                  <p className="text-sm font-extrabold text-slate-800">{matchMoves}</p>
                </div>

                {/* Reset button */}
                <button
                  onClick={startMatchGame}
                  className="p-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-xs transition-all cursor-pointer"
                  title="Վերսկսել խաղը"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Completed Screen overlay */}
            {matchCompleted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gradient-to-tr from-indigo-600 to-indigo-800 text-white rounded-3xl p-8 md:p-12 text-center shadow-lg space-y-6 relative overflow-hidden"
              >
                {/* Decorative particles */}
                <div className="absolute -left-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-xl" />
                <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-indigo-400/20 rounded-full blur-xl" />

                <div className="w-16 h-16 bg-amber-400 rounded-full flex items-center justify-center mx-auto shadow-lg animate-bounce">
                  <Trophy className="w-8 h-8 text-indigo-950" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl md:text-3xl font-black font-display">Հիանալի՜ աշխատանք:</h3>
                  <p className="text-sm text-indigo-100 max-w-md mx-auto">
                    Դուք հաջողությամբ զուգորդեցիք բոլոր բառերը։ Շարունակեք սովորել նոր բառեր:
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto bg-black/15 p-4 rounded-2xl border border-white/10">
                  <div>
                    <span className="text-xs text-indigo-200">Ժամանակ</span>
                    <p className="text-xl font-extrabold">{matchTime} վ</p>
                  </div>
                  <div>
                    <span className="text-xs text-indigo-200">Կատարած Քայլեր</span>
                    <p className="text-xl font-extrabold">{matchMoves}</p>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={startMatchGame}
                    className="px-8 py-3.5 bg-white text-indigo-950 font-extrabold rounded-xl shadow-md hover:bg-slate-50 active:scale-95 transition-all text-xs uppercase tracking-wider font-display cursor-pointer"
                  >
                    Խաղալ Նորից
                  </button>
                </div>
              </motion.div>
            ) : (
              /* Grid of Memory Cards styled exactly like Sleek Interface */
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {matchCards.map((card) => {
                  return (
                    <button
                      key={card.id}
                      onClick={() => handleMatchCardClick(card.id)}
                      disabled={card.matched}
                      className={`min-h-[110px] p-4 rounded-xl border text-center font-bold text-sm transition-all flex flex-col justify-center items-center relative overflow-hidden select-none cursor-pointer ${
                        card.matched
                          ? 'bg-indigo-50/50 border-indigo-100 text-indigo-300 opacity-40 scale-95 pointer-events-none'
                          : card.selected
                            ? 'bg-indigo-600 border-indigo-700 text-yellow-300 shadow-md shadow-indigo-100 scale-105'
                            : 'bg-white border-slate-200 text-slate-800 hover:border-indigo-300 hover:bg-slate-50 active:scale-98'
                      }`}
                    >
                      {/* Flag Indicator badge */}
                      <span className={`absolute top-2 right-2 text-[8px] px-1.5 py-0.5 rounded-md font-black tracking-wider uppercase ${
                        card.selected 
                          ? 'bg-white/20 text-yellow-300' 
                          : card.lang === 'arm' 
                            ? 'bg-slate-100 text-slate-600' 
                            : 'bg-indigo-50 text-indigo-600'
                      }`}>
                        {card.lang === 'arm' ? 'Arm' : 'Esp'}
                      </span>

                      {/* Word text */}
                      <p className="text-sm md:text-base font-extrabold mt-2 px-1 line-clamp-3">
                        {card.text}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}

        {/* --- SECTION 4: WORD QUIZ GAME (Գուշակիր Բառը) --- */}
        {activeTab === 'quiz' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-6 max-w-2xl mx-auto"
          >
            {/* Completed Screen */}
            {quizCompleted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm text-center space-y-6"
              >
                <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto">
                  <Award className="w-7 h-7" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl md:text-2xl font-black text-slate-900 font-display">Հարցաշարն Ավարտված է:</h3>
                  <p className="text-xs md:text-sm text-slate-500 font-medium">
                    Դուք ճիշտ պատասխանեցիք {quizScore} հարցի {quizMaxRounds}-ից:
                  </p>
                </div>

                {/* Score Circle */}
                <div className="inline-flex flex-col items-center justify-center w-28 h-28 rounded-full border-8 border-indigo-500 bg-indigo-50 shadow-inner">
                  <span className="text-2xl font-black text-indigo-800">{quizScore * 10}%</span>
                  <span className="text-[9px] text-indigo-500 font-bold uppercase tracking-wider">Ճշգրտություն</span>
                </div>

                {/* Streaks stats */}
                <div className="flex gap-4 max-w-sm mx-auto justify-center">
                  <div className="bg-slate-50 border border-slate-200/60 rounded-xl px-4 py-2 flex items-center gap-2">
                    <Flame className="w-5 h-5 text-amber-500 fill-amber-400" />
                    <div className="text-left">
                      <span className="text-[9px] text-slate-400 font-bold uppercase block leading-none font-display">Մաքսիմում Սթրեյք</span>
                      <span className="text-sm font-extrabold text-slate-800">{quizStreakMax}</span>
                    </div>
                  </div>
                </div>

                {/* History list Review of missed/learned words */}
                {quizHistory.length > 0 && (
                  <div className="text-left border-t border-slate-100 pt-6 space-y-3">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-display">Պատասխանների Վերլուծություն</h4>
                    <div className="max-h-60 overflow-y-auto space-y-2.5 pr-2">
                      {quizHistory.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200/60 rounded-xl text-xs">
                          <div className="space-y-1">
                            <p className="font-bold text-slate-900">{item.word.arm} ➔ <span className="text-indigo-600 font-extrabold">{item.word.esp}</span></p>
                            <p className="text-slate-400 text-[10px]">Ձեր ընտրությունը՝ {item.userSelection}</p>
                          </div>
                          <div>
                            {item.correct ? (
                              <span className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded font-bold border border-emerald-100">Ճիշտ է</span>
                            ) : (
                              <span className="px-2 py-1 bg-rose-50 text-rose-700 rounded font-bold border border-rose-100">Սխալ</span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-4">
                  <button
                    onClick={startQuizGame}
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold rounded-xl transition-all shadow-xs text-xs uppercase tracking-wider font-display cursor-pointer"
                  >
                    Խաղալ Նորից
                  </button>
                </div>
              </motion.div>
            ) : (
              currentQuestion && (
                <div className="space-y-6">
                  {/* Progress Header */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-4 flex justify-between items-center text-xs font-semibold">
                    <span className="text-slate-500">Հարց {quizRound} / {quizMaxRounds}</span>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Flame className={`w-4 h-4 ${quizStreak > 0 ? 'text-amber-500 fill-amber-400 animate-pulse' : 'text-slate-300'}`} />
                        <span className="text-slate-700">Սթրեյք՝ {quizStreak}</span>
                      </div>
                      <span className="text-indigo-600">Միավորներ՝ {quizScore}</span>
                    </div>
                  </div>

                  {/* Progress Line */}
                  <div className="w-full bg-slate-100 border border-slate-200/50 h-2.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-indigo-600 h-full transition-all duration-300 rounded-full" 
                      style={{ width: `${(quizRound / quizMaxRounds) * 100}%` }}
                    />
                  </div>

                  {/* Quiz Card */}
                  <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-6">
                    <div className="text-center space-y-2">
                      <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-[9px] font-black uppercase tracking-widest rounded-full font-display">
                        {currentQuestion.direction === 'arm-to-esp' ? 'Հայերեն ➔ Իսպաներեն' : 'Իսպաներեն ➔ Հայերեն'}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 pt-2 tracking-tight">
                        {currentQuestion.direction === 'arm-to-esp' ? currentQuestion.word.arm : currentQuestion.word.esp}
                      </h3>
                      {/* Speaker for the question if Spanish */}
                      {currentQuestion.direction === 'esp-to-arm' && (
                        <button
                          onClick={() => speakSpanish(currentQuestion.word.esp)}
                          className="mx-auto mt-2 p-2 rounded-full bg-slate-50 text-indigo-600 hover:bg-indigo-100 transition-colors flex items-center justify-center cursor-pointer"
                          title="Լսել բառը"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {/* Quiz Answers List */}
                    <div className="grid grid-cols-1 gap-3">
                      {currentQuestion.options.map((option, idx) => {
                        const isSelected = quizSelectedOption === idx;
                        const isCorrect = idx === currentQuestion.correctIndex;
                        
                        let optionStyle = 'bg-slate-50/50 border-slate-200 text-slate-800 hover:border-indigo-300 hover:bg-slate-50';
                        if (quizAnswered) {
                          if (isCorrect) {
                            optionStyle = 'bg-indigo-600 border-indigo-600 text-white';
                          } else if (isSelected) {
                            optionStyle = 'bg-rose-500 border-rose-500 text-white';
                          } else {
                            optionStyle = 'bg-slate-100 border-slate-200/60 text-slate-400 opacity-60 pointer-events-none';
                          }
                        }

                        return (
                          <button
                            key={idx}
                            disabled={quizAnswered}
                            onClick={() => handleQuizAnswer(idx)}
                            className={`w-full py-3.5 px-5 rounded-xl border font-bold text-sm md:text-base text-left transition-all flex items-center justify-between cursor-pointer ${optionStyle}`}
                          >
                            <span>{option}</span>
                            {quizAnswered && isCorrect && (
                              <CheckCircle2 className="w-5 h-5 text-white" />
                            )}
                            {quizAnswered && isSelected && !isCorrect && (
                              <X className="w-5 h-5 text-white" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Answer explanation indicator */}
                    {quizAnswered && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-4 rounded-xl flex items-start gap-3 ${
                          quizSelectedOption === currentQuestion.correctIndex
                            ? 'bg-indigo-50 border border-indigo-100 text-indigo-900'
                            : 'bg-rose-50 border border-rose-100 text-rose-950'
                        }`}
                      >
                        <div className="mt-0.5">
                          {quizSelectedOption === currentQuestion.correctIndex ? (
                            <Smile className="w-5 h-5 text-indigo-600" />
                          ) : (
                            <HelpCircle className="w-5 h-5 text-rose-500" />
                          )}
                        </div>
                        <div className="space-y-1">
                          <p className="font-extrabold text-sm font-display">
                            {quizSelectedOption === currentQuestion.correctIndex ? 'Ճիշտ պատասխան' : 'Ոչ ճիշտ պատասխան'}
                          </p>
                          <p className="text-xs leading-relaxed opacity-90">
                            <b>{currentQuestion.word.arm}</b> իսպաներեն թարգմանվում է որպես <b>{currentQuestion.word.esp}</b> ({currentQuestion.word.category}):
                          </p>
                        </div>
                      </motion.div>
                    )}

                    {/* Action button */}
                    {quizAnswered && (
                      <button
                        onClick={handleNextQuizRound}
                        className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold rounded-xl text-xs transition-all flex items-center justify-center gap-2 uppercase tracking-wide font-display cursor-pointer shadow-xs"
                      >
                        <span>{quizRound === quizMaxRounds ? 'Ավարտել' : 'Հաջորդ հարցը'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              )
            )}
          </motion.div>
        )}

        {/* --- SECTION 5: FLASHCARDS GAME (Բառապաշարի Քարտեր) --- */}
        {activeTab === 'flashcards' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-6 max-w-2xl mx-auto w-full"
          >
            {/* Completion Screen */}
            {currentCardIndex >= 30 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm text-center space-y-6"
              >
                <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <Trophy className="w-8 h-8 animate-bounce text-amber-500" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl md:text-2xl font-black text-slate-900 font-display">Ուսուցումն Ավարտված է:</h3>
                  <p className="text-xs md:text-sm text-slate-500 font-medium">
                    Դուք հաջողությամբ անցաք 30 բառերից բաղկացած քարտերի հավաքածուն։
                  </p>
                </div>

                {/* Score stats grid */}
                <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
                  <div className="bg-emerald-50 border border-emerald-100/60 rounded-xl p-3 text-center">
                    <span className="text-[10px] text-emerald-600 font-bold uppercase block tracking-wider font-display">Յուրացված</span>
                    <span className="text-lg font-black text-emerald-700">
                      {Object.values(cardsStatus).filter(s => s === 'known').length}
                    </span>
                  </div>
                  <div className="bg-amber-50 border border-amber-100/60 rounded-xl p-3 text-center">
                    <span className="text-[10px] text-amber-600 font-bold uppercase block tracking-wider font-display">Սովորում եմ</span>
                    <span className="text-lg font-black text-amber-700">
                      {Object.values(cardsStatus).filter(s => s === 'learning').length}
                    </span>
                  </div>
                  <div className="bg-indigo-50 border border-indigo-100/60 rounded-xl p-3 text-center">
                    <span className="text-[10px] text-indigo-600 font-bold uppercase block tracking-wider font-display">Առավելագույն սթրեյք</span>
                    <span className="text-lg font-black text-indigo-700 flex items-center justify-center gap-1">
                      <Flame className="w-4 h-4 text-amber-500 fill-amber-500 inline" />
                      {flashcardStreakMax}
                    </span>
                  </div>
                </div>

                {/* Detailed Review Table */}
                <div className="text-left border-t border-slate-100 pt-6 space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-display">Բառերի արդյունքները</h4>
                  <div className="max-h-60 overflow-y-auto space-y-2 pr-2">
                    {flashcardWords.map((item) => {
                      const status = cardsStatus[item.id] || 'unseen';
                      return (
                        <div key={item.id} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl text-xs">
                          <div className="space-y-1">
                            <p className="font-extrabold text-slate-800">{item.arm} ➔ <span className="text-indigo-600 font-black">{item.esp}</span></p>
                            <p className="text-slate-400 text-[10px]">{item.category}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => speakSpanish(item.esp)}
                              className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-indigo-600 cursor-pointer"
                              title="Լսել արտասանությունը"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                            {status === 'known' ? (
                              <span className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded font-bold border border-emerald-100 text-[10px]">Գիտեմ</span>
                            ) : (
                              <span className="px-2 py-1 bg-amber-50 text-amber-700 rounded font-bold border border-amber-100 text-[10px]">Սովորում եմ</span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <button
                    onClick={() => initFlashcardGame(false)}
                    className="py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold rounded-xl transition-all text-xs uppercase tracking-wider font-display cursor-pointer border border-slate-200"
                  >
                    Կրկնել նույն քարտերը
                  </button>
                  <button
                    onClick={() => initFlashcardGame(true)}
                    className="py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold rounded-xl transition-all shadow-sm text-xs uppercase tracking-wider font-display cursor-pointer"
                  >
                    Բեռնել նոր 30 բառեր
                  </button>
                </div>
              </motion.div>
            ) : (
              flashcardWords.length > 0 && (
                <div className="space-y-6">
                  {/* Stats Dashboard Header */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-4 grid grid-cols-3 gap-2 items-center text-xs font-semibold shadow-xs">
                    <div className="flex flex-col items-center sm:items-start pl-2">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block font-display leading-none">Քարտ</span>
                      <span className="text-slate-800 font-extrabold text-base mt-1">{currentCardIndex + 1} <span className="text-slate-400 text-xs font-medium">/ 30</span></span>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="flex items-center gap-1">
                        <Flame className={`w-5 h-5 ${flashcardStreak > 0 ? 'text-amber-500 fill-amber-400' : 'text-slate-300'}`} />
                        <span className="text-slate-800 font-extrabold text-base">{flashcardStreak}</span>
                      </div>
                      <span className="text-[9px] text-slate-400 font-bold uppercase block tracking-wider mt-0.5 leading-none font-display">Սթրեյք</span>
                    </div>

                    <div className="flex flex-col items-center sm:items-end pr-2">
                      <span className="text-emerald-600 font-extrabold text-base">
                        {Object.values(cardsStatus).filter(s => s === 'known').length}
                      </span>
                      <span className="text-[9px] text-emerald-500 font-bold uppercase block tracking-wider mt-0.5 leading-none font-display">Գիտեմ</span>
                    </div>
                  </div>

                  {/* Progress Line */}
                  <div className="w-full bg-slate-100 border border-slate-200/50 h-2.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-indigo-600 h-full transition-all duration-300 rounded-full" 
                      style={{ width: `${((currentCardIndex + 1) / 30) * 100}%` }}
                    />
                  </div>

                  {/* Active Flashcard with Flip mechanism */}
                  {flashcardWords[currentCardIndex] && (
                    <div className="flex flex-col items-center space-y-6">
                      <div 
                        onClick={handleFlashcardFlip}
                        className="w-full max-w-md h-72 relative cursor-pointer select-none group"
                        style={{ perspective: '1200px' }}
                      >
                        <div 
                          className="w-full h-full relative transition-transform duration-500 ease-out"
                          style={{ 
                            transformStyle: 'preserve-3d', 
                            transform: cardFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' 
                          }}
                        >
                          {/* CARD FRONT SIDE */}
                          <div 
                            className="absolute inset-0 w-full h-full rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md p-8 flex flex-col justify-between transition-all duration-300"
                            style={{ backfaceVisibility: 'hidden' }}
                          >
                            {/* Card Header Info */}
                            <div className="flex justify-between items-center">
                              <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-[9px] font-black uppercase tracking-wider rounded-lg font-display">
                                {flashcardWords[currentCardIndex].category}
                              </span>
                              <span className="text-[10px] text-slate-400 font-bold tracking-wider font-mono">ID: #{flashcardWords[currentCardIndex].id}</span>
                            </div>

                            {/* Card Main Word */}
                            <div className="text-center py-4">
                              <p className="text-3xl font-black text-slate-800 tracking-tight leading-normal">
                                {flashcardDirection === 'arm-to-esp' 
                                  ? flashcardWords[currentCardIndex].arm 
                                  : flashcardWords[currentCardIndex].esp}
                              </p>
                              {flashcardDirection === 'esp-to-arm' && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    speakSpanish(flashcardWords[currentCardIndex].esp);
                                  }}
                                  className="mt-4 mx-auto p-2.5 rounded-full bg-slate-50 text-indigo-600 hover:bg-indigo-100 transition-colors flex items-center justify-center cursor-pointer shadow-xs"
                                  title="Լսել արտասանությունը"
                                >
                                  <Volume2 className="w-5 h-5" />
                                </button>
                              )}
                            </div>

                            {/* Card Footer Hint */}
                            <div className="text-center text-xs font-bold text-indigo-500 flex items-center justify-center gap-1.5 opacity-80 group-hover:opacity-100 transition-all">
                              <Lightbulb className="w-4 h-4 animate-pulse text-amber-500" />
                              <span>Սեղմեք քարտին՝ շրջելու համար</span>
                            </div>
                          </div>

                          {/* CARD BACK SIDE */}
                          <div 
                            className="absolute inset-0 w-full h-full rounded-3xl bg-gradient-to-tr from-indigo-50/60 to-white border border-indigo-200/80 shadow-sm hover:shadow-md p-8 flex flex-col justify-between transition-all duration-300"
                            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                          >
                            {/* Card Header Info */}
                            <div className="flex justify-between items-center">
                              <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 text-[9px] font-black uppercase tracking-wider rounded-lg font-display">
                                ԹԱՐԳՄԱՆՈՒԹՅՈՒՆ
                              </span>
                              <span className="text-[10px] text-indigo-400 font-bold tracking-wider font-mono">ID: #{flashcardWords[currentCardIndex].id}</span>
                            </div>

                            {/* Card Main Word */}
                            <div className="text-center py-4">
                              <p className="text-3xl font-black text-indigo-600 tracking-tight leading-normal">
                                {flashcardDirection === 'arm-to-esp' 
                                  ? flashcardWords[currentCardIndex].esp 
                                  : flashcardWords[currentCardIndex].arm}
                              </p>
                              {/* Always Spanish audio button on back if Arm to Esp */}
                              {flashcardDirection === 'arm-to-esp' && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    speakSpanish(flashcardWords[currentCardIndex].esp);
                                  }}
                                  className="mt-4 mx-auto p-2.5 rounded-full bg-indigo-100/60 text-indigo-700 hover:bg-indigo-100 transition-colors flex items-center justify-center cursor-pointer shadow-xs"
                                  title="Լսել արտասանությունը"
                                >
                                  <Volume2 className="w-5 h-5" />
                                </button>
                              )}
                            </div>

                            {/* Card Footer Hint */}
                            <div className="text-center text-xs font-bold text-slate-500 flex items-center justify-center gap-1.5">
                              <span>Իսպաներեն թարգմանություն</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Interactive Flip / Assessment Controls */}
                      <div className="w-full max-w-md">
                        {cardFlipped ? (
                          <div className="grid grid-cols-2 gap-4">
                            <button
                              onClick={() => handleFlashcardRate(false)}
                              className="py-3 px-4 bg-rose-50 border border-rose-200 hover:bg-rose-100 text-rose-700 font-extrabold rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs animate-fadeIn"
                            >
                              <X className="w-4 h-4" />
                              <span>Չհիշեցի ❌</span>
                            </button>
                            <button
                              onClick={() => handleFlashcardRate(true)}
                              className="py-3 px-4 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-800 font-extrabold rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs animate-fadeIn"
                            >
                              <Check className="w-4 h-4" />
                              <span>Հիշեցի! ✅</span>
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={handleFlashcardFlip}
                            className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md shadow-indigo-100"
                          >
                            <RotateCcw className="w-4 h-4" />
                            <span>Շրջել Քարտը 🔄</span>
                          </button>
                        )}
                      </div>

                      {/* Previous / Next Manual Navigation */}
                      <div className="w-full max-w-md flex justify-between items-center text-xs border-t border-slate-100 pt-5">
                        <button
                          onClick={handleFlashcardPrev}
                          disabled={currentCardIndex === 0}
                          className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-45 disabled:pointer-events-none rounded-xl text-slate-600 font-bold transition-all cursor-pointer flex items-center gap-1"
                        >
                          <span>← Նախորդ</span>
                        </button>
                        <button
                          onClick={handleFlashcardNext}
                          disabled={currentCardIndex === flashcardWords.length - 1}
                          className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-45 disabled:pointer-events-none rounded-xl text-slate-600 font-bold transition-all cursor-pointer flex items-center gap-1"
                        >
                          <span>Հաջորդ →</span>
                        </button>
                      </div>

                      {/* Settings & Shuffling Panel */}
                      <div className="w-full max-w-md bg-slate-50/50 border border-slate-200/60 rounded-2xl p-4 space-y-4">
                        <div className="flex flex-wrap justify-between items-center gap-3">
                          {/* Direction toggle */}
                          <button
                            onClick={handleFlashcardDirectionToggle}
                            className="px-3 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg text-[11px] font-bold text-slate-600 flex items-center gap-1 shadow-xs cursor-pointer"
                          >
                            <Languages className="w-3.5 h-3.5 text-indigo-500" />
                            <span>
                              {flashcardDirection === 'arm-to-esp' 
                                ? 'Հայերեն ➔ Իսպաներեն' 
                                : 'Իսպաներեն ➔ Հայերեն'}
                            </span>
                          </button>

                          {/* Autoplay setting */}
                          <button
                            onClick={() => setFlashcardAutoplay(!flashcardAutoplay)}
                            className={`px-3 py-1.5 border rounded-lg text-[11px] font-bold flex items-center gap-1 shadow-xs cursor-pointer transition-all ${
                              flashcardAutoplay 
                                ? 'bg-indigo-50 text-indigo-700 border-indigo-200' 
                                : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Ավտոմատ ձայն՝ {flashcardAutoplay ? 'ՄԻԱՑՎԱԾ' : 'ԱՆՋԱՏՎԱԾ'}</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-3 pt-1 border-t border-slate-200/50">
                          <button
                            onClick={() => {
                              const shuffled = [...flashcardWords].sort(() => 0.5 - Math.random());
                              setFlashcardWords(shuffled);
                              setCurrentCardIndex(0);
                              setCardFlipped(false);
                            }}
                            className="py-2 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold rounded-lg text-[11px] flex items-center justify-center gap-1 transition-all cursor-pointer"
                          >
                            <Shuffle className="w-3.5 h-3.5 text-slate-500" />
                            <span>Խառնել Քարտերը</span>
                          </button>
                          <button
                            onClick={() => initFlashcardGame(true)}
                            className="py-2 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold rounded-lg text-[11px] flex items-center justify-center gap-1 transition-all cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
                            <span>Նոր 30 Բառեր</span>
                          </button>
                        </div>
                      </div>

                    </div>
                  )}
                </div>
              )
            )}
          </motion.div>
        )}
      </main>

      {/* Elegant Footer */}
      <footer className="bg-white border-t border-slate-200/80 py-8 px-4 mt-12 text-center text-xs text-slate-400 space-y-3 font-display">
        <p className="font-semibold text-slate-500">
          Հայերեն — Իսպաներեն թարգմանությունների ուսուցման հարթակ
        </p>
        <div className="flex justify-center gap-4 text-slate-400 font-semibold text-[10px] uppercase tracking-wider">
          <span>20 Նախադասություններ</span>
          <span>•</span>
          <span>68 Բառապաշար</span>
          <span>•</span>
          <span>Խաղեր և Ձայնային արտասանություն</span>
        </div>
        <p className="opacity-70 text-[10px]">
          © {new Date().getFullYear()} — Բոլոր իրավունքները պաշտպանված են:
        </p>
      </footer>
    </div>
  );
}
