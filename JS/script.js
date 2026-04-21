const hoursEl   = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const ampmEl    = document.getElementById('ampm');
const greetingEl = document.getElementById('greeting');
const dateEl    = document.getElementById('date');

const pad = (n) => String(n).padStart(2, '0');

const DAYS   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

function getGreeting(h) {
    if (h >= 5  && h < 12) return 'Good Morning ☀️';
    if (h >= 12 && h < 17) return 'Good Afternoon 🌤️';
    if (h >= 17 && h < 21) return 'Good Evening 🌆';
    return 'Good Night 🌙';
}

function updateClock() {
    const now  = new Date();
    let   h    = now.getHours();
    const m    = now.getMinutes();
    const s    = now.getSeconds();
    const ampm = h >= 12 ? 'PM' : 'AM';

    h = h % 12 || 12;

    hoursEl.textContent   = pad(h);
    minutesEl.textContent = pad(m);
    secondsEl.textContent = pad(s);
    ampmEl.textContent    = ampm;
    greetingEl.textContent = getGreeting(now.getHours());

    const day   = DAYS[now.getDay()];
    const month = MONTHS[now.getMonth()];
    dateEl.textContent = `${day}, ${month} ${now.getDate()}, ${now.getFullYear()}`;
}

updateClock();
setInterval(updateClock, 1000);

const themeBtn  = document.getElementById('theme-toggle');
const moonIcon  = themeBtn.querySelector('.bi-moon-fill');
const sunIcon   = themeBtn.querySelector('.bi-brightness-high-fill');

const savedTheme = localStorage.getItem('clockTheme');

if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
}

function syncIcons() {
    const isDark = document.body.classList.contains('dark-mode');
    moonIcon.style.display = isDark ? 'none'         : 'inline-block';
    sunIcon.style.display  = isDark ? 'inline-block' : 'none';
}

syncIcons();

themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('clockTheme', isDark ? 'dark' : 'light');
    syncIcons();
});