import React, { useState, useEffect } from 'react';
import { Level, QuestionType, RedlineSegment } from '../types';
import { ChevronRight, Check, X, ArrowLeft } from 'lucide-react';

interface GameEngineProps {
  level: Level;
  onComplete: (xpEarned: number) => void;
  onExit: () => void;
}

const GameEngine: React.FC<GameEngineProps> = ({ level, onComplete, onExit }) => {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  
  // --- Question Specific State ---
  const [mcSelection, setMcSelection] = useState<number | null>(null);
  const [buildSegments, setBuildSegments] = useState<string[]>([]);
  const [availableSegments, setAvailableSegments] = useState<string[]>([]);
  const [redlineState, setRedlineState] = useState<RedlineSegment[]>([]);

  const currentQuestion = level.questions[currentQIndex];

  // Initialize Question State
  useEffect(() => {
    setFeedback(null);
    setHasSubmitted(false);
    setMcSelection(null);
    setBuildSegments([]);

    if (currentQuestion.type === QuestionType.BUILD_CITATION) {
      // Shuffle segments
      const allSegments = [
        ...(currentQuestion.citationSegments || []),
        ...(currentQuestion.distractorSegments || [])
      ];
      setAvailableSegments(allSegments.sort(() => Math.random() - 0.5));
    } else if (currentQuestion.type === QuestionType.REDLINING) {
      // Initialize interactive segments to 'wrong' or 'text'
      setRedlineState(currentQuestion.redlineText || []);
    }
  }, [currentQIndex, currentQuestion]);

  const handleSubmit = () => {
    if (hasSubmitted) return;
    
    let isCorrect = false;

    if (currentQuestion.type === QuestionType.MULTIPLE_CHOICE) {
      isCorrect = mcSelection === currentQuestion.correctOptionIndex;
    } else if (currentQuestion.type === QuestionType.BUILD_CITATION) {
      // Join with space to ensure proper separation of citation parts (e.g. "7 C.F.R." not "7C.F.R.")
      const answer = buildSegments.join(' ');
      const target = (currentQuestion.citationSegments || []).join(' ');
      isCorrect = answer === target;
    } else if (currentQuestion.type === QuestionType.REDLINING) {
      // Check if all interactive segments are toggled to correctVariant
      isCorrect = redlineState.every(seg => {
        if (!seg.isInteractive) return true;
        return seg.text === seg.correctVariant;
      });
    }

    setFeedback(isCorrect ? 'correct' : 'incorrect');
    setHasSubmitted(true);
  };

  const handleNext = () => {
    if (currentQIndex < level.questions.length - 1) {
      setCurrentQIndex(prev => prev + 1);
    } else {
      onComplete(level.xpReward);
    }
  };

  const toggleRedlineSegment = (id: string) => {
    if (hasSubmitted) return;
    setRedlineState(prev => prev.map(seg => {
      if (seg.id !== id || !seg.isInteractive) return seg;
      // Toggle between correct and wrong variant
      const isCurrentlyCorrect = seg.text === seg.correctVariant;
      return {
        ...seg,
        text: isCurrentlyCorrect ? (seg.wrongVariant || '') : (seg.correctVariant || '')
      };
    }));
  };

  const handleBuildClick = (segment: string) => {
    if (hasSubmitted) return;
    // Move from available to build
    setBuildSegments(prev => [...prev, segment]);
    setAvailableSegments(prev => {
        const idx = prev.indexOf(segment);
        const newArr = [...prev];
        newArr.splice(idx, 1);
        return newArr;
    });
  };

  const handleBuildUndo = (segment: string, index: number) => {
      if (hasSubmitted) return;
      // Move from build back to available
      setBuildSegments(prev => prev.filter((_, i) => i !== index));
      setAvailableSegments(prev => [...prev, segment]);
  };

  return (
    <div className="min-h-screen bg-academy-navy flex flex-col items-center p-4">
      {/* Header */}
      <div className="w-full max-w-4xl flex justify-between items-center mb-8 border-b border-slate-700 pb-4">
        <button onClick={onExit} className="text-slate-400 hover:text-white flex items-center gap-2">
          <ArrowLeft size={20} /> Exit
        </button>
        <h2 className="text-xl font-serif text-academy-gold">
          {level.title} <span className="text-slate-500 text-sm ml-2">Q{currentQIndex + 1}/{level.questions.length}</span>
        </h2>
        <div className="w-20" /> {/* Spacer */}
      </div>

      <div className="w-full max-w-3xl space-y-8 flex-1">
        {/* Question Card */}
        <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 shadow-2xl">
          <h3 className="text-2xl font-serif text-white mb-6 leading-relaxed">
            {currentQuestion.prompt}
          </h3>

          {/* RENDER QUESTION TYPES */}
          
          {/* 1. Multiple Choice */}
          {currentQuestion.type === QuestionType.MULTIPLE_CHOICE && (
            <div className="space-y-3">
              {currentQuestion.options?.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => !hasSubmitted && setMcSelection(idx)}
                  className={`w-full text-left p-4 rounded-lg border transition-all ${
                    mcSelection === idx 
                      ? 'bg-academy-gold/20 border-academy-gold text-white' 
                      : 'bg-slate-700/50 border-slate-600 text-slate-300 hover:bg-slate-700'
                  } ${hasSubmitted && idx === currentQuestion.correctOptionIndex ? 'ring-2 ring-green-500' : ''}`}
                >
                  <span className="font-mono mr-4 text-slate-500">{String.fromCharCode(65 + idx)}.</span>
                  {opt}
                </button>
              ))}
            </div>
          )}

          {/* 2. Build Citation */}
          {currentQuestion.type === QuestionType.BUILD_CITATION && (
            <div className="space-y-6">
              {/* Build Area */}
              <div className="min-h-[80px] bg-slate-900/50 rounded-lg border border-dashed border-slate-600 p-4 flex flex-wrap gap-2 items-center">
                {buildSegments.length === 0 && <span className="text-slate-500 italic">Click segments below to build citation...</span>}
                {buildSegments.map((seg, idx) => (
                  <button key={`${seg}-${idx}`} onClick={() => handleBuildUndo(seg, idx)} className="bg-white text-academy-navy px-3 py-1 rounded font-mono font-medium hover:bg-red-100 border border-transparent hover:border-red-300">
                    {seg}
                  </button>
                ))}
              </div>
              
              {/* Bank Area */}
              <div className="flex flex-wrap gap-3">
                {availableSegments.map((seg, idx) => (
                  <button 
                    key={`${seg}-${idx}`} 
                    onClick={() => handleBuildClick(seg)}
                    className="bg-slate-700 text-slate-200 px-3 py-1 rounded font-mono hover:bg-slate-600 border border-slate-600 hover:border-slate-500"
                  >
                    {seg}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 3. Redlining */}
          {currentQuestion.type === QuestionType.REDLINING && (
            <div className="bg-white text-academy-navy p-6 rounded font-serif text-lg leading-loose shadow-inner">
               {redlineState.map((seg) => (
                 <span 
                    key={seg.id}
                    onClick={() => toggleRedlineSegment(seg.id)}
                    className={`
                      ${seg.isInteractive ? 'cursor-pointer px-1 rounded transition-colors border-b-2' : ''}
                      ${seg.isInteractive && !hasSubmitted ? 'hover:bg-yellow-100 border-academy-gold/50 bg-yellow-50/50' : ''}
                      ${hasSubmitted && seg.isInteractive 
                        ? (seg.text === seg.correctVariant ? 'bg-green-100 border-green-500 text-green-900' : 'bg-red-100 border-red-500 text-red-900 decoration-wavy line-through') 
                        : 'border-transparent'
                      }
                    `}
                 >
                   {seg.text}
                 </span>
               ))}
            </div>
          )}
        </div>

        {/* Feedback Area */}
        {hasSubmitted && (
          <div className={`p-6 rounded-xl border ${feedback === 'correct' ? 'bg-green-900/20 border-green-800' : 'bg-red-900/20 border-red-800'} animate-fade-in`}>
            <div className="flex items-start gap-4">
              <div className={`p-2 rounded-full ${feedback === 'correct' ? 'bg-green-800 text-green-200' : 'bg-red-800 text-red-200'}`}>
                {feedback === 'correct' ? <Check size={24} /> : <X size={24} />}
              </div>
              <div>
                <h4 className={`text-lg font-bold mb-2 ${feedback === 'correct' ? 'text-green-400' : 'text-red-400'}`}>
                  {feedback === 'correct' ? 'Correct' : 'Incorrect'}
                </h4>
                <p className="text-slate-300 mb-4">{currentQuestion.explanation}</p>
                <button 
                  onClick={handleNext}
                  className="bg-white text-academy-navy px-6 py-2 rounded font-bold hover:bg-slate-200 transition-colors flex items-center gap-2"
                >
                  {currentQIndex < level.questions.length - 1 ? 'Next Question' : 'Finish Level'} <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        {!hasSubmitted && (
           <button 
           onClick={handleSubmit}
           className="w-full bg-academy-gold text-academy-navy text-lg font-serif font-bold py-4 rounded-xl hover:bg-white hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all"
         >
           Submit Answer
         </button>
        )}
      </div>
    </div>
  );
};

export default GameEngine;