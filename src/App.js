import './App.css';
import { useState } from 'react';
import { buildWordMap, getGuessStatus } from './utils/wordleHelpers';

const target = 'CAIRN';
const wordMap = buildWordMap(target);

function App() {
  const [guess, setGuess] = useState('');
  const [guesses, setGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState('playing');

  const handleSubmit = () => {
    if (gameStatus !== 'playing') return;
    if (guess.length === 5) {
      if (guess.toUpperCase() === target.toUpperCase()) {
        setGameStatus('won');
      } else if (guesses.length === 5) {
        setGameStatus('lost');
      }
      setGuesses([...guesses, guess.toUpperCase()]);
      setGuess('');
    }
  }

  const validateInput = (value) => {
    const regex = /^[a-zA-Z]*$/;
    if (regex.test(value)) {
      setGuess(value);
    }
  }

  return (
    <div className="App">
      <h1>Wordle</h1>
      <input
        maxLength={5}
        id='guess-input'
        type='text'
        placeholder='Enter your guess...'
        value={guess}
        onChange={(e) => validateInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
      />

      <button onClick={handleSubmit} disabled={gameStatus !== 'playing'} name='submit'>
        Submit
      </button>

      <div className="guesses">
        <p>Your guesses:</p>
        <br />
        <div className="guess-list">
          {
            Array(6).fill(null).map((_, rowIndex) => {
              const statuses = guesses[rowIndex] ? getGuessStatus(guesses[rowIndex], wordMap) : [];
              return guesses[rowIndex] ? (
                <div key={rowIndex} className="guess-container" data-testid="guess-container">
                  {guesses[rowIndex].split('').map((char, charIndex) => (
                    <span key={charIndex} className={`guess-char ${statuses[charIndex]}`} data-testid="char-tile">{char}</span>
                  ))}
                </div>
              ) : (
                <div key={rowIndex} className="empty-container" data-testid="empty-container">
                  {Array(5).fill(null).map((_, emptyTileIndex) => (
                    <span key={emptyTileIndex} className='empty-char' data-testid="empty-tile"></span>
                  ))}
                </div>
              )
            })
          }
        </div>
        {gameStatus === 'won' && <p className="win">You win!</p>}
        {gameStatus === 'lost' && <p className="lose">You lost! The word was {target}.</p>}
      </div>
    </div>
  );
}

export default App;