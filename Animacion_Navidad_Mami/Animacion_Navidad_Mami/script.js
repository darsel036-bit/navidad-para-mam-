// Estrellitas del cielo
const stars = document.getElementById('stars');
for (let i = 0; i < 65; i++) {
  const star = document.createElement('span');
  star.className = 'star';
  star.textContent = Math.random() > 0.5 ? '✦' : '·';
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.fontSize = `${8 + Math.random() * 13}px`;
  star.style.animationDelay = `${Math.random() * 3}s`;
  stars.appendChild(star);
}

// Nieve suave
const snow = document.getElementById('snow');
for (let i = 0; i < 32; i++) {
  const flake = document.createElement('span');
  flake.className = 'snowflake';
  flake.textContent = Math.random() > 0.5 ? '❄' : '✧';
  flake.style.left = `${Math.random() * 100}%`;
  flake.style.fontSize = `${8 + Math.random() * 12}px`;
  flake.style.animationDuration = `${7 + Math.random() * 10}s`;
  flake.style.animationDelay = `${Math.random() * -15}s`;
  snow.appendChild(flake);
}

// Mensaje sorpresa
const button = document.getElementById('surpriseBtn');
const surprise = document.getElementById('surprise');
button.addEventListener('click', () => {
  surprise.classList.toggle('show');
  button.textContent = surprise.classList.contains('show')
    ? '💗 Una sorpresa más para ti'
    : '✨ Toca aquí para una sorpresa ✨';
});
