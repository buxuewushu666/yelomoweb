// ===== yelomoweb - 小黄毛星球 全局脚本 =====

// ===== 夜间模式 =====
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const isDark = current === 'dark';
  const newTheme = isDark ? 'light' : 'dark';

  showThemePopup(newTheme === 'dark');

  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('yelomoweb-theme', newTheme);
}

function showThemePopup(isToDark) {
  const overlay = document.getElementById('popupOverlay');
  const popup = document.getElementById('themePopup');
  const icon = document.getElementById('popupIcon');
  const msg = document.getElementById('popupMsg');

  if (isToDark) {
    icon.textContent = '🌙';
    msg.textContent = '天黑啦～ 小黄毛要睡觉啦！';
  } else {
    icon.textContent = '☀️';
    msg.textContent = '天亮啦～ 小黄毛醒啦！';
  }

  overlay.classList.add('show');
  popup.classList.add('show');
}

function closePopup() {
  document.getElementById('popupOverlay').classList.remove('show');
  document.getElementById('themePopup').classList.remove('show');
}

// ===== 背景音乐（完全本地，无需网络） =====
let bgm = null;
let isPlaying = false;

function toggleBGM() {
  const btn = document.getElementById('bgmBtn');
  if (!bgm) {
    bgm = new Audio('audio/bgm.wav');
    bgm.loop = true;
    bgm.volume = 0.2;
    bgm.addEventListener('error', function() {
      if (btn) btn.textContent = '🎵 无';
    });
  }

  if (isPlaying) {
    bgm.pause();
    btn.textContent = '🔇 音乐';
    isPlaying = false;
  } else {
    bgm.play().catch(function() {
      if (btn) btn.textContent = '🎵 点';
    });
    btn.textContent = '🔊 音乐';
    isPlaying = true;
  }
}

// ===== 留言板 =====
const funnyReplies = [
  '哈哈你说得对！小黄毛给你点赞 👍',
  '呜呼～ 你说的话已经存入小黄毛星球档案馆啦！📚',
  '说得太好了，我宣布你是今天的星球之星！⭐',
  '咦？这个留言好像有魔法诶～ ✨',
  '收到收到！小黄毛正在飞速赶来回复中 🚀',
  '你猜怎么着？我也这么想的！🤝',
  '这条留言已经获得了「小黄毛认证」🏆',
  '哼哼，有意思！继续说，我听着呢 🐱',
  '哇！你的留言在小黄毛星球闪闪发光呢 💫',
  '已读～ 但是我要假装高冷三秒钟 🤨',
  '小黄毛表示很满意，并扔了一条小鱼干 🐟',
  '这条留言值得一个烟花庆祝 🎆'
];

const randomQuestions = [
  '今天你开心吗？😊',
  '今天吃了什么好东西？🍜',
  '你最喜欢的季节是哪个？🌸',
  '如果变成小动物，你想变成什么？🐱',
  '今天有没有发生什么有趣的事？🎉',
  '你觉得自己是猫派还是狗派？🐶',
  '最想去的地方是哪里？✈️',
  '今天给自己的心情打几分？🌟'
];

function submitMessage() {
  const name = document.getElementById('guestName').value.trim();
  const msg = document.getElementById('guestMsg').value.trim();

  if (!name || !msg) {
    alert('请填写名字和留言内容哦～ 😤');
    return;
  }

  const reply = funnyReplies[Math.floor(Math.random() * funnyReplies.length)];
  const now = new Date();
  const time = now.getFullYear() + '-' +
    String(now.getMonth()+1).padStart(2,'0') + '-' +
    String(now.getDate()).padStart(2,'0') + ' ' +
    String(now.getHours()).padStart(2,'0') + ':' +
    String(now.getMinutes()).padStart(2,'0');

  const container = document.getElementById('messagesContainer');

  const div = document.createElement('div');
  div.className = 'message-item';
  div.innerHTML = `
    <div class="name">${escapeHtml(name)}</div>
    <div class="time">${time}</div>
    <p>${escapeHtml(msg)}</p>
    <div class="reply">💬 小黄毛回复：${escapeHtml(reply)}</div>
  `;

  container.insertBefore(div, container.firstChild);

  document.getElementById('guestName').value = '';
  document.getElementById('guestMsg').value = '';

  const msgs = JSON.parse(localStorage.getItem('yelomoweb-messages') || '[]');
  msgs.unshift({ name, msg, reply, time });
  if (msgs.length > 50) msgs.length = 50;
  localStorage.setItem('yelomoweb-messages', JSON.stringify(msgs));
}

function loadMessages() {
  const container = document.getElementById('messagesContainer');
  if (!container) return;
  const msgs = JSON.parse(localStorage.getItem('yelomoweb-messages') || '[]');
  msgs.forEach(m => {
    const div = document.createElement('div');
    div.className = 'message-item';
    div.innerHTML = `
      <div class="name">${escapeHtml(m.name)}</div>
      <div class="time">${m.time}</div>
      <p>${escapeHtml(m.msg)}</p>
      <div class="reply">💬 小黄毛回复：${escapeHtml(m.reply)}</div>
    `;
    container.appendChild(div);
  });
}

function setRandomQuestion() {
  const el = document.getElementById('randomQuestion');
  if (!el) return;
  const q = randomQuestions[Math.floor(Math.random() * randomQuestions.length)];
  el.textContent = '❓ 今日随机提问：' + q;
}

function escapeHtml(text) {
  const d = document.createElement('div');
  d.textContent = text;
  return d.innerHTML;
}

// ===== 音乐播放器（周杰伦 - 晴天）=====
let qingtianSynth = null;

function toggleSong() {
  const player = document.getElementById('songPlayer');
  const btn = document.getElementById('playBtn');
  if (!player.dataset.initialized) {
    player.dataset.initialized = 'true';
    player.src = 'yp/周杰伦-晴天.mp3';
    player.load();
  }
  if (player.paused) {
    player.play().catch(function() { startQingtianSynth(); });
    btn.textContent = '⏸ 暂停';
  } else {
    player.pause();
    btn.textContent = '▶ 播放';
  }
}

// Web Audio API 合成简单旋律（完全离线可用）
function startQingtianSynth() {
  const player = document.getElementById('songPlayer');
  const btn = document.getElementById('playBtn');
  if (qingtianSynth) { toggleQingtianSynth(); return; }
  player.dataset.usingSynth = 'true';
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    qingtianSynth = ctx;
    const notes = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 523.25, 587.33];
    notes.forEach(function(freq, i) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.3);
      gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + i * 0.3 + 0.05);
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + i * 0.3 + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.3);
      osc.stop(ctx.currentTime + i * 0.3 + 0.5);
    });
    btn.textContent = '🎹 合成';
    setTimeout(function() {
      if (qingtianSynth) { qingtianSynth = null; }
      player.dataset.usingSynth = '';
      btn.textContent = '▶ 播放';
    }, notes.length * 300 + 500);
  } catch(e) {
    btn.textContent = '⚠️ 无音频';
  }
}

function toggleQingtianSynth() {
  if (qingtianSynth) {
    qingtianSynth.close();
    qingtianSynth = null;
    document.getElementById('songPlayer').dataset.usingSynth = '';
    document.getElementById('playBtn').textContent = '▶ 播放';
  }
}

function updateProgress() {
  const player = document.getElementById('songPlayer');
  const fill = document.getElementById('progressFill');
  const display = document.getElementById('timeDisplay');
  if (!player || !player.duration) return;
  const pct = (player.currentTime / player.duration) * 100;
  fill.style.width = pct + '%';
  const m = Math.floor(player.currentTime / 60);
  const s = Math.floor(player.currentTime % 60);
  display.textContent = String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
}

function seekSong(e) {
  const player = document.getElementById('songPlayer');
  if (!player.duration) return;
  const bar = document.getElementById('progressBar');
  const rect = bar.getBoundingClientRect();
  const pct = (e.clientX - rect.left) / rect.width;
  player.currentTime = pct * player.duration;
}

// ===== 投票功能 =====
const foodList = ['猪肚鸡','老鸭汤','炸鸡','桂林米粉','铜锅米线','打抛饭','冬阴功汤','椒麻鸡','牛杂煲','肥牛煲','酸菜鱼','KFC','鲜虾蟹籽饺','跷脚牛肉','隐藏'];

function loadPoll() {
  const data = JSON.parse(localStorage.getItem('yelomoweb-poll') || '{}');
  let total = 0;
  foodList.forEach(function(f) {
    const count = data[f] || 0;
    total += count;
    const bar = document.getElementById('bar-' + f);
    const cnt = document.getElementById('count-' + f);
    if (bar) bar.style.width = '0%';
    if (cnt) cnt.textContent = count;
  });
  if (total > 0) {
    foodList.forEach(function(f) {
      const count = data[f] || 0;
      const bar = document.getElementById('bar-' + f);
      if (bar) bar.style.width = (count / total * 100) + '%';
    });
  }
  const totalEl = document.getElementById('pollTotal');
  if (totalEl) totalEl.textContent = '共 ' + total + ' 票';
  document.querySelectorAll('.poll-item').forEach(function(el) {
    el.classList.remove('voted');
  });
  const voted = localStorage.getItem('yelomoweb-poll-voted');
  if (voted) {
    document.querySelectorAll('.poll-item').forEach(function(el) {
      if (el.dataset.food === voted) el.classList.add('voted');
    });
  }
}

function vote(food) {
  const voted = localStorage.getItem('yelomoweb-poll-voted');
  if (voted) {
    alert('你已经投过票啦！选的是「' + voted + '」😋');
    return;
  }
  const data = JSON.parse(localStorage.getItem('yelomoweb-poll') || '{}');
  data[food] = (data[food] || 0) + 1;
  localStorage.setItem('yelomoweb-poll', JSON.stringify(data));
  localStorage.setItem('yelomoweb-poll-voted', food);
  loadPoll();
}

function resetPoll() {
  if (!confirm('确定要重置所有投票吗？🤔')) return;
  localStorage.removeItem('yelomoweb-poll');
  localStorage.removeItem('yelomoweb-poll-voted');
  loadPoll();
}

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', function() {
  // 恢复主题
  const savedTheme = localStorage.getItem('yelomoweb-theme');
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }

  // 留言板初始化
  loadMessages();
  setRandomQuestion();

  // 投票初始化
  loadPoll();

  // 音乐播放器时间更新
  const songPlayer = document.getElementById('songPlayer');
  if (songPlayer) {
    songPlayer.addEventListener('timeupdate', updateProgress);
    songPlayer.addEventListener('ended', function() {
      document.getElementById('playBtn').textContent = '▶ 播放';
    });
  }

  // 键盘回车提交留言
  const msgInput = document.getElementById('guestMsg');
  if (msgInput) {
    msgInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        submitMessage();
      }
    });
  }
});
