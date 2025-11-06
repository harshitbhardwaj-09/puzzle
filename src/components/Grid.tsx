import { useEffect, useState } from 'react';
import Cell from './Cell';
import { GRID_SIZE_CONST } from '../utils/gameRules';
import './Grid.css';

interface GridProps {
  flashingIndices: number[];
  selectedIndices: number[];
  correctIndices?: number[];
  incorrectIndices?: number[];
  missedIndices?: number[];
  onCellClick: (index: number) => void;
  isFlashing: boolean;
  disabled: boolean;
}

/**
 * 5x5 Grid component that displays cells
 */
const Grid: React.FC<GridProps> = ({
  flashingIndices,
  selectedIndices,
  correctIndices = [],
  incorrectIndices = [],
  missedIndices = [],
  onCellClick,
  isFlashing,
  disabled
}) => {
  const [flashState, setFlashState] = useState<boolean[]>(new Array(GRID_SIZE_CONST * GRID_SIZE_CONST).fill(false));

  // Handle flashing animation
  useEffect(() => {
    if (!isFlashing) {
      setFlashState(new Array(GRID_SIZE_CONST * GRID_SIZE_CONST).fill(false));
      return;
    }

    let flashInterval: number;
    let cycleCount = 0;
    const maxCycles = 20; // Flash 20 times (~10 seconds with 500ms intervals)

    const startFlashing = () => {
      flashInterval = window.setInterval(() => {
        setFlashState(prev => {
          const newState = new Array(GRID_SIZE_CONST * GRID_SIZE_CONST).fill(false);
          // Toggle flashing state for all flashing indices
          flashingIndices.forEach(idx => {
            newState[idx] = !prev[idx];
          });
          return newState;
        });
        cycleCount++;
        
        if (cycleCount >= maxCycles) {
          clearInterval(flashInterval);
        }
      }, 500); // Flash every 500ms
    };

    startFlashing();

    return () => {
      if (flashInterval) {
        clearInterval(flashInterval);
      }
    };
  }, [isFlashing, flashingIndices]);

  return (
    <div className="grid-container">
      <div className="grid">
        {Array.from({ length: GRID_SIZE_CONST * GRID_SIZE_CONST }).map((_, index) => {
          return (
            <Cell
              key={index}
              index={index}
              isFlashing={isFlashing && flashState[index]}
              isSelected={selectedIndices.includes(index)}
              isCorrect={correctIndices.includes(index)}
              isIncorrect={incorrectIndices.includes(index)}
              isMissed={missedIndices.includes(index)}
              onClick={() => onCellClick(index)}
              disabled={disabled}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Grid;


