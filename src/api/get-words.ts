export const API_URL = "https://random-word-api.herokuapp.com/word?length=5&number=1000000000"

export interface WordsResponse extends Array<string> {}

export const fetchWords = async (): Promise<WordsResponse> => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch words');
  }
  const words: WordsResponse = await response.json();
  return words;
}