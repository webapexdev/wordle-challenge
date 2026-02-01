import { useState, useEffect } from 'react'
import './App.css'
import { Board } from './components/Board'
import { useWords } from './hooks/useWords.hooks'

function App() {
  const { words, isLoading, isError } = useWords()
  const [guessingWord, setGuessingWord] = useState<string | null>(null)

  useEffect(() => {
    if (words.length > 0 && !guessingWord) {
      const randomIndex = Math.floor(Math.random() * words.length)
      const selectedWord = words[randomIndex].toUpperCase()
      setGuessingWord(selectedWord)
    }
  }, [words, guessingWord])

  if (isLoading) {
    return (
      <div className='w-screen h-screen flex justify-center items-center'>
        <p className='text-2xl'>Loading words...</p>
      </div>
    )
  }

  if (isError) {
    return (
      <div className='w-screen h-screen flex justify-center items-center'>
        <p className='text-2xl text-red-500'>Error loading words</p>
      </div>
    )
  }

  if (!guessingWord) {
    return (
      <div className='w-screen h-screen flex justify-center items-center'>
        <p className='text-2xl'>Preparing game...</p>
      </div>
    )
  }

  return (
    <div className='w-screen h-screen flex flex-col justify-center items-center bg-gray-50'>
      <Board words={words} guessingWord={guessingWord} />
    </div>
  )
}

export default App
