import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('Landing Page', () => {
    beforeEach(() => {
        render(<App />);
    });

    it('should render the Wordle title', () => {
        expect(screen.getByText('Wordle')).toBeInTheDocument();
    });

    it('should have an input field for guesses', () => {
        expect(screen.getByPlaceholderText('Enter your guess...')).toBeInTheDocument();
    });

    it('should have a submit button', () => {
        expect(screen.getByText('Submit')).toBeInTheDocument();
    });

    it('should have Your Guesses displayed', () => {
        expect(screen.getByText('Your guesses:')).toBeInTheDocument();
    });

    it('should render 6 empty rows', () => {
        const emptyContainers = screen.getAllByTestId('empty-container');
        expect(emptyContainers.length).toBe(6);
    });

    it('should render 5 empty tiles in a row', () => {
        const emptyContainer = screen.getAllByTestId('empty-container');
        expect(emptyContainer[0].children.length).toBe(5);
    });
});

describe('Input Tests', () => {
    beforeEach(() => {
        render(<App />);
    });

    it('should clear input field and render tiles upon submit if guess is valid', () => {
        const inputField = screen.getByPlaceholderText('Enter your guess...');
        const submitBtn = screen.getByText('Submit');

        fireEvent.change(inputField, { target: { value: 'cable' } });
        fireEvent.click(submitBtn);

        const guessContainer = screen.getAllByTestId('guess-container');
        const emptyContainer = screen.getAllByTestId('empty-container');
        const charTiles = screen.getAllByTestId('char-tile');

        expect(inputField.value).toBe('');
        expect(guessContainer.length).toBe(1);
        expect(emptyContainer.length).toBe(5);
        expect(charTiles.length).toBe(5);
        expect(charTiles[0]).toHaveTextContent('C');
        expect(charTiles[1]).toHaveTextContent('A');
        expect(charTiles[2]).toHaveTextContent('B');
        expect(charTiles[3]).toHaveTextContent('L');
        expect(charTiles[4]).toHaveTextContent('E');
    });

    it('should not clear input field and not render tiles if guess is invalid', () => {
        const inputField = screen.getByPlaceholderText('Enter your guess...');
        const submitBtn = screen.getByText('Submit');

        fireEvent.change(inputField, { target: { value: 'cape' } });
        fireEvent.click(submitBtn);

        const emptyContainer = screen.getAllByTestId('empty-container');

        expect(inputField.value).toBe('cape');
    });
});

describe('Wordle Lose', () => {
    beforeEach(() => {
        render(<App />);
    });

    it('should disable submit button and display lose message if game is lost', () => {
        const inputField = screen.getByPlaceholderText('Enter your guess...');
        const submitBtn = screen.getByText('Submit');

        fireEvent.change(inputField, { target: { value: 'cable' } });
        fireEvent.click(submitBtn);

        fireEvent.change(inputField, { target: { value: 'cabin' } });
        fireEvent.click(submitBtn);

        fireEvent.change(inputField, { target: { value: 'capes' } });
        fireEvent.click(submitBtn);

        fireEvent.change(inputField, { target: { value: 'cable' } });
        fireEvent.click(submitBtn);

        fireEvent.change(inputField, { target: { value: 'cabin' } });
        fireEvent.click(submitBtn);

        fireEvent.change(inputField, { target: { value: 'capes' } });
        fireEvent.click(submitBtn);

        const guessContainers = screen.getAllByTestId('guess-container');

        expect(guessContainers.length).toBe(6);
        expect(screen.getByText('You lost! The word was CAIRN.')).toBeInTheDocument();
        expect(submitBtn).toBeDisabled();

        fireEvent.keyDown(inputField, { key: 'Enter' });
        const guessContainersAfterEnter = screen.getAllByTestId('guess-container');
        expect(guessContainersAfterEnter.length).toBe(6);
    });
});

describe('Wordle Win', () => {
    beforeEach(() => {
        render(<App />);
    });

    it('should disable submit button and display win message if word is guessed correctly', () => {
        const inputField = screen.getByPlaceholderText('Enter your guess...');
        const submitBtn = screen.getByText('Submit');

        fireEvent.change(inputField, { target: { value: 'cable' } });
        fireEvent.click(submitBtn);

        fireEvent.change(inputField, { target: { value: 'cairn' } });
        fireEvent.click(submitBtn);

        const guessContainers = screen.getAllByTestId('guess-container');
         const emptyContainers = screen.getAllByTestId('empty-container');

        expect(guessContainers.length).toBe(2);
        expect(emptyContainers.length).toBe(4);
        expect(screen.getByText('You win!')).toBeInTheDocument();
        expect(submitBtn).toBeDisabled();
    });
});