const input = document.getElementById('websiteInput');
const checkBtn = document.getElementById('checkBtn');
const message = document.getElementById('message');
const banScreen = document.getElementById('banScreen');
const bannedDomainEl = document.getElementById('bannedDomain');
const backBtn = document.getElementById('backBtn');
const mainPanel = document.getElementById('mainPanel');
const clickSound = document.getElementById('clickSound');

let websites = JSON.parse(localStorage.getItem('myWebsites')) || [];

/* 🔊 Sound klik untuk semua tombol */
function addClickSound() {
  document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      clickSound.currentTime = 0;
      clickSound.play();
    });
  });
}
addClickSound();

/* 🌐 Cek Website (offline simulasi) */
async function checkWebsiteExists(url) {
  return url.includes('.');
}

/* 🔎 Ambil hostname */
function extractHostname(url) {
  try {
    if (!url.match(/^[a-zA-Z]+:\/\//)) url = 'http://' + url;
    return new URL(url).hostname;
  } catch {
    return url.replace(/^https?:\/\//, '').split(/[/?#]/)[0];
  }
}

/* 🔘 Tombol CHECK WEB */
checkBtn.addEventListener('click', async () => {
  const raw = input.value.trim();
  if (!raw) return;
  message.innerHTML = `<div style="color:#00ffea">Checking website...</div>`;
  const exists = await checkWebsiteExists(raw);

  if (!exists) {
    message.innerHTML = `<div style="color:#ff4040;font-weight:700">Website Not Found ❌</div>`;
    return;
  }

  const hostname = extractHostname(raw);
  showFoundOptions(hostname);
});

/* 🧭 Tampilkan opsi */
function showFoundOptions(hostname) {
  message.innerHTML = `
    <div style="color:#00ffea;font-weight:bold;">Website Found ✅</div>
    <div class="option-btn">
      <button class="hide-btn" onclick="setStatus('${hostname}','HIDE')">HIDE WEBSITE</button>
      <button class="ban-btn" onclick="setStatus('${hostname}','BAN')">BAN WEBSITE</button>
      <button class="unhide-btn" onclick="setStatus('${hostname}','UNHIDE')">UNHIDE WEBSITE</button>
      <button class="unban-btn" onclick="setStatus('${hostname}','UNBAN')">UNBAN WEBSITE</button>
    </div>`;
  addClickSound();
}

/* 🚫 Set status */
function setStatus(host, status) {
  let site = websites.find(s => s.url === host);
  if (!site) {
    site = { url: host, status };
    websites.push(site);
  } else {
    site.status = status;
  }
  localStorage.setItem('myWebsites', JSON.stringify(websites));

  if (status === 'BAN') {
    showBanScreen(host);
  } else {
    let msg = "✅ DONE";
    if (status === 'HIDE') msg = "✅ DONE HIDE WEBSITE";
    if (status === 'UNBAN') msg = "✅ UNBAN SUCCESS";
    if (status === 'UNHIDE') msg = "✅ UNHIDE SUCCESS";
    message.innerHTML = `<div style="color:#00ffea; font-size:16px;">${msg}</div>`;
    setTimeout(() => message.innerHTML = '', 2000);
  }
}

/* 🔁 BAN SCREEN + BACK */
function showBanScreen(hostname) {
  bannedDomainEl.textContent = hostname;
  mainPanel.style.display = 'none';
  banScreen.style.display = 'flex';
}

backBtn.addEventListener('click', () => {
  banScreen.style.display = 'none';
  mainPanel.style.display = 'block';
  input.value = '';
  message.innerHTML = '';
});

/* 🌌 Animasi aurora + bintang */
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

let stars = Array.from({length: 120}, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  size: Math.random() * 1.8 + 0.4,
  speed: Math.random() * 0.5 + 0.1,
  alpha: Math.random() * 0.9 + 0.1
}));

function animateStars() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  for (let s of stars) {
    ctx.globalAlpha = s.alpha;
    ctx.beginPath();
    ctx.fillStyle = 'white';
    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    ctx.fill();
    s.y += s.speed;
    s.alpha += (Math.random() - 0.5) * 0.03;
    s.alpha = Math.max(0.1, Math.min(1, s.alpha));
    if (s.y > canvas.height + 10) {
      s.y = -10;
      s.x = Math.random() * canvas.width;
    }
  }
  requestAnimationFrame(animateStars);
}
animateStars();