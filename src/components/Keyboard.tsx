import { KeyboardHooks } from './Keyboard.hooks';

type KeyboardButtonProps = {
  letter: string;
  onClick: () => void;
  isSpecial?: boolean;
};

function KeyboardButton({ letter, onClick, isSpecial }: KeyboardButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`
        px-4 py-3 text-lg font-semibold uppercase
        rounded-md border-2 border-gray-300
        bg-gray-200 hover:bg-gray-300
        active:bg-gray-400 transition-colors
        cursor-pointer select-none
        ${isSpecial ? 'px-8' : 'min-w-[44px]'}
      `}
      type="button"
    >
      {letter}
    </button>
  );
}

type KeyboardProps = {
  onLetterClick: (letter: string) => void;
  onEnterClick: () => void;
};

export function Keyboard({ onLetterClick, onEnterClick }: KeyboardProps) {
  const { letterRows } = KeyboardHooks();

  return (
    <div className="flex flex-col items-center gap-2 mt-8">
      {letterRows.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-2">
          {rowIndex === letterRows.length - 1 && (
            <KeyboardButton
              letter="Enter"
              onClick={onEnterClick}
              isSpecial={true}
            />
          )}
          {row.map((letter) => (
            <KeyboardButton
              key={letter}
              letter={letter}
              onClick={() => onLetterClick(letter)}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

