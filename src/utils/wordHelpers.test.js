import { getGuessStatus, buildWordMap } from './wordleHelpers';

const target = 'CAIRN';
const wordMap = buildWordMap(target);

describe('buildWordMap', () => {

    it('should build a wordmap correctly for a word with unique letters', () => {
        const target = 'CAIRN';
        const expectedMap = new Map([
            ['C', [0]],
            ['A', [1]],
            ['I', [2]],
            ['R', [3]],
            ['N', [4]]
        ]);
        expect(buildWordMap(target)).toEqual(expectedMap);
    });

    it('should build a wordmap correctly for a word with duplicate letters', () => {
        const target = 'BLOOM';
        const expectedMap = new Map([
            ['B', [0]],
            ['L', [1]],
            ['O', [2, 3]],
            ['M', [4]],
        ]);
        expect(buildWordMap(target)).toEqual(expectedMap);
    });
});

describe('getGuessStatus', () => {

    it('should return green status for letters in correct position', () => {
        const guess = 'CABLE';
        const expectedStatus = ['green', 'green', 'grey', 'grey', 'grey'];
        expect(getGuessStatus(guess, wordMap)).toEqual(expectedStatus);
    });

    it('should return yellow status for letters in an incorrect position', () => {
        const guess = 'CHEAP';
        const expectedStatus = ['green', 'grey', 'grey', 'yellow', 'grey'];
        expect(getGuessStatus(guess, wordMap)).toEqual(expectedStatus);
    });

    it('should return grey for duplicate letters in guess word if it does not exist in target', () => {
        const guess = 'CACHE';
        const expectedStatus = ['green', 'green', 'grey', 'grey', 'grey'];
        expect(getGuessStatus(guess, wordMap)).toEqual(expectedStatus);
    });

    it('should return grey for letters that do not exist in target word', () => {
        const guess = 'GLOOM';
        const expectedStatus = ['grey', 'grey', 'grey', 'grey', 'grey'];
        expect(getGuessStatus(guess, wordMap)).toEqual(expectedStatus);
    });
});