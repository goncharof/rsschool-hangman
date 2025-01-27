class HangmanGame {
  constructor() {
    this.allWords = [
      {
        word: 'RSSCHOOL',
        question: 'Which educational platform offers free Front-end and JavaScript courses?'
      },
      {
        word: 'LEARNING',
        question: 'The process of acquiring new knowledge and skills'
      },
      {
        word: 'JAVASCRIPT',
        question: 'The most popular programming language for web development'
      },
      {
        word: 'HANGMAN',
        question: 'A word-guessing game where incorrect guesses build a gallows'
      },
      {
        word: 'PROGRAMMING',
        question: 'The process of creating computer software using code'
      },
      {
        word: 'COMPUTER',
        question: 'An electronic device that processes data and follows instructions'
      },
      {
        word: 'WEB',
        question: 'A system of interconnected documents and resources, accessed via the Internet'
      },
      {
        word: 'DEVELOPMENT',
        question: 'The process of creating and maintaining software applications'
      }
    ];
    this.availableWords = [...this.allWords];
    this.currentWord = null;
    this.guessedLetters = new Set();
    this.remainingGuesses = 6;
    this.gameContainer = null;
    this.wordContainer = null;
    this.questionContainer = null;
    this.hangman = null;
    this.keyboardContainer = null;
    this.message = null;
    this.modal = null;
    this.init();
    this.addKeyboardListener();
  }

  getRandomWord() {
    // If all words have been used, reset the available words
    if (this.availableWords.length === 0) {
      this.availableWords = [...this.allWords];
      this.message.textContent = 'All words have been played! Starting a new round.';
    }

    // Get a random index from remaining words
    const randomIndex = Math.floor(Math.random() * this.availableWords.length);
    // Remove and return the word at that index
    const word = this.availableWords.splice(randomIndex, 1)[0];
    return word;
  }

  addKeyboardListener() {
    document.addEventListener('keydown', (event) => {
      const key = event.key.toUpperCase();
      if (/^[A-Z]$/.test(key)) {
        const button = Array.from(this.keyboardContainer.getElementsByTagName('button'))
          .find(btn => btn.textContent === key);
        
        if (button && !button.disabled) {
          this.handleGuess(key);
        }
      }
    });
  }

  init() {
    this.createGameContainer();
    this.createHangman();
    this.createQuestion();
    this.createWord();
    this.createKeyboard();
    this.createMessage();
    this.createModal();
    this.startNewGame();
  }

  createGameContainer() {
    this.gameContainer = document.createElement('div');
    this.gameContainer.className = 'game-container';
    document.body.appendChild(this.gameContainer);
  }

  createQuestion() {
    this.questionContainer = document.createElement('div');
    this.questionContainer.className = 'question-container';
    this.gameContainer.appendChild(this.questionContainer);
  }

  createModal() {
    this.modal = document.createElement('div');
    this.modal.className = 'modal';
    
    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content';
    
    const modalMessage = document.createElement('p');
    modalMessage.className = 'modal-message';
    modalContent.appendChild(modalMessage);
    
    const modalWord = document.createElement('p');
    modalWord.className = 'modal-word';
    modalContent.appendChild(modalWord);
    
    const playAgainButton = document.createElement('button');
    playAgainButton.textContent = 'Play Again';
    playAgainButton.className = 'play-again-button';
    playAgainButton.addEventListener('click', () => {
      this.hideModal();
      this.startNewGame();
    });
    modalContent.appendChild(playAgainButton);
    
    this.modal.appendChild(modalContent);
    document.body.appendChild(this.modal);
  }

  showModal(won) {
    const modalMessage = this.modal.querySelector('.modal-message');
    const modalWord = this.modal.querySelector('.modal-word');
    
    modalMessage.textContent = won ? 
      'Congratulations! You won!' : 
      'Game Over! Better luck next time!';
    
    modalWord.textContent = `The word was: ${this.currentWord.word}`;
    this.modal.classList.add('visible');
  }

  hideModal() {
    this.modal.classList.remove('visible');
  }

  createHangman() {
    this.hangman = document.createElement('div');
    this.hangman.className = 'hangman';

    // Create gallows
    const gallows = document.createElement('div');
    gallows.className = 'gallows';

    // Create body parts (initially hidden)
    const bodyParts = ['head', 'body', 'left-arm', 'right-arm', 'left-leg', 'right-leg'];
    bodyParts.forEach(part => {
      const bodyPart = document.createElement('div');
      bodyPart.className = `body-part ${part}`;
      gallows.appendChild(bodyPart);
    });

    this.hangman.appendChild(gallows);
    this.gameContainer.appendChild(this.hangman);

    // Create attempts counter
    const attemptsCounter = document.createElement('div');
    attemptsCounter.className = 'attempts-counter';
    attemptsCounter.textContent = `Remaining attempts: ${this.remainingGuesses}`;
    this.hangman.appendChild(attemptsCounter);
  }

  createWord() {
    this.wordContainer = document.createElement('div');
    this.wordContainer.className = 'word-container';
    this.gameContainer.appendChild(this.wordContainer);
  }

  createKeyboard() {
    this.keyboardContainer = document.createElement('div');
    this.keyboardContainer.className = 'keyboard';
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

    letters.forEach(letter => {
      const button = document.createElement('button');
      button.textContent = letter;
      button.className = 'keyboard-button';
      button.addEventListener('click', () => this.handleGuess(letter));
      this.keyboardContainer.appendChild(button);
    });

    this.gameContainer.appendChild(this.keyboardContainer);
  }

  createMessage() {
    this.message = document.createElement('div');
    this.message.className = 'message';
    this.gameContainer.appendChild(this.message);

    const newGameButton = document.createElement('button');
    newGameButton.textContent = 'New Game';
    newGameButton.className = 'new-game-button';
    newGameButton.addEventListener('click', () => this.startNewGame());
    this.gameContainer.appendChild(newGameButton);
  }

  startNewGame() {
    this.currentWord = this.getRandomWord();
    this.guessedLetters.clear();
    this.remainingGuesses = 6;
    this.update();
    this.message.textContent = '';

    // Update question
    this.questionContainer.textContent = this.currentWord.question;

    // Reset keyboard buttons
    const buttons = this.keyboardContainer.getElementsByTagName('button');
    Array.from(buttons).forEach(button => {
      button.disabled = false;
      button.classList.remove('correct', 'incorrect');
    });

    // Hide all body parts
    const bodyParts = document.querySelectorAll('.body-part');
    bodyParts.forEach(part => part.classList.remove('visible'));

    // Reset attempts counter
    const attemptsCounter = document.querySelector('.attempts-counter');
    attemptsCounter.textContent = `Remaining attempts: ${this.remainingGuesses}`;
  }

  update() {
    // Update word 
    this.wordContainer.innerHTML = this.currentWord.word
      .split('')
      .map(letter => `<span class="letter">${this.guessedLetters.has(letter) ? letter : '_'}</span>`)
      .join('');

    // Update attempts counter
    const attemptsCounter = document.querySelector('.attempts-counter');
    attemptsCounter.textContent = `Remaining attempts: ${this.remainingGuesses}`;
  }

  handleGuess(letter) {
    if (this.remainingGuesses <= 0) return;

    const button = Array.from(this.keyboardContainer.getElementsByTagName('button'))
      .find(btn => btn.textContent === letter);

    if (this.guessedLetters.has(letter)) return;

    this.guessedLetters.add(letter);
    button.disabled = true;

    if (this.currentWord.word.includes(letter)) {
      button.classList.add('correct');
      if (this.hasWon()) {
        this.showModal(true);
        this.disableAllButtons();
      }
    } else {
      button.classList.add('incorrect');
      this.remainingGuesses--;

      // Show next body part
      const bodyParts = document.querySelectorAll('.body-part');
      const partToShow = bodyParts[5 - this.remainingGuesses];
      if (partToShow) {
        partToShow.classList.add('visible');
      }

      if (this.remainingGuesses <= 0) {
        this.showModal(false);
        this.disableAllButtons();
      }
    }

    this.update();
  }

  hasWon() {
    return [...this.currentWord.word].every(letter => this.guessedLetters.has(letter));
  }

  disableAllButtons() {
    const buttons = this.keyboardContainer.getElementsByTagName('button');
    Array.from(buttons).forEach(button => button.disabled = true);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new HangmanGame();
});