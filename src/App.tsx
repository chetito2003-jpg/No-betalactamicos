import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Beaker, 
  BookOpen, 
  Gamepad2, 
  Info, 
  ChevronRight, 
  ChevronLeft, 
  Zap, 
  Microscope, 
  Dna, 
  FlaskConical,
  Trophy,
  RefreshCw,
  Heart,
  Star,
  Sparkles,
  Award,
  CircleHelp,
  Ghost,
  Atom,
  Syringe,
  Sword,
  Cpu,
  Lightbulb,
  Droplets,
  Pill,
  Shield,
  Layout,
  Home
} from 'lucide-react';
import { FAMILIES, MNEMONICS, QUIZ_QUESTIONS, Family, Antibiotic } from './data';

type Page = 'home' | 'families' | 'family-detail' | 'mnemonics' | 'summary' | 'game' | 'references';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedFamily, setSelectedFamily] = useState<Family | null>(null);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);

  const navigateTo = (page: Page, family: Family | null = null) => {
    if (family) setSelectedFamily(family);
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen relative flex flex-col overflow-hidden">
      {/* Background Sparkles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(15)].map((_, i) => (
          <div 
            key={i} 
            className="sparkle" 
            style={{ 
              top: `${Math.random() * 100}%`, 
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`
            }} 
          />
        ))}
      </div>

      {/* Navigation Bar - Reference Style */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b-4 border-cute-purple px-4 md:px-8 py-2 md:py-3 flex flex-col md:flex-row justify-between items-center gap-2 md:gap-0">
        <div 
          className="flex items-center gap-3 md:gap-4 cursor-pointer group"
          onClick={() => navigateTo('home')}
        >
          <div className="w-10 h-10 md:w-12 md:h-12 bg-cute-purple rounded-xl flex items-center justify-center shadow-lg border-2 border-white flex-shrink-0">
            <Sparkles className="text-white w-5 h-5 md:w-6 md:h-6" />
          </div>
          <div className="flex flex-col">
            <span className="pixel-font text-xs md:text-lg text-cute-dark">ANTIMICROBIANOS</span>
            <span className="pixel-font text-xs md:text-lg text-cute-pink -mt-1">NO BETALACTÁMICOS</span>
          </div>
        </div>
        
        <div className="flex overflow-x-auto w-full md:w-auto no-scrollbar gap-2 md:gap-6 items-center py-1 justify-center md:justify-end">
          <div className="hidden lg:flex top-bar-badge">
            <div className="top-bar-dot"></div>
            Antimicrobianos No Betalactámicos
          </div>
          <div className="flex gap-2 flex-nowrap">
            <NavButton onClick={() => navigateTo('families')} label="Niveles" color="bg-cute-purple" />
            <NavButton onClick={() => navigateTo('mnemonics')} label="Nemotecnias" color="cute-pink" />
            <NavButton onClick={() => navigateTo('summary')} label="Resumen" color="bg-cute-neon" />
            <NavButton onClick={() => navigateTo('game')} label="Jugar" color="bg-cute-dark" />
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-12 px-6 max-w-7xl mx-auto w-full flex-grow relative z-10">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && <HomePage key="home" onStart={() => navigateTo('families')} onMnemonics={() => navigateTo('mnemonics')} onSummary={() => navigateTo('summary')} onGame={() => navigateTo('game')} onRefs={() => navigateTo('references')} />}
          {currentPage === 'families' && <FamiliesGrid key="families" onSelect={(f) => navigateTo('family-detail', f)} onHome={() => navigateTo('home')} />}
          {currentPage === 'family-detail' && selectedFamily && (
            <FamilyDetail 
              key="detail" 
              family={selectedFamily} 
              onBack={() => navigateTo('families')} 
              onHome={() => navigateTo('home')}
            />
          )}
          {currentPage === 'mnemonics' && <MnemonicsPage key="mnemonics" onHome={() => navigateTo('home')} />}
          {currentPage === 'summary' && <SummaryPage key="summary" onHome={() => navigateTo('home')} />}
          {currentPage === 'game' && <GameWorld key="game" score={score} setScore={setScore} lives={lives} setLives={setLives} onHome={() => navigateTo('home')} />}
          {currentPage === 'references' && <ReferencesPage key="references" onHome={() => navigateTo('home')} />}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6">
        <div className="credits-section">
          <p className="mb-2 uppercase tracking-widest text-xs opacity-60">Página realizada por:</p>
          <p className="text-sm md:text-base">
            Sergio Barra, Melissa Calderón, Javiera Rondón y Trynidad Valenzuela
          </p>
        </div>
        <div className="text-center text-cute-pink/60 text-[10px] font-black tracking-widest uppercase mt-8">
          &hearts; LAB-BIO CUTE ADVENTURE v2.1 &hearts;
        </div>
      </footer>
    </div>
  );
}

function NavButton({ onClick, label, color }: { onClick: () => void, label: string, color: string }) {
  const baseColor = color.replace('bg-', '');
  return (
    <button 
      onClick={onClick}
      className={`shiny-btn text-[8px] md:text-[10px] uppercase tracking-widest px-2 md:px-4 py-1.5 md:py-2 whitespace-nowrap !text-${baseColor} !border-${baseColor} !shadow-${baseColor}`}
      style={{ 
        color: `var(--color-${baseColor})`, 
        borderColor: `var(--color-${baseColor})`,
        boxShadow: `0 3px 0 var(--color-${baseColor})`
      }}
    >
      {label}
    </button>
  );
}

function HomePage({ onStart, onMnemonics, onSummary, onGame, onRefs }: { onStart: () => void, onMnemonics: () => void, onSummary: () => void, onGame: () => void, onRefs: () => void, key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="flex flex-col items-center justify-center min-h-[60vh] text-center"
    >
      <div className="relative mb-8 floating">
        <div className="w-48 h-48 glass rounded-full flex items-center justify-center border-8 border-white shadow-2xl bg-white/40">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Microscope size={96} className="text-cute-pink" />
          </motion.div>
        </div>
        <div className="absolute -top-4 -right-4 bg-cute-neon p-3 rounded-full text-white shadow-lg border-4 border-white">
          <Sparkles size={32} />
        </div>
      </div>
      
      <h1 className="pixel-font text-2xl md:text-6xl mb-8 uppercase text-cute-purple leading-relaxed">
        ANTIBIO <br />
        <span className="text-cute-pink">ADVENTURE</span>
      </h1>
      
      <p className="text-lg md:text-xl text-brown-500/70 mb-12 max-w-2xl font-bold leading-relaxed px-4">
        Explora familias antibióticas, mecanismos de acción y características clave de forma visual y fácil de estudiar.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 w-full max-w-6xl">
        <HomeButton 
          icon={<Zap size={32} />} 
          label="Niveles" 
          color="bg-cute-pink" 
          onClick={onStart}
          primary
        />
        <HomeButton 
          icon={<BookOpen size={32} />} 
          label="Nemotecnias" 
          color="bg-cute-blue" 
          onClick={onMnemonics}
        />
        <HomeButton 
          icon={<Layout size={32} />} 
          label="Resumen" 
          color="bg-cute-purple" 
          onClick={onSummary}
        />
        <HomeButton 
          icon={<Gamepad2 size={32} />} 
          label="Aventura" 
          color="bg-cute-neon" 
          onClick={onGame}
        />
        <HomeButton 
          icon={<Info size={32} />} 
          label="Referencias" 
          color="bg-cute-lavender" 
          onClick={onRefs}
        />
      </div>
    </motion.div>
  );
}

function HomeButton({ icon, label, color, onClick, primary = false }: { icon: any, label: string, color: string, onClick: () => void, primary?: boolean }) {
  const isLight = color.includes('lilac') || color.includes('lavender') || color.includes('blue');
  return (
    <button 
      onClick={onClick}
      className={`group relative p-8 rounded-[2.5rem] transition-all duration-300 border-4 border-white shadow-xl ${color} ${isLight ? 'text-cute-dark' : 'text-white'} ${primary ? 'scale-110' : 'hover:scale-105'}`}
    >
      <div className="flex flex-col items-center gap-4">
        <div className={`p-4 ${isLight ? 'bg-cute-dark/10' : 'bg-white/30'} rounded-3xl shadow-inner flex-shrink-0`}>
          {icon}
        </div>
        <span className="font-black uppercase tracking-tighter text-sm md:text-lg leading-tight break-words w-full">{label}</span>
      </div>
    </button>
  );
}

function FamiliesGrid({ onSelect, onHome }: { onSelect: (f: Family) => void, onHome: () => void, key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-12"
    >
      <div className="flex justify-start">
        <button 
          onClick={onHome}
          className="bg-white text-cute-purple px-6 py-3 rounded-full font-black uppercase text-xs shadow-lg border-4 border-cute-purple flex items-center gap-2 hover:scale-105 transition-transform"
        >
          <Home size={18} /> Volver al Inicio
        </button>
      </div>

      <div className="text-center px-4">
        <h2 className="pixel-font text-xl md:text-3xl uppercase text-cute-purple">Selección de Nivel</h2>
        <p className="text-cute-pink font-black uppercase tracking-widest text-[10px] md:text-sm mt-4">Desbloquea el conocimiento paso a paso</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {FAMILIES.map((family, idx) => (
          <motion.div
            key={family.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => onSelect(family)}
            className="cute-card p-8 flex flex-col items-center text-center group"
          >
            <div className="w-20 h-20 bg-cute-lavender rounded-3xl flex items-center justify-center mb-6 shadow-inner border-4 border-white group-hover:rotate-12 transition-transform">
              <Beaker size={40} className="text-cute-neon" />
            </div>
            <div className="bg-cute-pink/20 text-cute-pink px-4 py-1 rounded-full text-[10px] font-black uppercase mb-3 border-2 border-cute-pink/30">
              Nivel {idx + 1}
            </div>
            <h3 className="text-base sm:text-xl font-black mb-2 text-brown-800 break-words leading-tight px-2 w-full">{family.name}</h3>
            <p className="text-sm text-brown-500/60 font-bold mb-6 line-clamp-2">{family.description}</p>
            <div className="mt-auto flex items-center gap-2 bg-cute-neon text-white px-6 py-2 rounded-full font-black uppercase text-xs shadow-lg">
              Jugar Nivel <ChevronRight size={16} />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function FamilyDetail({ family, onBack, onHome }: { family: Family, onBack: () => void, onHome: () => void, key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="space-y-8"
    >
      <div className="flex flex-wrap gap-4">
        <button 
          onClick={onBack}
          className="bg-white text-cute-pink px-6 py-3 rounded-full font-black uppercase text-xs shadow-lg border-4 border-cute-pink flex items-center gap-2 hover:scale-105 transition-transform"
        >
          <ChevronLeft size={18} /> Volver al Mapa
        </button>
        <button 
          onClick={onHome}
          className="bg-white text-cute-purple px-6 py-3 rounded-full font-black uppercase text-xs shadow-lg border-4 border-cute-purple flex items-center gap-2 hover:scale-105 transition-transform"
        >
          <Home size={18} /> Volver al Inicio
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="glass p-10 relative overflow-hidden border-8 border-white shadow-2xl">
            <div className="absolute -top-10 -right-10 opacity-10 rotate-12">
              <Dna size={200} className="text-cute-pink" />
            </div>
            <h2 className="pixel-font text-lg md:text-3xl mb-6 uppercase text-cute-purple leading-tight break-words">{family.name}</h2>
            <div className="space-y-4 md:space-y-6">
              <DetailItem label="Efecto" value={family.type} color="text-cute-pink" />
              <DetailItem label="Espectro" value={family.spectrum} color="text-cute-purple" />
              <DetailItem label="Uso Clínico" value={family.clinicalUse} />
            </div>
          </div>

          <div className="glass p-8 border-4 border-white shadow-xl bg-cute-lavender/30">
            <h3 className="text-xl font-black mb-4 flex items-center gap-3 text-cute-neon uppercase italic">
              <Zap size={24} /> Mecanismo
            </h3>
            <p className="text-brown-800 font-bold leading-relaxed bg-white/50 p-4 rounded-2xl border-2 border-white italic">
              "{family.mechanismOfAction}"
            </p>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center gap-4 mb-6">
            <h3 className="pixel-font text-lg text-cute-dark uppercase tracking-widest">ANTIBIÓTICOS</h3>
            <div className="flex-grow h-0.5 bg-gray-200"></div>
          </div>
          
          {family.generations ? (
            family.generations.map((gen, gIdx) => (
              <div key={gIdx} className="space-y-6">
                <h3 className="text-3xl font-black uppercase italic text-cute-pink flex items-center gap-3">
                  <Star className="fill-cute-pink" size={24} /> {gen.name}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {gen.antibiotics.map((anti, aIdx) => (
                    <AntibioticCard key={aIdx} antibiotic={anti} />
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {family.antibiotics.map((anti, idx) => (
                <AntibioticCard key={idx} antibiotic={anti} />
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function DetailItem({ label, value, color = "text-brown-800" }: { label: string, value: string, color?: string }) {
  return (
    <div className="bg-white/40 p-4 rounded-2xl border-2 border-white">
      <span className="text-[10px] uppercase font-black tracking-widest text-cute-pink block mb-1">{label}</span>
      <span className={`text-lg font-black ${color}`}>{value}</span>
    </div>
  );
}

function AntibioticCard({ antibiotic }: { antibiotic: Antibiotic, key?: number }) {
  return (
    <div className="antibiotic-card">
      {/* Header */}
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 bg-cute-pink rounded-xl flex items-center justify-center text-white shadow-md">
          {antibiotic.type === 'Bactericida' ? <Sword size={24} /> : <Shield size={24} />}
        </div>
        <div className="flex-grow min-w-0 overflow-hidden">
          <h4 className="pixel-font text-xs md:text-base text-cute-dark leading-tight break-words">{antibiotic.name}</h4>
          <div className="badge badge-pink mt-1">
            <Sword size={12} />
            {antibiotic.type}
          </div>
        </div>
      </div>

      {/* Spectrum */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Espectro</span>
          <span className="text-[10px] font-black px-2 py-0.5 rounded-lg bg-gray-100 text-gray-500 border border-gray-200">
            {antibiotic.spectrum}
          </span>
        </div>
        <div className="health-bar">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i} 
              className={`health-segment ${i < (antibiotic.spectrumBars || 3) ? 'active' : ''}`}
            />
          ))}
        </div>
      </div>

      {/* Mechanism */}
      <div className="mb-4">
        <div className="flex items-center gap-2 text-cute-purple mb-1">
          <Zap size={16} />
          <span className="text-xs font-bold uppercase tracking-widest">Mecanismo de acción</span>
        </div>
        <p className="text-sm text-cute-dark/80 font-medium leading-relaxed">
          {antibiotic.mechanism}
        </p>
      </div>

      {/* Administration */}
      <div>
        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">Vía de administración</span>
        <div className="flex flex-wrap gap-2">
          {(antibiotic.administrationTypes || [antibiotic.administration as any]).map((type, idx) => (
            <div key={idx} className={`badge ${type === 'IM' ? 'badge-pink' : type === 'Oral' ? 'badge-blue' : 'badge-orange'}`}>
              {type === 'IM' && <Syringe size={12} />}
              {type === 'Oral' && <Pill size={12} />}
              {type === 'Tópica' && <Droplets size={12} />}
              {type === 'IV' && <Zap size={12} />}
              {type}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}



function MnemonicsPage({ onHome, key }: { onHome: () => void, key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="space-y-12 max-w-4xl mx-auto"
    >
      <div className="flex justify-start">
        <button 
          onClick={onHome}
          className="bg-white text-cute-purple px-6 py-3 rounded-full font-black uppercase text-xs shadow-lg border-4 border-cute-purple flex items-center gap-2 hover:scale-105 transition-transform"
        >
          <Home size={18} /> Volver al Inicio
        </button>
      </div>

      <div className="space-y-16">
        {MNEMONICS.map((m, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white border-x-4 border-cute-purple p-8 relative"
          >
            {/* Header Section */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 bg-cute-purple rounded-lg flex items-center justify-center text-white shadow-md">
                <Cpu size={24} />
              </div>
              <h3 className="pixel-font text-lg text-cute-dark uppercase tracking-wider">{m.category}</h3>
            </div>

            {/* Mnemonic Phrase Box */}
            <div className="mnemonic-box pixel-font">
              "{m.phrase}"
            </div>

            {/* Description */}
            <p className="text-gray-500 mb-8 font-medium">{m.description}</p>

            {/* Breakdown Section */}
            <div className="space-y-4">
              {m.breakdown.map((item, i) => (
                <div key={i} className="mnemonic-row group hover:bg-cute-blue/80 transition-colors">
                  <div className="mnemonic-key pixel-font">{item.key}</div>
                  <div className="flex-grow">
                    <span className="font-black text-cute-dark">{item.name}: </span>
                    <span className="text-cute-dark/70 font-medium">{item.detail}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Tip Section */}
            {m.tip && (
              <div className="mt-8 bg-pink-50/50 p-4 rounded-xl border border-pink-100 flex gap-4 items-start">
                <div className="text-pink-400 mt-1">
                  <Lightbulb size={20} />
                </div>
                <p className="text-sm text-cute-dark font-medium leading-relaxed italic">
                  {m.tip}
                </p>
              </div>
            )}
            
            {/* Decorative Side Borders like in the image */}
            <div className="absolute top-0 left-0 w-1 h-full bg-cute-purple/20"></div>
            <div className="absolute top-0 right-0 w-1 h-full bg-cute-purple/20"></div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function GameWorld({ score, setScore, lives, setLives, onHome }: { score: number, setScore: any, lives: number, setLives: any, onHome: () => void, key?: string }) {
  const [gameState, setGameState] = useState<'start' | 'walking' | 'question' | 'feedback' | 'end'>('start');
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [level, setLevel] = useState(1);
  const [walkProgress, setWalkProgress] = useState(0);

  const levels = [
    "Sulfonamidas Lab",
    "Quinolonas Zone",
    "Aminoglucósidos Room",
    "Macrólidos Station",
    "Final Bio-Core"
  ];

  useEffect(() => {
    if (gameState === 'walking') {
      const timer = setInterval(() => {
        setWalkProgress(prev => {
          if (prev >= 100) {
            clearInterval(timer);
            setGameState('question');
            return 0;
          }
          return prev + 2;
        });
      }, 50);
      return () => clearInterval(timer);
    }
  }, [gameState]);

  const handleAnswer = (idx: number) => {
    setSelectedOption(idx);
    const correct = idx === QUIZ_QUESTIONS[currentQuestionIdx].correct;
    setIsCorrect(correct);
    setGameState('feedback');

    if (correct) {
      setScore((s: number) => s + 100);
    } else {
      setLives((l: number) => Math.max(0, l - 1));
    }

    setTimeout(() => {
      if (lives <= 1 && !correct) {
        setGameState('end');
      } else if (currentQuestionIdx < QUIZ_QUESTIONS.length - 1) {
        setCurrentQuestionIdx(prev => prev + 1);
        if ((currentQuestionIdx + 1) % 10 === 0) {
          setLevel(prev => Math.min(prev + 1, 5));
        }
        setGameState('walking');
        setSelectedOption(null);
        setIsCorrect(null);
      } else {
        setGameState('end');
      }
    }, 2000);
  };

  const restart = () => {
    setScore(0);
    setLives(3);
    setCurrentQuestionIdx(0);
    setLevel(1);
    setGameState('walking');
    setWalkProgress(0);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Game HUD */}
      <div className="flex flex-wrap gap-4 items-center justify-between">
        <button 
          onClick={onHome}
          className="bg-white text-cute-purple px-6 py-3 rounded-full font-black uppercase text-xs shadow-lg border-4 border-cute-purple flex items-center gap-2 hover:scale-105 transition-transform"
        >
          <Home size={18} /> Salir al Inicio
        </button>
        
        <div className="flex-grow flex justify-between items-center px-4 md:px-8 py-2 md:py-4 glass border-4 border-white shadow-xl rounded-[2rem]">
          <div className="flex items-center gap-3 md:gap-6">
            <div className="flex items-center gap-1 md:gap-2">
              <Award className="text-cute-neon w-4 h-4 md:w-6 md:h-6" />
              <span className="font-black text-sm md:text-xl text-brown-800">{score} XP</span>
            </div>
            <div className="flex items-center gap-1 md:gap-2">
              <Heart className="text-cute-pink fill-cute-pink w-4 h-4 md:w-6 md:h-6" />
              <span className="font-black text-sm md:text-xl text-brown-800">x{lives}</span>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[8px] md:text-[10px] font-black uppercase text-cute-pink">Nivel {level}</span>
            <span className="font-black text-xs md:text-lg text-cute-neon uppercase italic">{levels[level-1]}</span>
          </div>
        </div>
      </div>

      <div className="glass p-2 rounded-[3rem] border-8 border-white shadow-2xl overflow-hidden relative min-h-[500px] bg-cute-bg">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0 opacity-30">
          <div className="absolute top-10 left-10"><FlaskConical size={64} className="text-cute-pink floating" /></div>
          <div className="absolute bottom-20 right-20"><Atom size={80} className="text-cute-lilac floating" style={{animationDelay: '1s'}} /></div>
          <div className="absolute top-1/2 left-1/3"><Dna size={48} className="text-cute-neon floating" style={{animationDelay: '2s'}} /></div>
        </div>

        <div className="relative z-10 h-full flex flex-col items-center justify-center p-8">
          {gameState === 'start' && (
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="text-center space-y-8">
              <div className="w-32 h-32 mx-auto bg-white rounded-[2.5rem] flex items-center justify-center border-8 border-cute-pink shadow-xl bouncing">
                <Gamepad2 size={64} className="text-cute-pink" />
              </div>
              <h2 className="pixel-font text-3xl uppercase text-cute-purple">Bio-Adventure</h2>
              <button 
                onClick={() => setGameState('walking')}
                className="shiny-btn text-2xl px-12 py-6"
              >
                ¡Empezar Aventura!
              </button>
            </motion.div>
          )}

          {gameState === 'walking' && (
            <div className="w-full h-full flex flex-col items-center justify-center space-y-12">
              <div className="text-center">
                <h3 className="pixel-font text-lg text-cute-purple uppercase">Caminando al siguiente reto...</h3>
                <div className="w-64 h-4 bg-white rounded-full mt-4 border-2 border-cute-pink overflow-hidden">
                  <motion.div 
                    className="h-full bg-cute-pink"
                    style={{ width: `${walkProgress}%` }}
                  />
                </div>
              </div>
              
              <div className="relative w-full h-32 flex items-center">
                <motion.div 
                  className="absolute left-0 walking"
                  style={{ left: `${walkProgress}%` }}
                >
                  <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center border-4 border-cute-pink shadow-lg">
                    <Ghost size={40} className="text-cute-pink" />
                  </div>
                </motion.div>
                <div className="absolute right-0 w-20 h-20 bg-cute-neon/20 rounded-2xl border-4 border-dashed border-cute-neon flex items-center justify-center">
                  <CircleHelp size={40} className="text-cute-neon" />
                </div>
              </div>
            </div>
          )}

          {gameState === 'question' && (
            <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-full space-y-6 md:space-y-8">
              <div className="text-center bg-white/60 p-4 md:p-6 rounded-[2rem] border-4 border-white shadow-lg overflow-hidden">
                <span className="pixel-font text-[8px] md:text-[10px] text-cute-pink uppercase block mb-2 md:mb-4">Estación {currentQuestionIdx + 1} // {QUIZ_QUESTIONS[currentQuestionIdx].topic}</span>
                <h3 className="text-lg md:text-3xl font-black text-brown-800 break-words">{QUIZ_QUESTIONS[currentQuestionIdx].question}</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                {QUIZ_QUESTIONS[currentQuestionIdx].options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(idx)}
                    className="bg-white p-4 md:p-6 rounded-3xl border-4 border-cute-lavender text-left font-black text-xs md:text-lg text-brown-800 shadow-lg hover:border-cute-neon hover:scale-105 active:scale-95 transition-all break-words"
                  >
                    <span className="mr-2 md:mr-4 text-cute-pink flex-shrink-0">{String.fromCharCode(65 + idx)}.</span>
                    <span className="break-words">{opt}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {gameState === 'feedback' && (
            <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="text-center space-y-6">
              <div className={`w-32 h-32 mx-auto rounded-full flex items-center justify-center border-8 border-white shadow-2xl ${isCorrect ? 'bg-green-400' : 'bg-red-400'}`}>
                {isCorrect ? <Star size={64} className="text-white fill-white" /> : <Ghost size={64} className="text-white" />}
              </div>
              <h2 className={`pixel-font text-2xl uppercase ${isCorrect ? 'text-green-500' : 'text-red-500'}`}>
                {isCorrect ? '¡Increíble!' : '¡Oh no!'}
              </h2>
              <p className="text-xl font-bold text-brown-800">
                {isCorrect ? '+100 XP Ganados' : 'Has perdido una vida'}
              </p>
              {!isCorrect && (
                <div className="bg-white/60 p-4 rounded-2xl border-2 border-white text-sm font-bold">
                  La respuesta correcta era: <span className="text-green-600">{QUIZ_QUESTIONS[currentQuestionIdx].options[QUIZ_QUESTIONS[currentQuestionIdx].correct]}</span>
                </div>
              )}
            </motion.div>
          )}

          {gameState === 'end' && (
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="text-center space-y-8">
              <div className="w-32 h-32 mx-auto bg-white rounded-[2.5rem] flex items-center justify-center border-8 border-cute-neon shadow-2xl">
                <Trophy size={64} className="text-cute-neon" />
              </div>
              <div>
                <h2 className="pixel-font text-3xl uppercase text-cute-purple">Aventura Terminada</h2>
                <p className="text-2xl font-black text-brown-800 mt-2">Puntuación: {score} XP</p>
              </div>
              <div className="flex gap-4 justify-center">
                <button 
                  onClick={restart}
                  className="shiny-btn flex items-center gap-2"
                >
                  <RefreshCw size={24} /> Reintentar
                </button>
                <button 
                  onClick={() => setGameState('start')}
                  className="bg-white text-cute-neon px-8 py-4 rounded-full font-black uppercase border-4 border-cute-neon shadow-lg hover:scale-105 transition-transform"
                >
                  Menú
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="px-8 py-4 glass border-4 border-white shadow-xl rounded-[2rem]">
        <div className="flex justify-between text-[10px] font-black uppercase text-cute-pink mb-2">
          <span>Progreso de la Aventura</span>
          <span>{currentQuestionIdx + 1} / {QUIZ_QUESTIONS.length}</span>
        </div>
        <div className="w-full h-4 bg-white rounded-full border-2 border-cute-pink overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-cute-pink to-cute-neon"
            animate={{ width: `${((currentQuestionIdx + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function SummaryPage({ onHome, key }: { onHome: () => void, key?: string }) {
  const summaryData = [
    { antibiotics: "Sulfadiazina, Sulfametoxazol", family: "Sulfonamidas", action: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhiben la dihidropteroato sintasa" },
    { antibiotics: "Trimetoprim", family: "Diaminopiridinas", action: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhiben la dihidrofolato reductasa" },
    { antibiotics: "Cotrimoxazol", family: "Asociación de fármacos", action: "Bactericida", spectrum: "Amplio", mechanism: "Bloqueo secuencial de la síntesis de ácido fólico" },
    { antibiotics: "Nitrofurantoína, Furazolidona", family: "Nitrofuranos", action: "Bactericida", spectrum: "Amplio", mechanism: "Daño al ADN por metabolitos reactivos" },
    { antibiotics: "Ciprofloxacino, Levofloxacino", family: "Quinolonas", action: "Bactericida", spectrum: "Amplio", mechanism: "Inhiben ADN girasa y Topoisomerasa IV" },
    { antibiotics: "Metronidazol, Tinidazol", family: "Nitroimidazoles", action: "Bactericida", spectrum: "Reducido (Gram -)", mechanism: "Daño al ADN por radicales libres" },
    { antibiotics: "Rifampicina", family: "Rifamicinas", action: "Bactericida", spectrum: "Amplio", mechanism: "Inhiben la ARN polimerasa" },
    { antibiotics: "Daptomicina, Dalbavancina", family: "Lipoglucopéptidos", action: "Bactericida", spectrum: "Reducido (Gram +)", mechanism: "Despolarización de membrana / Pared" },
    { antibiotics: "Polimixina B, Colistín, Bacitracina", family: "Peptídicos", action: "Bactericida", spectrum: "Reducido (G- / G+)", mechanism: "Alteración de membrana / Inhibición de pared" },
    { antibiotics: "Vancomicina, Teicoplanina", family: "Glucopéptidos", action: "Bactericida", spectrum: "Reducido (Gram +)", mechanism: "Se une a D-Ala-D-Ala (pared)" },
    { antibiotics: "Fosfomicina", family: "Fosfonatos", action: "Bactericida", spectrum: "Amplio", mechanism: "Inhibe la enolpiruvil transferasa (MurA)" },
    { antibiotics: "Gentamicina, Amikacina", family: "Aminoglucósidos", action: "Bactericida", spectrum: "Reducido (Gram -)", mechanism: "Inhibición irreversible subunidad 30S" },
    { antibiotics: "Doxiciclina, Minociclina", family: "Tetraciclinas", action: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibición reversible subunidad 30S" },
    { antibiotics: "Azitromicina, Claritromicina", family: "Macrólidos", action: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibición subunidad 50S" },
    { antibiotics: "Cloranfenicol", family: "Fenicoles", action: "Bacteriostático", spectrum: "Amplio", mechanism: "Inhibición peptidil transferasa (50S)" },
    { antibiotics: "Clindamicina, Lincomicina", family: "Lincosamidas", action: "Bacteriostático", spectrum: "Reducido (Gram +)", mechanism: "Inhibición subunidad 50S" },
    { antibiotics: "Linezolid, Tedizolid", family: "Oxazolidinonas", action: "Bacteriostático", spectrum: "Reducido (Gram +)", mechanism: "Inhibición complejo iniciación 70S" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-6xl mx-auto space-y-12"
    >
      <div className="flex justify-start">
        <button 
          onClick={onHome}
          className="bg-white text-cute-purple px-6 py-3 rounded-full font-black uppercase text-xs shadow-lg border-4 border-cute-purple flex items-center gap-2 hover:scale-105 transition-transform"
        >
          <Home size={18} /> Volver al Inicio
        </button>
      </div>

      <div className="text-center px-4">
        <h2 className="pixel-font text-xl md:text-3xl uppercase text-cute-purple">Resumen Visual</h2>
        <p className="text-cute-pink font-black uppercase tracking-widest text-[10px] md:text-sm mt-4">Vistazo rápido a las 17 familias no betalactámicas</p>
      </div>

      <div className="cute-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-cute-purple text-white">
                <th className="p-4 pixel-font text-[10px] uppercase min-w-[120px]">Antibióticos</th>
                <th className="p-4 pixel-font text-[10px] uppercase min-w-[120px]">Familia</th>
                <th className="p-4 pixel-font text-[10px] uppercase min-w-[100px]">Acción</th>
                <th className="p-4 pixel-font text-[10px] uppercase min-w-[100px]">Espectro</th>
                <th className="p-4 pixel-font text-[10px] uppercase min-w-[200px]">Mecanismo de Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cute-lavender">
              {summaryData.map((row, idx) => (
                <tr key={idx} className="hover:bg-cute-lilac transition-colors">
                  <td className="p-4 text-sm italic text-cute-pink font-bold">{row.antibiotics}</td>
                  <td className="p-4 font-black text-cute-dark">{row.family}</td>
                  <td className="p-4">
                    <span className={`badge ${row.action === 'Bactericida' ? 'badge-pink' : 'badge-blue'}`}>
                      {row.action}
                    </span>
                  </td>
                  <td className="p-4 text-sm font-bold text-cute-purple">{row.spectrum}</td>
                  <td className="p-4 text-sm font-medium text-brown-800">{row.mechanism}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

function ReferencesPage({ onHome, key }: { onHome: () => void, key?: string }) {
  const references = [
    "Ayats, J. (s/f). RESISTENCIA A LA VANCOMICINA EN EL GÉNERO ENTEROCOCCUS. Seimc.org. Recuperado el 3 de abril de 2026, de https://controldecalidad.seimc.org/wp-content/uploads/contenidos/revisionestematicas/bacteriologia/envancor.pdf",
    "González-Carballo, G., & García-Marín, C. (2023). Mecanismos de resistencia a la colistina, la nitrofurantoina y la fosfomicina en Enterobacterias. Medicos.cr. https://actamedica.medicos.cr/index.php/Acta_Medica/article/view/1272",
    "Kimball, J. (2016). 19.2C: Antibiotics. Biology LibreTexts; Libretexts. Recuperado el 3 de abril de 2026, de https://bio.libretexts.org/Bookshelves/Introductory_and_General_Biology/Biology_%28Kimball%29/19%3A_The_Diversity_of_Life/19.02%3A_Microbes/19.2C%3A_Antibiotics",
    "Laboratorios, E. R. N. (2021). FICHA TÉCNICA FOSFOCINA. Aemps.es. https://cima.aemps.es/cima/dochtml/ft/50893/FT_50893.html",
    "Oiseth, S., Jones, L., & Maza, E. (2025). Lipopéptidos y Lipoglucopéptidos. Lecturio. Recuperado el 3 de abril de 2026, de https://www.lecturio.com/es/concepts/lipopeptidos-y-lipoglucopeptidos/",
    "Oiseth, S., Jones, L., & Maza, E. (2025). Lincosamidas. Lecturio. Recuperado el 14 de abril de 2026, de https://www.lecturio.com/es/concepts/lincosamidas/",
    "Olcina, M. J. E. (s/f). Descripción general de los principales grupos de fármacos antimicrobianos. Antibióticos. Guia-abe.es. Recuperado el 3 de abril de 2026, de https://www.guia-abe.es/files/pdf/principales_farmacos.pdf",
    "Pigrau, C., & Almirante, B. (2009). Oxazolidinonas, glucopéptidos y lipopéptidos cíclicos. Enfermedades infecciosas y microbiología clínica, 27(4), 236–246. Recuperado el 3 de abril de 2026, de https://doi.org/10.1016/j.eimc.2009.02.004",
    "Vignoli, R., & Dra, L. (s/f). Manual de Mecanismos de Resistencia a Antibióticos Macrólidos y Lincosaminas. Redemc.net. Recuperado el 15 de abril de 2026, de https://redemc.net/campus/wp-content/uploads/2016/08/M9-Macrólidos-y-Lincosaminas-ES.pdf",
    "Werth, B. J. (2024). Aminoglucósidos. Manual MSD versión para público general; Manuales MSD. Recuperado el 03 de abril de 2026, de https://www.msdmanuals.com/es/hogar/infecciones/antibi%C3%B3ticos/aminogluc%C3%B3sidos",
    "Werth, B. J. (2024). Glucopéptidos y lipoglucopéptidos. Manual MSD versión para público general; Manuales MSD. Recuperado el 3 de abril de 2026, de https://www.msdmanuals.com/es/hogar/infecciones/antibi%C3%B3ticos/glucop%C3%A9ptidos-y-lipoglucop%C3%A9ptidos",
    "Werth, B. J. (2024). Macrólidos. Manual MSD versión para profesionales; Manuales MSD. Recuperado el 3 de abril de 2026, de https://www.msdmanuals.com/es/professional/enfermedades-infecciosas/bacterias-y-f%C3%A1rmacos-antibacterianos/macr%C3%B3lidos",
    "Werth, B. J. (2024). Rifamicinas. Manual MSD versión para público general; Manuales MSD. Recuperado el 3 de abril de 2026, de https://www.msdmanuals.com/es/hogar/infecciones/antibi%C3%B3ticos/rifamicinas",
    "Werth, B. J. (2024). Sulfonamidas. Manual MSD versión para profesionales; Manuales MSD. Recuperado el 3 de abril de 2026, de https://www.msdmanuals.com/es/professional/enfermedades-infecciosas/bacterias-y-f%C3%A1rmacos-antibacterianos/sulfonamidas",
    "Werth, B. J. (2024). Tetraciclinas. Manual MSD versión para público general; Manuales MSD. Recuperado el 3 de abril de 2026, de https://www.msdmanuals.com/es/hogar/infecciones/antibi%C3%B3ticos/tetraciclinas"
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto space-y-12"
    >
      <div className="flex justify-start">
        <button 
          onClick={onHome}
          className="bg-white text-cute-purple px-6 py-3 rounded-full font-black uppercase text-xs shadow-lg border-4 border-cute-purple flex items-center gap-2 hover:scale-105 transition-transform"
        >
          <Home size={18} /> Volver al Inicio
        </button>
      </div>

      <div className="text-center px-4">
        <h2 className="pixel-font text-xl md:text-3xl uppercase text-cute-purple">Referencias Bibliográficas</h2>
        <p className="text-cute-pink font-black uppercase tracking-widest text-[10px] md:text-sm mt-4">Fuentes de consulta científica en formato APA</p>
      </div>

      <div className="space-y-4">
        {references.map((ref, idx) => (
          <div key={idx} className="cute-card p-6 flex gap-4 items-start group hover:bg-white transition-colors">
            <div className="w-10 h-10 rounded-xl bg-cute-lavender flex-shrink-0 flex items-center justify-center text-cute-neon border-2 border-white shadow-sm">
              <BookOpen size={20} />
            </div>
            <p className="text-sm text-brown-800 font-medium leading-relaxed italic">
              {ref}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function ReferenceItem({ title, author, year, type }: { title: string, author: string, year: string, type: string }) {
  return (
    <div className="cute-card p-8 flex gap-6 items-center group">
      <div className="w-16 h-16 rounded-2xl bg-cute-lavender flex items-center justify-center text-cute-neon shadow-inner border-2 border-white">
        <BookOpen size={32} />
      </div>
      <div>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-[10px] font-black uppercase px-3 py-1 rounded-full bg-cute-pink text-white border-2 border-white shadow-sm">{type}</span>
          <span className="text-xs text-cute-pink font-black">{year}</span>
        </div>
        <h4 className="text-2xl font-black text-brown-800 leading-tight mb-1">{title}</h4>
        <p className="text-sm text-brown-500 font-bold">{author}</p>
      </div>
    </div>
  );
}
