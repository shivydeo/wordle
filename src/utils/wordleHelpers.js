import { LetterStatus } from '../constants/wordleConsts';

export const buildWordMap = (word) => {
    const map = new Map();
    for (let i = 0; i < word.length; i++) {
        const char = word[i];
        if (map.get(char)) {
            map.set(char, [...map.get(char), i]);
        } else {
            map.set(char, [i]);
        }
    }
    return map;
}

export const getGuessStatus = (guess, wordMap) => {
    guess = guess.toUpperCase();
    const status = Array(guess.length).fill(LetterStatus.GREY);
    const usedPos = new Set();
    for (let i = 0; i < guess.length; i++) { //First pass for green
        let char = guess[i];
        let wordMapPos = wordMap.get(char);
        if (wordMapPos && wordMapPos.includes(i)) {
            status[i] = LetterStatus.GREEN;
            usedPos.add(i);
        }
    }
    for (let i = 0; i < guess.length; i++) { //Second pass for yellow
        let char = guess[i];
        let wordMapPos = wordMap.get(char);
        if(status[i] !== LetterStatus.GREEN && wordMapPos && wordMapPos.some(pos => !usedPos.has(pos))) {
            status[i] = LetterStatus.YELLOW;
            usedPos.add(i);
        }
    }
    return status;
}