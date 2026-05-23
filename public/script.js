// Comprehensive Vocabulary Database - Organized by Category & Difficulty
const vocabulary = {
  greetings: {
    icon: '👋',
    name: 'Greetings',
    beginner: [
      { id: 1, spanish: 'Hola', english: 'Hello' },
      { id: 2, spanish: 'Adiós', english: 'Goodbye' },
      { id: 3, spanish: 'Gracias', english: 'Thank you' },
      { id: 4, spanish: 'Por favor', english: 'Please' },
      { id: 5, spanish: 'Sí', english: 'Yes' },
      { id: 6, spanish: 'No', english: 'No' },
      { id: 7, spanish: 'Buenos días', english: 'Good morning' },
      { id: 8, spanish: 'Buenas noches', english: 'Good night' },
      { id: 9, spanish: 'Buenas tardes', english: 'Good afternoon' },
      { id: 10, spanish: '¿Cómo estás?', english: 'How are you?' }
    ],
    intermediate: [
      { id: 11, spanish: 'Me llamo', english: 'My name is' },
      { id: 12, spanish: 'Mucho gusto', english: 'Nice to meet you' },
      { id: 13, spanish: 'De nada', english: 'You\'re welcome' },
      { id: 14, spanish: 'Bienvenido', english: 'Welcome' },
      { id: 15, spanish: 'Hasta luego', english: 'See you later' },
      { id: 16, spanish: 'Hasta mañana', english: 'See you tomorrow' },
      { id: 17, spanish: 'Encantado', english: 'Charmed/Delighted' },
      { id: 18, spanish: '¿Qué tal?', english: 'What\'s up?' },
      { id: 19, spanish: 'Estoy bien', english: 'I\'m fine' },
      { id: 20, spanish: 'Disculpe', english: 'Excuse me' }
    ],
    advanced: [
      { id: 21, spanish: 'Es un placer', english: 'It\'s a pleasure' },
      { id: 22, spanish: 'A la próxima', english: 'Until next time' },
      { id: 23, spanish: '¿De dónde eres?', english: 'Where are you from?' },
      { id: 24, spanish: 'Siento mucho', english: 'I\'m very sorry' },
      { id: 25, spanish: 'No hay problema', english: 'No problem' },
      { id: 26, spanish: '¡Qué sorpresa!', english: 'What a surprise!' },
      { id: 27, spanish: 'Igualmente', english: 'Likewise' },
      { id: 28, spanish: 'Nos vemos', english: 'See you' },
      { id: 29, spanish: '¿Cómo va?', english: 'How\'s it going?' },
      { id: 30, spanish: 'Que te vaya bien', english: 'Hope it goes well for you' }
    ]
  },
  numbers: {
    icon: '🔢',
    name: 'Numbers',
    beginner: [
      { id: 31, spanish: 'Uno', english: 'One' },
      { id: 32, spanish: 'Dos', english: 'Two' },
      { id: 33, spanish: 'Tres', english: 'Three' },
      { id: 34, spanish: 'Cuatro', english: 'Four' },
      { id: 35, spanish: 'Cinco', english: 'Five' },
      { id: 36, spanish: 'Seis', english: 'Six' },
      { id: 37, spanish: 'Siete', english: 'Seven' },
      { id: 38, spanish: 'Ocho', english: 'Eight' },
      { id: 39, spanish: 'Nueve', english: 'Nine' },
      { id: 40, spanish: 'Diez', english: 'Ten' }
    ],
    intermediate: [
      { id: 41, spanish: 'Once', english: 'Eleven' },
      { id: 42, spanish: 'Doce', english: 'Twelve' },
      { id: 43, spanish: 'Trece', english: 'Thirteen' },
      { id: 44, spanish: 'Catorce', english: 'Fourteen' },
      { id: 45, spanish: 'Quince', english: 'Fifteen' },
      { id: 46, spanish: 'Veinte', english: 'Twenty' },
      { id: 47, spanish: 'Treinta', english: 'Thirty' },
      { id: 48, spanish: 'Cuarenta', english: 'Forty' },
      { id: 49, spanish: 'Cincuenta', english: 'Fifty' },
      { id: 50, spanish: 'Cien', english: 'One hundred' }
    ],
    advanced: [
      { id: 51, spanish: 'Doscientos', english: 'Two hundred' },
      { id: 52, spanish: 'Mil', english: 'One thousand' },
      { id: 53, spanish: 'Primero', english: 'First' },
      { id: 54, spanish: 'Segundo', english: 'Second' },
      { id: 55, spanish: 'Tercero', english: 'Third' },
      { id: 56, spanish: 'Cuarto', english: 'Fourth' },
      { id: 57, spanish: 'Quinto', english: 'Fifth' },
      { id: 58, spanish: 'Mitad', english: 'Half' },
      { id: 59, spanish: 'Doble', english: 'Double' },
      { id: 60, spanish: 'Cero', english: 'Zero' }
    ]
  },
  colors: {
    icon: '🎨',
    name: 'Colors',
    beginner: [
      { id: 61, spanish: 'Rojo', english: 'Red' },
      { id: 62, spanish: 'Azul', english: 'Blue' },
      { id: 63, spanish: 'Amarillo', english: 'Yellow' },
      { id: 64, spanish: 'Verde', english: 'Green' },
      { id: 65, spanish: 'Negro', english: 'Black' },
      { id: 66, spanish: 'Blanco', english: 'White' },
      { id: 67, spanish: 'Rosa', english: 'Pink' },
      { id: 68, spanish: 'Naranja', english: 'Orange' },
      { id: 69, spanish: 'Gris', english: 'Gray' },
      { id: 70, spanish: 'Marrón', english: 'Brown' }
    ],
    intermediate: [
      { id: 71, spanish: 'Morado', english: 'Purple' },
      { id: 72, spanish: 'Turquesa', english: 'Turquoise' },
      { id: 73, spanish: 'Beige', english: 'Beige' },
      { id: 74, spanish: 'Plateado', english: 'Silver' },
      { id: 75, spanish: 'Dorado', english: 'Gold' },
      { id: 76, spanish: 'Oscuro', english: 'Dark' },
      { id: 77, spanish: 'Claro', english: 'Light' },
      { id: 78, spanish: 'Brillante', english: 'Bright' },
      { id: 79, spanish: 'Opaco', english: 'Dull' },
      { id: 80, spanish: 'Teñido', english: 'Dyed' }
    ],
    advanced: [
      { id: 81, spanish: 'Bermellón', english: 'Vermillion' },
      { id: 82, spanish: 'Escarlata', english: 'Scarlet' },
      { id: 83, spanish: 'Azul marino', english: 'Navy blue' },
      { id: 84, spanish: 'Verde esmeralda', english: 'Emerald green' },
      { id: 85, spanish: 'Gris pizarra', english: 'Slate gray' },
      { id: 86, spanish: 'Crema', english: 'Cream' },
      { id: 87, spanish: 'Índigo', english: 'Indigo' },
      { id: 88, spanish: 'Violeta', english: 'Violet' },
      { id: 89, spanish: 'Oliváceo', english: 'Olive' },
      { id: 90, spanish: 'Ocre', english: 'Ochre' }
    ]
  },
  animals: {
    icon: '🐾',
    name: 'Animals',
    beginner: [
      { id: 91, spanish: 'Gato', english: 'Cat' },
      { id: 92, spanish: 'Perro', english: 'Dog' },
      { id: 93, spanish: 'Pajaro', english: 'Bird' },
      { id: 94, spanish: 'Pez', english: 'Fish' },
      { id: 95, spanish: 'Caballo', english: 'Horse' },
      { id: 96, spanish: 'Vaca', english: 'Cow' },
      { id: 97, spanish: 'Cerdo', english: 'Pig' },
      { id: 98, spanish: 'Oveja', english: 'Sheep' },
      { id: 99, spanish: 'Gallina', english: 'Chicken' },
      { id: 100, spanish: 'Conejo', english: 'Rabbit' }
    ],
    intermediate: [
      { id: 101, spanish: 'León', english: 'Lion' },
      { id: 102, spanish: 'Tigre', english: 'Tiger' },
      { id: 103, spanish: 'Oso', english: 'Bear' },
      { id: 104, spanish: 'Lobo', english: 'Wolf' },
      { id: 105, spanish: 'Zorro', english: 'Fox' },
      { id: 106, spanish: 'Elefante', english: 'Elephant' },
      { id: 107, spanish: 'Jirafa', english: 'Giraffe' },
      { id: 108, spanish: 'Mono', english: 'Monkey' },
      { id: 109, spanish: 'Cocodrilo', english: 'Crocodile' },
      { id: 110, spanish: 'Serpiente', english: 'Snake' }
    ],
    advanced: [
      { id: 111, spanish: 'Pingüino', english: 'Penguin' },
      { id: 112, spanish: 'Águila', english: 'Eagle' },
      { id: 113, spanish: 'Murciélago', english: 'Bat' },
      { id: 114, spanish: 'Tortuga', english: 'Turtle' },
      { id: 115, spanish: 'Delfín', english: 'Dolphin' },
      { id: 116, spanish: 'Ballena', english: 'Whale' },
      { id: 117, spanish: 'Caballito de mar', english: 'Seahorse' },
      { id: 118, spanish: 'Medusa', english: 'Jellyfish' },
      { id: 119, spanish: 'Alce', english: 'Moose' },
      { id: 120, spanish: 'Canguro', english: 'Kangaroo' }
    ]
  },
  food: {
    icon: '🍽️',
    name: 'Food',
    beginner: [
      { id: 121, spanish: 'Comida', english: 'Food' },
      { id: 122, spanish: 'Pan', english: 'Bread' },
      { id: 123, spanish: 'Queso', english: 'Cheese' },
      { id: 124, spanish: 'Leche', english: 'Milk' },
      { id: 125, spanish: 'Huevo', english: 'Egg' },
      { id: 126, spanish: 'Carne', english: 'Meat' },
      { id: 127, spanish: 'Pollo', english: 'Chicken' },
      { id: 128, spanish: 'Pescado', english: 'Fish' },
      { id: 129, spanish: 'Sopa', english: 'Soup' },
      { id: 130, spanish: 'Agua', english: 'Water' }
    ],
    intermediate: [
      { id: 131, spanish: 'Manzana', english: 'Apple' },
      { id: 132, spanish: 'Plátano', english: 'Banana' },
      { id: 133, spanish: 'Naranja', english: 'Orange' },
      { id: 134, spanish: 'Fresas', english: 'Strawberries' },
      { id: 135, spanish: 'Lechuga', english: 'Lettuce' },
      { id: 136, spanish: 'Tomate', english: 'Tomato' },
      { id: 137, spanish: 'Papa', english: 'Potato' },
      { id: 138, spanish: 'Arroz', english: 'Rice' },
      { id: 139, spanish: 'Pasta', english: 'Pasta' },
      { id: 140, spanish: 'Aceite', english: 'Oil' }
    ],
    advanced: [
      { id: 141, spanish: 'Camarones', english: 'Shrimp' },
      { id: 142, spanish: 'Langosta', english: 'Lobster' },
      { id: 143, spanish: 'Ostras', english: 'Oysters' },
      { id: 144, spanish: 'Tofú', english: 'Tofu' },
      { id: 145, spanish: 'Lentejas', english: 'Lentils' },
      { id: 146, spanish: 'Champiñones', english: 'Mushrooms' },
      { id: 147, spanish: 'Espárragos', english: 'Asparagus' },
      { id: 148, spanish: 'Remolacha', english: 'Beet' },
      { id: 149, spanish: 'Brócoli', english: 'Broccoli' },
      { id: 150, spanish: 'Aguacate', english: 'Avocado' }
    ]
  },
  verbs: {
    icon: '⚡',
    name: 'Common Verbs',
    beginner: [
      { id: 151, spanish: 'Ir', english: 'To go' },
      { id: 152, spanish: 'Venir', english: 'To come' },
      { id: 153, spanish: 'Hablar', english: 'To speak' },
      { id: 154, spanish: 'Escuchar', english: 'To listen' },
      { id: 155, spanish: 'Ver', english: 'To see' },
      { id: 156, spanish: 'Mirar', english: 'To look' },
      { id: 157, spanish: 'Comer', english: 'To eat' },
      { id: 158, spanish: 'Beber', english: 'To drink' },
      { id: 159, spanish: 'Dormir', english: 'To sleep' },
      { id: 160, spanish: 'Correr', english: 'To run' }
    ],
    intermediate: [
      { id: 161, spanish: 'Caminar', english: 'To walk' },
      { id: 162, spanish: 'Saltar', english: 'To jump' },
      { id: 163, spanish: 'Nadar', english: 'To swim' },
      { id: 164, spanish: 'Escribir', english: 'To write' },
      { id: 165, spanish: 'Leer', english: 'To read' },
      { id: 166, spanish: 'Cantar', english: 'To sing' },
      { id: 167, spanish: 'Bailar', english: 'To dance' },
      { id: 168, spanish: 'Jugar', english: 'To play' },
      { id: 169, spanish: 'Trabajar', english: 'To work' },
      { id: 170, spanish: 'Estudiar', english: 'To study' }
    ],
    advanced: [
      { id: 171, spanish: 'Pensar', english: 'To think' },
      { id: 172, spanish: 'Entender', english: 'To understand' },
      { id: 173, spanish: 'Aprender', english: 'To learn' },
      { id: 174, spanish: 'Enseñar', english: 'To teach' },
      { id: 175, spanish: 'Comenzar', english: 'To begin' },
      { id: 176, spanish: 'Terminar', english: 'To finish' },
      { id: 177, spanish: 'Encontrar', english: 'To find' },
      { id: 178, spanish: 'Perder', english: 'To lose' },
      { id: 179, spanish: 'Ganar', english: 'To win' },
      { id: 180, spanish: 'Intentar', english: 'To try' }
    ]
  }
};

// App State
let appState = {
  currentScreen: 'home',
  selectedCategory: null,
  selectedDifficulty: null,
  studyMode: null, // 'flashcard' or 'quiz'
  currentCardIndex: 0,
  cardOrder: [],
  cards: [],
  progress: JSON.parse(localStorage.getItem('spanishProgress')) || {},
  quizAnswers: [],
  quizScore: 0,
  isFlipped: false
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  loadProgress();
  updateHomeStats();
  renderCategories();

  // Setup flip card click handler
  const flipCard = document.getElementById('flipCard');
  if (flipCard) {
    flipCard.addEventListener('click', toggleFlip);
  }
});

// SCREEN NAVIGATION
function showScreen(screenName) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenName).classList.add('active');
  appState.currentScreen = screenName;
}

function goToHome() {
  appState.currentCardIndex = 0;
  appState.isFlipped = false;
  showScreen('homeScreen');
}

function goToCategories() {
  showScreen('categoryScreen');
}

function goToDifficulty() {
  showScreen('difficultyScreen');
}

function goToMode() {
  showScreen('modeScreen');
}

function selectCategory(category) {
  appState.selectedCategory = category;
  document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
  event.target.closest('.category-card').classList.add('active');
  updateCategoryStats();
  showScreen('difficultyScreen');
  document.getElementById('difficultyTitle').textContent = `${vocabulary[category].name} - Select Difficulty`;
}

function selectDifficulty(difficulty) {
  appState.selectedDifficulty = difficulty;
  appState.cards = vocabulary[appState.selectedCategory][difficulty];
  appState.cardOrder = Array.from({ length: appState.cards.length }, (_, i) => i);
  showScreen('modeScreen');
}

function startFlashcards() {
  appState.studyMode = 'flashcard';
  appState.currentCardIndex = 0;
  appState.quizAnswers = [];
  loadFlashcard();
  showScreen('flashcardScreen');
  updateFlashcardTitle();
}

function startQuiz() {
  appState.studyMode = 'quiz';
  appState.currentCardIndex = 0;
  appState.quizAnswers = [];
  appState.quizScore = 0;
  shuffleQuizCards();
  loadQuizQuestion();
  showScreen('quizScreen');
}

// FLASHCARD MODE
function loadFlashcard() {
  const cardIndex = appState.cardOrder[appState.currentCardIndex];
  const card = appState.cards[cardIndex];

  document.getElementById('spanishWord').textContent = card.spanish;
  document.getElementById('englishWord').textContent = card.english;
  document.getElementById('cardCounter').textContent = `Card ${appState.currentCardIndex + 1} of ${appState.cards.length}`;

  // Reset flip state
  appState.isFlipped = false;
  const flipCard = document.getElementById('flipCard');
  flipCard.classList.remove('flipped');
  document.getElementById('flipCardInner').style.transform = '';
  document.getElementById('markButtons').style.display = 'none';
  document.getElementById('flipHint').style.display = 'block';

  document.getElementById('prevBtn').disabled = appState.currentCardIndex === 0;
  document.getElementById('nextBtn').disabled = appState.currentCardIndex === appState.cards.length - 1;

  updateFlashcardStats();
}

function toggleFlip() {
  appState.isFlipped = !appState.isFlipped;
  const flipCard = document.getElementById('flipCard');

  if (appState.isFlipped) {
    flipCard.classList.add('flipped');
    document.getElementById('flipHint').style.display = 'none';
    document.getElementById('markButtons').style.display = 'flex';
  } else {
    flipCard.classList.remove('flipped');
    document.getElementById('flipHint').style.display = 'block';
    document.getElementById('markButtons').style.display = 'none';
  }
}

function markFlashcard(isLearned) {
  const card = appState.cards[appState.cardOrder[appState.currentCardIndex]];
  appState.progress[card.id] = isLearned;
  localStorage.setItem('spanishProgress', JSON.stringify(appState.progress));
  updateFlashcardStats();
  nextFlashcard();
}

function nextFlashcard() {
  if (appState.currentCardIndex < appState.cards.length - 1) {
    appState.currentCardIndex++;
    loadFlashcard();
  }
}

function prevFlashcard() {
  if (appState.currentCardIndex > 0) {
    appState.currentCardIndex--;
    loadFlashcard();
  }
}

function shuffleFlashcards() {
  for (let i = appState.cardOrder.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [appState.cardOrder[i], appState.cardOrder[j]] = [appState.cardOrder[j], appState.cardOrder[i]];
  }
  appState.currentCardIndex = 0;
  loadFlashcard();
}

function updateFlashcardStats() {
  const learned = appState.cards.filter(c => appState.progress[c.id] === true).length;
  const practice = appState.cards.filter(c => appState.progress[c.id] === false).length;
  const percent = Math.round((learned / appState.cards.length) * 100);

  document.getElementById('learnedCount').textContent = learned;
  document.getElementById('needPracticeCount').textContent = practice;
  document.getElementById('progressPercent').textContent = percent + '%';
  document.getElementById('progressBar').style.width = percent + '%';
}

function updateFlashcardTitle() {
  const category = appState.selectedCategory;
  const difficulty = appState.selectedDifficulty.charAt(0).toUpperCase() + appState.selectedDifficulty.slice(1);
  document.getElementById('flashcardTitle').textContent = `${vocabulary[category].name} (${difficulty})`;
}


// QUIZ MODE
function loadQuizQuestion() {
  const cardIndex = appState.cardOrder[appState.currentCardIndex];
  const correctCard = appState.cards[cardIndex];

  document.getElementById('quizSpanishWord').textContent = correctCard.spanish;
  document.getElementById('quizProgress').textContent = appState.currentCardIndex + 1;
  document.getElementById('quizTotal').textContent = appState.cards.length;
  document.getElementById('quizTotal2').textContent = appState.cards.length;
  document.getElementById('quizScore').textContent = appState.quizScore;
  document.getElementById('quizProgressFill').style.width = ((appState.currentCardIndex + 1) / appState.cards.length) * 100 + '%';

  // Generate 4 random options
  const options = [correctCard];
  while (options.length < 4) {
    const random = appState.cards[Math.floor(Math.random() * appState.cards.length)];
    if (!options.find(o => o.id === random.id)) {
      options.push(random);
    }
  }

  // Shuffle options
  options.sort(() => Math.random() - 0.5);

  const optionsContainer = document.getElementById('quizOptions');
  optionsContainer.innerHTML = '';

  options.forEach((option, index) => {
    const button = document.createElement('button');
    button.className = 'quiz-option';
    button.textContent = option.english;
    button.onclick = () => selectQuizOption(button, option, correctCard);
    optionsContainer.appendChild(button);
  });

  document.getElementById('nextQuizBtn').style.display = 'none';
}

function selectQuizOption(button, selectedOption, correctOption) {
  document.querySelectorAll('.quiz-option').forEach(b => b.onclick = null);

  const isCorrect = selectedOption.id === correctOption.id;

  if (isCorrect) {
    button.classList.add('correct');
    appState.quizScore++;
    appState.quizAnswers.push(true);
  } else {
    button.classList.add('incorrect');
    document.querySelectorAll('.quiz-option').forEach(b => {
      if (b.textContent === correctOption.english) {
        b.classList.add('correct');
      }
    });
    appState.quizAnswers.push(false);
  }

  document.getElementById('quizScore').textContent = appState.quizScore;
  document.getElementById('nextQuizBtn').style.display = 'block';
}

function nextQuestion() {
  if (appState.currentCardIndex < appState.cards.length - 1) {
    appState.currentCardIndex++;
    loadQuizQuestion();
  } else {
    showQuizResults();
  }
}

function shuffleQuizCards() {
  appState.cardOrder = Array.from({ length: appState.cards.length }, (_, i) => i);
  for (let i = appState.cardOrder.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [appState.cardOrder[i], appState.cardOrder[j]] = [appState.cardOrder[j], appState.cardOrder[i]];
  }
}

function showQuizResults() {
  const correct = appState.quizAnswers.filter(a => a === true).length;
  const total = appState.quizAnswers.length;
  const accuracy = Math.round((correct / total) * 100);

  let message = 'Amazing! 🌟';
  if (accuracy < 50) message = 'Keep practicing! 💪';
  else if (accuracy < 75) message = 'Good effort! 👍';
  else if (accuracy < 90) message = 'Great job! 🎉';

  document.getElementById('finalScore').textContent = correct;
  document.getElementById('finalTotal').textContent = total;
  document.getElementById('correctCount').textContent = correct;
  document.getElementById('incorrectCount').textContent = total - correct;
  document.getElementById('accuracy').textContent = accuracy + '%';
  document.getElementById('resultsMessage').textContent = message;

  showScreen('resultsScreen');
}

// CATEGORY MANAGEMENT
function renderCategories() {
  const grid = document.getElementById('categoryGrid');
  grid.innerHTML = '';

  Object.entries(vocabulary).forEach(([key, data]) => {
    const card = document.createElement('div');
    card.className = 'category-card';
    card.innerHTML = `
      <div class="category-icon">${data.icon}</div>
      <h3>${data.name}</h3>
      <div class="category-progress">${getProgressForCategory(key)}</div>
    `;
    card.onclick = () => selectCategory(key);
    grid.appendChild(card);
  });
}

function getProgressForCategory(category) {
  let total = 0;
  let learned = 0;

  Object.values(vocabulary[category]).forEach(level => {
    if (Array.isArray(level)) {
      level.forEach(card => {
        total++;
        if (appState.progress[card.id] === true) learned++;
      });
    }
  });

  return `${learned}/${total} learned`;
}

function updateCategoryStats() {
  const category = appState.selectedCategory;
  const stats = getProgressForCategory(category);
  document.getElementById('categoryStats').textContent = `${vocabulary[category].name}: ${stats}`;
}

// STATS & HOME
function updateHomeStats() {
  let totalLearned = 0;
  Object.values(appState.progress).forEach(v => {
    if (v === true) totalLearned++;
  });

  document.getElementById('totalLearned').textContent = totalLearned;
  document.getElementById('streak').textContent = getTodayStreak();
  document.getElementById('quizzesToday').textContent = getQuizzesToday();
}

function getTodayStreak() {
  // Simplified - returns a number based on progress
  const learned = Object.values(appState.progress).filter(v => v === true).length;
  return Math.floor(learned / 10);
}

function getQuizzesToday() {
  return localStorage.getItem('quizzesToday') || 0;
}

function loadProgress() {
  appState.progress = JSON.parse(localStorage.getItem('spanishProgress')) || {};
}

function showStats() {
  alert('Statistics:\n\nTotal Words Learned: ' + Object.values(appState.progress).filter(v => v === true).length);
}
