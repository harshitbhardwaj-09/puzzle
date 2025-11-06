import './Cell.css';

interface CellProps {
  index: number;
  isFlashing: boolean;
  isSelected: boolean;
  isCorrect?: boolean;
  isIncorrect?: boolean;
  isMissed?: boolean;
  onClick: () => void;
  disabled: boolean;
}

/**
 * Individual cell component in the grid
 */
const Cell: React.FC<CellProps> = ({
  index,
  isFlashing,
  isSelected,
  isCorrect,
  isIncorrect,
  isMissed,
  onClick,
  disabled
}) => {
  // Determine cell class based on state
  let cellClass = 'cell';
  
  if (isFlashing) {
    cellClass += ' cell-flashing';
  }
  
  if (isSelected) {
    cellClass += ' cell-selected';
  }
  
  if (isCorrect !== undefined) {
    cellClass += isCorrect ? ' cell-correct' : '';
  }
  
  if (isIncorrect) {
    cellClass += ' cell-incorrect';
  }
  
  if (isMissed) {
    cellClass += ' cell-missed';
  }

  return (
    <button
      className={cellClass}
      onClick={onClick}
      disabled={disabled}
      aria-label={`Cell ${index + 1}`}
    >
      <span className="cell-content">
        {isSelected && !isFlashing && '✓'}
      </span>
    </button>
  );
};

export default Cell;


