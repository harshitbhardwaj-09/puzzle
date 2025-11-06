import { useState, useEffect, useCallback } from 'react';
import Grid from './Grid';
import { getFlashingIndices, getLevelHint, MAX_LEVEL } from '../utils/gameRules';
import { GamePhase, FeedbackResult } from '../types/game';
import './Game.css';

const FLASHING_DURATION = 10000; // 10 seconds in milliseconds

/**
 * Main Game component that manages game state and logic
 */
const Game: React.FC = () => {
  const [level, setLevel] = useState(1);
  const [phase, setPhase] = useState<GamePhase>('flashing');
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(FLASHING_DURATION / 1000);
  const [feedback, setFeedback] = useState<FeedbackResult | null>(null);
  const [hint, setHint] = useState<string>('');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const flashingIndices = getFlashingIndices(level);

  // Handle flashing phase timer
  useEffect(() => {
    if (phase !== 'flashing') {
      return;
    }

    const interval = setInterval(() => {
      setTimeRemaining((prev: number) => {
        const newTime = prev - 1;
        if (newTime <= 0) {
          clearInterval(interval);
          setPhase('selection');
          return 0;
        }
        return newTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [phase]);

  // Reset game state when level changes
  useEffect(() => {
    setPhase('flashing');
    setSelectedIndices([]);
    setFeedback(null);
    setHint('');
    setTimeRemaining(FLASHING_DURATION / 1000);
  }, [level]);

  // Handle cell click during selection phase
  const handleCellClick = useCallback((index: number) => {
    if (phase !== 'selection') return;

    setSelectedIndices((prev: number[]) => {
      if (prev.includes(index)) {
        // Deselect if already selected
        return prev.filter((i: number) => i !== index);
      } else {
        // Select if not selected
        return [...prev, index];
      }
    });
  }, [phase]);

  // Check answer and provide feedback
  const handleSubmit = useCallback(() => {
    const correctIndices = flashingIndices;
    const selectedSet = new Set(selectedIndices);
    const correctSet = new Set(correctIndices);

    const correct = selectedIndices.filter((idx: number) => correctSet.has(idx));
    const incorrect = selectedIndices.filter((idx: number) => !correctSet.has(idx));
    const missed = correctIndices.filter((idx: number) => !selectedSet.has(idx));

    const isCorrect = incorrect.length === 0 && missed.length === 0;

    const feedbackResult: FeedbackResult = {
      correct,
      incorrect,
      missed,
      isCorrect
    };

    setFeedback(feedbackResult);
    setPhase('feedback');

    if (isCorrect) {
      // Award points: base score per level (bonus features can add time-based scoring)
      const basePoints = 100 * level; // More points for higher levels
      setScore((prev: number) => prev + basePoints);
    } else {
      setHint(getLevelHint(level));
    }
  }, [selectedIndices, flashingIndices, level]);

  // Move to next level
  const handleNextLevel = useCallback(() => {
    if (level < MAX_LEVEL) {
      setLevel((prev: number) => prev + 1);
    } else {
      setPhase('completed');
    }
  }, [level]);

  // Restart game
  const handleRestart = useCallback(() => {
    setLevel(1);
    setScore(0);
    setPhase('flashing');
    setSelectedIndices([]);
    setFeedback(null);
    setHint('');
    setTimeRemaining(FLASHING_DURATION / 1000);
  }, []);

  // Toggle theme
  const toggleTheme = useCallback(() => {
    setTheme((prev: 'light' | 'dark') => prev === 'light' ? 'dark' : 'light');
  }, []);

  const isFlashing = phase === 'flashing';
  const isSelection = phase === 'selection';
  const isFeedback = phase === 'feedback';
  const isCompleted = phase === 'completed';

  return (
    <div className={`game-container theme-${theme}`}>
      <div className="game-header">
        <h1 className="game-title">Pattern Puzzle Game</h1>
        <div className="game-controls">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </div>

      <div className="game-stats">
        <div className="stat">
          <span className="stat-label">Level:</span>
          <span className="stat-value">{level} / {MAX_LEVEL}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Score:</span>
          <span className="stat-value">{score}</span>
        </div>
        {isFlashing && (
          <div className="stat">
            <span className="stat-label">Time:</span>
            <span className="stat-value">{timeRemaining}s</span>
          </div>
        )}
      </div>

      {isCompleted ? (
        <div className="completion-screen">
          <h2>🎉 Congratulations! 🎉</h2>
          <p>You've completed all levels!</p>
          <p className="final-score">Final Score: {score}</p>
          <button className="button button-primary" onClick={handleRestart}>
            Play Again
          </button>
        </div>
      ) : (
        <>
          <div className="game-phase-indicator">
            {isFlashing && (
              <p className="phase-message">Watch the pattern carefully...</p>
            )}
            {isSelection && (
              <p className="phase-message">Select the squares that were flashing</p>
            )}
            {isFeedback && feedback && (
              <div className="feedback-message">
                {feedback.isCorrect ? (
                  <p className="feedback-success">✅ Correct! Well done!</p>
                ) : (
                  <p className="feedback-error">❌ Not quite right. Try again!</p>
                )}
                {hint && <p className="hint">{hint}</p>}
              </div>
            )}
          </div>

          <Grid
            flashingIndices={flashingIndices}
            selectedIndices={selectedIndices}
            correctIndices={isFeedback ? feedback?.correct : undefined}
            incorrectIndices={isFeedback ? feedback?.incorrect : undefined}
            missedIndices={isFeedback ? feedback?.missed : undefined}
            onCellClick={handleCellClick}
            isFlashing={isFlashing}
            disabled={!isSelection && !isFeedback}
          />

          <div className="game-actions">
            {isSelection && (
              <button
                className="button button-primary"
                onClick={handleSubmit}
                disabled={selectedIndices.length === 0}
              >
                Submit Answer
              </button>
            )}
            {isFeedback && (
              <div className="feedback-actions">
                {feedback?.isCorrect ? (
                  <button
                    className="button button-primary"
                    onClick={handleNextLevel}
                  >
                    {level < MAX_LEVEL ? 'Next Level' : 'Finish'}
                  </button>
                ) : (
                  <button
                    className="button button-secondary"
                    onClick={() => {
                      setPhase('flashing');
                      setSelectedIndices([]);
                      setFeedback(null);
                      setHint('');
                      setTimeRemaining(FLASHING_DURATION / 1000);
                    }}
                  >
                    Try Again
                  </button>
                )}
              </div>
            )}
          </div>

          {isSelection && (
            <div className="selection-info">
              <p>Selected: {selectedIndices.length} square(s)</p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Game;

