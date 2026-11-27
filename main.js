// ===== Завдання 1: Таймер інтервалу =====
const task1StartBtn = document.getElementById('task1-start');
const task1Output = document.getElementById('task1-output');
let task1IntervalId = null;

task1StartBtn.addEventListener('click', () => {
  if (task1IntervalId !== null) {
    clearInterval(task1IntervalId);
  }

  task1Output.innerHTML = '';
  let count = 0;

  task1IntervalId = setInterval(() => {
    count += 1;
    const text = `Повідомлення №${count}`;
    console.log(text);

    const li = document.createElement('li');
    li.textContent = text;
    task1Output.appendChild(li);

    if (count >= 5) {
      clearInterval(task1IntervalId);
      task1IntervalId = null;

      const doneLi = document.createElement('li');
      doneLi.textContent = 'Інтервал зупинено після 5 повідомлень.';
      task1Output.appendChild(doneLi);
      console.log('Інтервал зупинено.');
    }
  }, 1000);
});

// ===== Завдання 2: Анімація елементів =====
const task2ToggleBtn = document.getElementById('task2-toggle');
const animEl1 = document.getElementById('anim-el-1');
const animEl2 = document.getElementById('anim-el-2');
const animEl3 = document.getElementById('anim-el-3');

let animIntervalId = null;
let step = 0;
const colors = ['red', 'blue', 'green', 'purple', 'orange'];

task2ToggleBtn.addEventListener('click', () => {
  if (animIntervalId !== null) {
    clearInterval(animIntervalId);
    animIntervalId = null;
    task2ToggleBtn.textContent = 'Запустити анімацію';
    return;
  }

  task2ToggleBtn.textContent = 'Зупинити анімацію';
  animIntervalId = setInterval(() => {
    step += 1;

    // Зміна розміру
    const fontSize = 16 + (step % 5) * 4;
    animEl1.style.fontSize = `${fontSize}px`;

    // Зміна положення
    const offset = (step % 6) * 20;
    animEl2.style.marginLeft = `${offset}px`;

    // Зміна кольору
    animEl3.style.color = colors[step % colors.length];
  }, 500);
});

// ===== Завдання 3: Інтерактивна гра =====
const gameTimeEl = document.getElementById('game-time');
const gameScoreEl = document.getElementById('game-score');
const gameClicksEl = document.getElementById('game-clicks');
const gameStatusEl = document.getElementById('game-status');
const gameStartBtn = document.getElementById('game-start');
const targetButtons = Array.from(document.querySelectorAll('.game-target'));

let gameTimerId = null;
let timeLeft = 10;
let score = 0;
let clicks = 0;
let activeTargetIndex = -1;
let isGameRunning = false;

function pickRandomTarget() {
  activeTargetIndex = Math.floor(Math.random() * targetButtons.length);
  targetButtons.forEach((btn, index) => {
    btn.textContent = index === activeTargetIndex ? '[НАТИСНИ!]' : `Ціль ${index + 1}`;
  });
}

function stopGame() {
  clearInterval(gameTimerId);
  gameTimerId = null;
  isGameRunning = false;
  activeTargetIndex = -1;

  targetButtons.forEach((btn, index) => {
    btn.disabled = true;
    btn.textContent = `Ціль ${index + 1}`;
  });

  gameStartBtn.disabled = false;
  gameStatusEl.textContent = `Гру завершено! Очки: ${score}, всього натисків: ${clicks}.`;
}

targetButtons.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    if (!isGameRunning) return;

    clicks += 1;
    gameClicksEl.textContent = clicks;

    if (index === activeTargetIndex) {
      score += 1;
      gameScoreEl.textContent = score;
      pickRandomTarget();
    }
  });
});

gameStartBtn.addEventListener('click', () => {
  timeLeft = 10;
  score = 0;
  clicks = 0;
  isGameRunning = true;

  gameTimeEl.textContent = timeLeft;
  gameScoreEl.textContent = score;
  gameClicksEl.textContent = clicks;
  gameStatusEl.textContent = 'Гра триває!';
  gameStartBtn.disabled = true;

  targetButtons.forEach((btn) => {
    btn.disabled = false;
  });
  pickRandomTarget();

  gameTimerId = setInterval(() => {
    timeLeft -= 1;
    gameTimeEl.textContent = timeLeft;

    if (timeLeft <= 0) {
      stopGame();
    } else {
      pickRandomTarget();
    }
  }, 1000);
});

// ===== Завдання 4: Контроль часу =====
const task4Input = document.getElementById('task4-seconds');
const task4StartBtn = document.getElementById('task4-start');
const task4Output = document.getElementById('task4-output');
let task4TimeoutId = null;

function startCustomTimer() {
  const seconds = Number(task4Input.value);

  if (!Number.isFinite(seconds) || seconds <= 0) {
    task4Output.textContent = 'Введіть коректну кількість секунд (більше 0).';
    return;
  }

  if (task4TimeoutId !== null) {
    clearTimeout(task4TimeoutId);
  }

  task4Output.textContent = `Таймер встановлено на ${seconds} сек...`;

  task4TimeoutId = setTimeout(() => {
    const message = `Час вийшов! Минуло ${seconds} сек.`;
    task4Output.textContent = message;
    console.log(message);
    task4TimeoutId = null;
  }, seconds * 1000);
}

task4StartBtn.addEventListener('click', startCustomTimer);
task4Input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    startCustomTimer();
  }
});
