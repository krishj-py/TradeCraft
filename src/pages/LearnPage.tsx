import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/gameStore';
import { lessons, modules } from '@/data/lessons';
import { CheckCircle, Lock, ChevronRight, ArrowLeft, Award } from 'lucide-react';

export default function LearnPage() {
  const { level, completedLessons, addXP, addCoins, completeLesson } = useGameStore();
  const [activeLesson, setActiveLesson] = useState<string | null>(null);
  const [quizMode, setQuizMode] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [quizDone, setQuizDone] = useState(false);

  const lesson = lessons.find((l) => l.id === activeLesson);

  function startQuiz() {
    setQuizMode(true);
    setCurrentQ(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setQuizDone(false);
  }

  function handleAnswer(idx: number) {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);
    setShowResult(true);
    if (lesson && idx === lesson.quiz[currentQ].correctIndex) {
      setScore((s) => s + 1);
    }
  }

  function nextQuestion() {
    if (!lesson) return;
    if (currentQ + 1 < lesson.quiz.length) {
      setCurrentQ((q) => q + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizDone(true);
      const percentage = (score + (selectedAnswer === lesson.quiz[currentQ].correctIndex ? 1 : 0)) / lesson.quiz.length;
      const xpEarned = Math.round(lesson.xpReward * percentage);
      const coinsEarned = Math.round(lesson.coinReward * percentage);
      addXP(xpEarned);
      addCoins(coinsEarned);
      completeLesson(lesson.id);
    }
  }

  if (lesson && quizDone) {
    const finalScore = score + (selectedAnswer === lesson.quiz[currentQ].correctIndex ? 1 : 0);
    const percentage = finalScore / lesson.quiz.length;
    const xpEarned = Math.round(lesson.xpReward * percentage);
    const coinsEarned = Math.round(lesson.coinReward * percentage);
    return (
      <div className="space-y-6">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card p-8 text-center">
          <div className="text-6xl mb-4">{percentage >= 0.8 ? '🏆' : percentage >= 0.5 ? '👍' : '📚'}</div>
          <h2 className="text-2xl font-bold mb-2">
            {percentage >= 0.8 ? 'Excellent!' : percentage >= 0.5 ? 'Good Job!' : 'Keep Learning!'}
          </h2>
          <p className="text-muted-foreground mb-6">
            You scored {finalScore}/{lesson.quiz.length}
          </p>
          <div className="flex justify-center gap-6 mb-6">
            <div className="text-center">
              <p className="text-2xl font-mono font-bold text-xp">+{xpEarned}</p>
              <p className="text-xs text-muted-foreground">XP earned</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-mono font-bold text-coin">+{coinsEarned}</p>
              <p className="text-xs text-muted-foreground">Coins earned</p>
            </div>
          </div>
          <button onClick={() => { setActiveLesson(null); setQuizMode(false); }} className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
            Continue
          </button>
        </motion.div>
      </div>
    );
  }

  if (lesson && quizMode) {
    const q = lesson.quiz[currentQ];
    return (
      <div className="space-y-6">
        <button onClick={() => setQuizMode(false)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-4 h-4" /> Back to lesson
        </button>
        <div className="flex items-center gap-2 mb-2">
          <p className="text-sm text-muted-foreground">Question {currentQ + 1} of {lesson.quiz.length}</p>
          <div className="flex-1 h-1.5 bg-muted rounded-full">
            <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${((currentQ + 1) / lesson.quiz.length) * 100}%` }} />
          </div>
        </div>
        <motion.div key={currentQ} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6">
          <h3 className="text-lg font-semibold mb-4">{q.question}</h3>
          <div className="space-y-3">
            {q.options.map((opt, idx) => {
              let cls = 'glass-card p-4 text-left w-full transition-all cursor-pointer hover:border-primary/50';
              if (showResult) {
                if (idx === q.correctIndex) cls = 'border border-profit bg-profit/10 p-4 text-left w-full rounded-xl';
                else if (idx === selectedAnswer) cls = 'border border-loss bg-loss/10 p-4 text-left w-full rounded-xl';
              } else if (idx === selectedAnswer) {
                cls = 'border border-primary bg-primary/10 p-4 text-left w-full rounded-xl';
              }
              return (
                <button key={idx} onClick={() => handleAnswer(idx)} className={cls}>
                  {opt}
                </button>
              );
            })}
          </div>
          {showResult && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 p-3 bg-muted/50 rounded-lg">
              <p className="text-sm">{q.explanation}</p>
            </motion.div>
          )}
          {showResult && (
            <button onClick={nextQuestion} className="mt-4 bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-semibold w-full hover:opacity-90 transition-opacity">
              {currentQ + 1 < lesson.quiz.length ? 'Next Question' : 'See Results'}
            </button>
          )}
        </motion.div>
      </div>
    );
  }

  if (lesson) {
    const isCompleted = completedLessons.includes(lesson.id);
    return (
      <div className="space-y-6">
        <button onClick={() => setActiveLesson(null)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-4 h-4" /> All lessons
        </button>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-primary font-semibold uppercase tracking-wider">{lesson.module}</p>
              <h1 className="text-2xl font-bold mt-1">{lesson.title}</h1>
            </div>
            {isCompleted && <CheckCircle className="w-6 h-6 text-profit" />}
          </div>
          <div className="glass-card p-6">
            <div className="prose prose-invert prose-sm max-w-none whitespace-pre-line text-foreground/90 leading-relaxed">
              {lesson.content}
            </div>
          </div>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Rewards: +{lesson.xpReward} XP · +{lesson.coinReward} coins</span>
          </div>
          <button onClick={startQuiz} className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold w-full hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
            <Award className="w-5 h-5" />
            {isCompleted ? 'Retake Quiz' : 'Take Quiz'}
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold">Learn Trading 📚</h1>
        <p className="text-muted-foreground text-sm mt-1">Complete lessons and quizzes to earn XP & coins.</p>
      </motion.div>

      {modules.map((mod) => (
        <div key={mod} className="space-y-3">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">{mod}</h2>
          {lessons
            .filter((l) => l.module === mod)
            .map((l, i) => {
              const locked = l.requiredLevel > level;
              const completed = completedLessons.includes(l.id);
              return (
                <motion.button
                  key={l.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  disabled={locked}
                  onClick={() => setActiveLesson(l.id)}
                  className={`w-full glass-card p-4 flex items-center gap-4 text-left transition-all ${
                    locked ? 'opacity-40 cursor-not-allowed' : 'hover:border-primary/50 cursor-pointer'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${
                    completed ? 'bg-profit/10' : locked ? 'bg-muted' : 'bg-primary/10'
                  }`}>
                    {completed ? <CheckCircle className="w-5 h-5 text-profit" /> : locked ? <Lock className="w-5 h-5 text-muted-foreground" /> : '📖'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm">{l.title}</p>
                    <p className="text-xs text-muted-foreground truncate">{l.description}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {locked ? `Requires Level ${l.requiredLevel}` : `+${l.xpReward} XP · +${l.coinReward} coins`}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                </motion.button>
              );
            })}
        </div>
      ))}
    </div>
  );
}
