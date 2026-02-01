import { BoardHooks } from './Board.hooks';
import { Keyboard } from './Keyboard';

type LetterBoxProps = {
  letter: string | null;
  rowIndex: number;
  colIndex: number;
  isLocked: boolean;
  color: 'green' | 'yellow' | 'gray' | null;
};

function LetterBox({ letter, rowIndex, colIndex, isLocked, color }: LetterBoxProps) {
  const getBackgroundColor = () => {
    if (color === 'green') return 'bg-green-500';
    if (color === 'yellow') return 'bg-yellow-500';
    if (color === 'gray') return 'bg-gray-500';
    if (isLocked) return 'bg-gray-100';
    return 'bg-white';
  };

  const getTextColor = () => {
    if (color !== null) return 'text-white';
    return 'text-black';
  };

  return (
    <div
      className={`
        w-16 h-16 border-2 border-gray-300 
        flex items-center justify-center 
        text-2xl font-bold uppercase
        ${getBackgroundColor()}
        ${getTextColor()}
      `}
      data-row={rowIndex}
      data-col={colIndex}
    >
      {letter || ''}
    </div>
  );
}

type BoardProps = {
  words: string[];
  guessingWord: string;
};

export function Board({ words, guessingWord }: BoardProps) {
  const { boardState, boxColors, lockedRows, errorMessage, gameStatus, handleLetterInput, handleEnter } = BoardHooks({ words, guessingWord });

  return (
    <div className="flex flex-col items-center justify-center gap-2 p-4">
      <h1 className="text-4xl font-bold mb-6">Wordle</h1>
      {errorMessage && (
        <div className="mb-4 text-red-500 text-lg font-semibold">
          {errorMessage}
        </div>
      )}
      {gameStatus === 'success' && (
        <div className="mb-4 text-green-600 text-2xl font-bold">
          🎉 Congratulations! You guessed the word!
        </div>
      )}
      {gameStatus === 'failure' && (
        <div className="mb-4 text-red-600 text-2xl font-bold">
          Game Over! The word was: <span className="uppercase">{guessingWord}</span>
        </div>
      )}
      <div className="grid grid-cols-5 gap-2">
        {Array.from({ length: 6 }).map((_, rowIndex) =>
          Array.from({ length: 5 }).map((_, colIndex) => (
            <LetterBox
              key={`${rowIndex}-${colIndex}`}
              letter={boardState[rowIndex]?.[colIndex] || null}
              rowIndex={rowIndex}
              colIndex={colIndex}
              isLocked={lockedRows.has(rowIndex)}
              color={boxColors[rowIndex]?.[colIndex] || null}
            />
          ))
        )}
      </div>
      <Keyboard onLetterClick={handleLetterInput} onEnterClick={handleEnter} />
    </div>
  );
}

