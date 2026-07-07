const weddingDate = new Date('2027-06-12T00:00:00+02:00');
const passwordScreen = document.getElementById('passwordScreen');
const languageScreen = document.getElementById('languageScreen');
const contentScreen = document.getElementById('contentScreen');
const passwordInput = document.getElementById('passwordInput');
const enterBtn = document.getElementById('enterBtn');
const errorMsg = document.getElementById('errorMsg');
const toast = document.getElementById('toast');
let currentLang = 'da';

const labels = {
  da: ['Om brylluppet','Program','Lokationer','Transport & parkering','Overnatning','Traditioner','Dresscode','Ønskeliste','Svar udbedes (SU)','Ofte stillede spørgsmål'],
  en: ['About the Wedding','Schedule','Locations','Transportation & Parking','Accommodation','Traditions','Dress Code','Gift Registry','RSVP','Frequently Asked Questions']
};

function showScreen(screen){
  [passwordScreen, languageScreen, contentScreen].forEach(s => s.classList.remove('active'));
  screen.classList.add('active');
  window.scrollTo({top:0, behavior:'smooth'});
}

function checkPassword(){
  if(passwordInput.value.trim() === '2027'){
    errorMsg.textContent = '';
    showScreen(languageScreen);
  } else {
    errorMsg.textContent = 'Incorrect password';
    passwordInput.value = '';
    passwordInput.focus();
  }
}

enterBtn.addEventListener('click', checkPassword);
passwordInput.addEventListener('keydown', e => { if(e.key === 'Enter') checkPassword(); });

document.querySelectorAll('.language-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    currentLang = btn.dataset.lang;
    document.getElementById('daContent').classList.toggle('hidden', currentLang !== 'da');
    document.getElementById('enContent').classList.toggle('hidden', currentLang !== 'en');
    renderCards();
    showScreen(contentScreen);
  });
});

function renderCards(){
  const grid = document.getElementById('lockedGrid');
  grid.innerHTML = '';
  labels[currentLang].forEach(title => {
    const card = document.createElement('button');
    card.className = 'locked-card';
    card.innerHTML = `<span>${title}<small>Coming Soon</small></span><span class="lock">🔒</span>`;
    card.addEventListener('click', showToast);
    grid.appendChild(card);
  });
}

function showToast(){
  toast.textContent = 'Coming Soon';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1600);
}

function updateCountdown(){
  const now = new Date();
  const diff = Math.max(0, weddingDate - now);
  const days = Math.floor(diff / (1000*60*60*24));
  const hours = Math.floor((diff / (1000*60*60)) % 24);
  const minutes = Math.floor((diff / (1000*60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = hours;
  document.getElementById('minutes').textContent = minutes;
  document.getElementById('seconds').textContent = seconds;
}
updateCountdown();
setInterval(updateCountdown, 1000);
