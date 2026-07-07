const weddingDate = new Date('2027-06-12T00:00:00+02:00');

const passwordScreen = document.getElementById('passwordScreen');
const languageScreen = document.getElementById('languageScreen');
const contentScreen = document.getElementById('contentScreen');
const passwordInput = document.getElementById('passwordInput');
const enterBtn = document.getElementById('enterBtn');
const errorMsg = document.getElementById('errorMsg');
const toast = document.getElementById('toast');
const comingTitle = document.getElementById('comingTitle');

let currentLang = 'da';

const labels = {
  da: ['Om brylluppet', 'Program', 'Lokationer', 'Transport & parkering', 'Overnatning', 'Traditioner', 'Dresscode', 'Ønskeliste'],
  en: ['About the Wedding', 'Schedule', 'Locations', 'Transportation & Parking', 'Accommodation', 'Traditions', 'Dress Code', 'Gift Registry']
};

const copy = {
  da: {
    comingSoon: 'Kommer snart',
    incorrectPassword: 'Forkert kodeord',
    countdown: ['Dage', 'Timer', 'Minutter', 'Sekunder']
  },
  en: {
    comingSoon: 'Coming Soon',
    incorrectPassword: 'Incorrect password',
    countdown: ['Days', 'Hours', 'Minutes', 'Seconds']
  }
};

function showScreen(screen){
  [passwordScreen, languageScreen, contentScreen].forEach(s => s.classList.remove('active'));
  screen.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function checkPassword(){
  if(passwordInput.value.trim() === '2027'){
    errorMsg.textContent = '';
    showScreen(languageScreen);
  } else {
    errorMsg.textContent = copy[currentLang].incorrectPassword;
    passwordInput.value = '';
    passwordInput.focus();
  }
}

enterBtn.addEventListener('click', checkPassword);
passwordInput.addEventListener('keydown', e => {
  if(e.key === 'Enter') checkPassword();
});

document.querySelectorAll('.language-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    currentLang = btn.dataset.lang;
    document.documentElement.lang = currentLang === 'da' ? 'da' : 'en';
    document.getElementById('daContent').classList.toggle('hidden', currentLang !== 'da');
    document.getElementById('enContent').classList.toggle('hidden', currentLang !== 'en');
    updateLanguageLabels();
    renderCards();
    showScreen(contentScreen);
  });
});

function updateLanguageLabels(){
  const countdownLabels = copy[currentLang].countdown;
  document.getElementById('daysLabel').textContent = countdownLabels[0];
  document.getElementById('hoursLabel').textContent = countdownLabels[1];
  document.getElementById('minutesLabel').textContent = countdownLabels[2];
  document.getElementById('secondsLabel').textContent = countdownLabels[3];
  comingTitle.textContent = copy[currentLang].comingSoon;
  toast.textContent = copy[currentLang].comingSoon;
}

function renderCards(){
  const grid = document.getElementById('lockedGrid');
  grid.innerHTML = '';

  labels[currentLang].forEach(title => {
    const card = document.createElement('button');
    card.className = 'locked-card';
    card.type = 'button';
    card.innerHTML = `<span>${title}<small>${copy[currentLang].comingSoon}</small></span><span class="lock" aria-hidden="true">✦</span>`;
    card.addEventListener('click', showToast);
    grid.appendChild(card);
  });
}

function showToast(){
  toast.textContent = copy[currentLang].comingSoon;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1600);
}

function updateCountdown(){
  const now = new Date();
  const diff = Math.max(0, weddingDate - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = hours;
  document.getElementById('minutes').textContent = minutes;
  document.getElementById('seconds').textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);
