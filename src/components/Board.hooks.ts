import { useState, useCallback, useEffect, useRef } from 'react';

type BoardState = (string | null)[][];
type BoxColor = 'green' | 'yellow' | 'gray' | null;
type BoxColors = BoxColor[][];

type BoardHooksProps = {
  words: string[];
  guessingWord: string;
};

export function BoardHooks({ words, guessingWord }: BoardHooksProps) {
  const [boardState, setBoardState] = useState<BoardState>(
    Array.from({ length: 6 }, () => Array.from({ length: 5 }, () => null))
  );
  const [boxColors, setBoxColors] = useState<BoxColors>(
    Array.from({ length: 6 }, () => Array.from({ length: 5 }, () => null))
  );
  const [currentRow, setCurrentRow] = useState<number>(0);
  const [currentCol, setCurrentCol] = useState<number>(0);
  const [lockedRows, setLockedRows] = useState<Set<number>>(new Set());
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [gameStatus, setGameStatus] = useState<'success' | 'failure' | null>(null);
  
  const currentRowRef = useRef<number>(0);
  const currentColRef = useRef<number>(0);
  const lockedRowsRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    currentRowRef.current = currentRow;
  }, [currentRow]);

  useEffect(() => {
    currentColRef.current = currentCol;
  }, [currentCol]);

  useEffect(() => {
    lockedRowsRef.current = lockedRows;
  }, [lockedRows]);

  const getCurrentWord = useCallback(
    (rowIndex: number): string => {
      const row = boardState[rowIndex];
      if (!row) return '';
      return row.filter((letter): letter is string => letter !== null).join('');
    },
    [boardState]
  );

  const validateWord = useCallback(
    (word: string): boolean => {
      if (word.length !== 5) return false;
      return words.includes(word.toLowerCase());
    },
    [words]
  );

  const compareWords = useCallback(
    (userWord: string, targetWord: string): BoxColor[] => {
      const colors: BoxColor[] = Array(5).fill(null);
      const targetWordArray = targetWord.split('');
      const userWordArray = userWord.split('');
      const usedIndices = new Set<number>();

      // First pass: mark green (correct position)
      for (let i = 0; i < 5; i++) {
        if (userWordArray[i] === targetWordArray[i]) {
          colors[i] = 'green';
          usedIndices.add(i);
        }
      }

      // Second pass: mark yellow (wrong position)
      for (let i = 0; i < 5; i++) {
        if (colors[i] === 'green') continue;
        
        const letter = userWordArray[i];
        for (let j = 0; j < 5; j++) {
          if (usedIndices.has(j)) continue;
          if (targetWordArray[j] === letter) {
            colors[i] = 'yellow';
            usedIndices.add(j);
            break;
          }
        }
      }

      // Third pass: mark gray (not in word)
      for (let i = 0; i < 5; i++) {
        if (colors[i] === null) {
          colors[i] = 'gray';
        }
      }

      return colors;
    },
    []
  );

  const lockCurrentRow = useCallback(() => {
    const row = currentRowRef.current;
    setLockedRows((prev) => {
      const newLocked = new Set([...prev, row]);
      lockedRowsRef.current = newLocked;
      return newLocked;
    });
    setCurrentRow((prev) => {
      const newRow = prev + 1;
      currentRowRef.current = newRow;
      return newRow;
    });
    setCurrentCol(0);
    currentColRef.current = 0;
  }, []);

  const handleLetterInput = useCallback(
    (letter: string) => {
      if (gameStatus !== null) return;
      
      const row = currentRowRef.current;
      const col = currentColRef.current;
      const locked = lockedRowsRef.current;

      if (locked.has(row)) return;
      
      // If row is full but not locked (invalid word), allow overwriting from the beginning
      const targetCol = col >= 5 ? 0 : col;

      setBoardState((prev) => {
        const newState = prev.map((boardRow, rowIdx) => {
          if (rowIdx !== row) return boardRow;
          const newRow = [...boardRow];
          newRow[targetCol] = letter.toUpperCase();
          return newRow;
        });
        return newState;
      });

      const newCol = targetCol + 1;
      setCurrentCol(newCol);
      currentColRef.current = newCol;
      setErrorMessage(null);
    },
    [gameStatus]
  );

  const handleBackspace = useCallback(() => {
    if (gameStatus !== null) return;
    
    const row = currentRowRef.current;
    const col = currentColRef.current;
    const locked = lockedRowsRef.current;

    if (locked.has(row)) return;
    if (col === 0) return;

    // If row is full (col >= 5), start deleting from the last position
    const targetCol = col >= 5 ? 4 : col - 1;

    setBoardState((prev) => {
      const newState = prev.map((boardRow, rowIdx) => {
        if (rowIdx !== row) return boardRow;
        const newRow = [...boardRow];
        newRow[targetCol] = null;
        return newRow;
      });
      return newState;
    });

    const newCol = targetCol;
    setCurrentCol(newCol);
    currentColRef.current = newCol;
    setErrorMessage(null);
  }, [gameStatus]);

  const handleEnter = useCallback(() => {
    if (gameStatus !== null) return;
    
    const row = currentRowRef.current;
    const col = currentColRef.current;
    const locked = lockedRowsRef.current;

    if (locked.has(row)) return;
    if (col !== 5) {
      setErrorMessage('Word must be 5 letters');
      return;
    }

    const word = getCurrentWord(row);
    
    // First validate the word
    if (!validateWord(word)) {
      setErrorMessage('Word not in list');
      // Clear the row
      setBoardState((prev) => {
        const newState = prev.map((boardRow, rowIdx) => {
          if (rowIdx !== row) return boardRow;
          return Array.from({ length: 5 }, () => null);
        });
        return newState;
      });
      setCurrentCol(0);
      currentColRef.current = 0;
      return;
    }

    // Word is valid, now compare with guessing word
    const colors = compareWords(word.toUpperCase(), guessingWord.toUpperCase());
    
    setBoxColors((prev) => {
      const newColors = prev.map((colorRow, rowIdx) => {
        if (rowIdx !== row) return colorRow;
        return [...colors];
      });
      return newColors;
    });

    // Check if all letters are green (game success)
    const allGreen = colors.every((color) => color === 'green');
    if (allGreen) {
      setGameStatus('success');
    } else {
      // Check if this was the last row (row 5, 0-indexed)
      // After locking, currentRow will be 6, so check if row === 5
      if (row === 5) {
        setGameStatus('failure');
      }
    }

    lockCurrentRow();
    setErrorMessage(null);
  }, [getCurrentWord, validateWord, compareWords, guessingWord, gameStatus]);

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        handleEnter();
      } else if (event.key === 'Backspace') {
        handleBackspace();
      } else if (event.key.length === 1 && /[a-zA-Z]/.test(event.key)) {
        handleLetterInput(event.key);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [handleEnter, handleBackspace, handleLetterInput]);

  return {
    boardState,
    setBoardState,
    boxColors,
    currentRow,
    currentCol,
    lockedRows,
    errorMessage,
    gameStatus,
    handleLetterInput,
    handleBackspace,
    handleEnter,
  };
}
