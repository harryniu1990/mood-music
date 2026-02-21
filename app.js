const todayText = document.getElementById('todayText');
const moodTags = document.getElementById('moodTags');
const intensitySlider = document.getElementById('moodIntensity');
const intensityText = document.getElementById('intensityText');
const moodNote = document.getElementById('moodNote');
const saveMoodBtn = document.getElementById('saveMood');
const randomMoodBtn = document.getElementById('randomMood');
const currentMoodLabel = document.getElementById('currentMoodLabel');
const recommendationIntro = document.getElementById('recommendationIntro');
const recommendationList = document.getElementById('recommendationList');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistory');

const STORAGE_KEY = 'mood-playlist-daily';

const moodPresets = {
  愉悦: {
    intro: '今天的你闪闪发光，来一点适合分享喜悦的旋律。',
    tag: 'Mood · Bright',
    songs: [
      {
        title: 'Walking On Sunshine',
        artist: 'Katrina & The Waves',
        vibe: '元气流行',
      },
      {
        title: 'Good Days',
        artist: 'SZA',
        vibe: '慵懒放松',
      },
      {
        title: 'Levitating',
        artist: 'Dua Lipa',
        vibe: '律动电子',
      },
      {
        title: '夏夜最后的烟火',
        artist: '颜人中',
        vibe: '中文暖心',
      },
    ],
  },
  放松: {
    intro: '慢下来一点，留点空间给呼吸和发呆。',
    tag: 'Mood · Chill',
    songs: [
      {
        title: 'Lost in Japan',
        artist: 'Shawn Mendes',
        vibe: '轻快 R&B',
      },
      {
        title: 'Slow Dancing in the Dark',
        artist: 'Joji',
        vibe: '夜晚氛围',
      },
      {
        title: '晴天',
        artist: '周杰伦',
        vibe: '经典中文',
      },
      {
        title: '夜空中最亮的星',
        artist: '逃跑计划',
        vibe: '治愈摇滚',
      },
    ],
  },
  平静: {
    intro: '一切刚刚好，是适合轻声背景音乐的日子。',
    tag: 'Mood · Neutral',
    songs: [
      {
        title: 'River Flows In You',
        artist: 'Yiruma',
        vibe: '钢琴纯音',
      },
      {
        title: 'Weightless',
        artist: 'Marconi Union',
        vibe: '环境氛围',
      },
      {
        title: 'City of Stars',
        artist: 'La La Land Cast',
        vibe: '电影原声',
      },
      {
        title: 'The Night We Met',
        artist: 'Lord Huron',
        vibe: '轻柔民谣',
      },
    ],
  },
  惊喜: {
    intro: '有一点意外、有一点开心，节奏可以更大胆一点。',
    tag: 'Mood · Spark',
    songs: [
      {
        title: 'Blinding Lights',
        artist: 'The Weeknd',
        vibe: '复古电子',
      },
      {
        title: 'Can\'t Stop the Feeling!',
        artist: 'Justin Timberlake',
        vibe: '快乐舞曲',
      },
      {
        title: 'Something Just Like This',
        artist: 'The Chainsmokers & Coldplay',
        vibe: '电子流行',
      },
      {
        title: '有点甜',
        artist: '汪苏泷 / BY2',
        vibe: '甜度超标',
      },
    ],
  },
  治愈: {
    intro: '给自己一点温度，慢慢被旋律抱住。',
    tag: 'Mood · Healing',
    songs: [
      {
        title: 'Photograph',
        artist: 'Ed Sheeran',
        vibe: '温柔民谣',
      },
      {
        title: 'Someone New',
        artist: 'Hozier',
        vibe: '暖色嗓音',
      },
      {
        title: '不再见',
        artist: '陈学冬',
        vibe: '细腻华语',
      },
      {
        title: '那些你很冒险的梦',
        artist: '林俊杰',
        vibe: '回忆杀',
      },
    ],
  },
  专注: {
    intro: '进入状态，需要一点稳定又不过分抓耳的音乐。',
    tag: 'Focus · Deep Work',
    songs: [
      {
        title: 'Time',
        artist: 'Hans Zimmer',
        vibe: '配乐铺垫',
      },
      {
        title: 'lofi hip hop radio — beats to relax/study to',
        artist: 'many artists',
        vibe: '经典 Lo-Fi',
      },
      {
        title: 'Nuvole Bianche',
        artist: 'Ludovico Einaudi',
        vibe: '钢琴专注',
      },
      {
        title: 'Shelter',
        artist: 'Porter Robinson & Madeon',
        vibe: '电子情绪',
      },
    ],
  },
  低落: {
    intro: '难过的时候，音乐可以帮忙把情绪慢慢收好。',
    tag: 'Mood · Blue',
    songs: [
      {
        title: 'Fix You',
        artist: 'Coldplay',
        vibe: '情绪宣泄',
      },
      {
        title: 'All I Want',
        artist: 'Kodaline',
        vibe: '情感翻涌',
      },
      {
        title: '理想三旬',
        artist: '陈鸿宇',
        vibe: '城市民谣',
      },
      {
        title: '突然好想你',
        artist: '五月天',
        vibe: '集体共鸣',
      },
    ],
  },
  焦虑: {
    intro: '紧绷的时候，先让节奏帮你把呼吸放慢一点。',
    tag: 'Mood · Calm Down',
    songs: [
      {
        title: 'Breathe Me',
        artist: 'Sia',
        vibe: '情绪缓释',
      },
      {
        title: 'Holocene',
        artist: 'Bon Iver',
        vibe: '氛围民谣',
      },
      {
        title: 'Room with a View',
        artist: 'Yosi Horikawa',
        vibe: '音景实验',
      },
      {
        title: '云烟成雨',
        artist: '房东的猫',
        vibe: '轻柔华语',
      },
    ],
  },
};

function formatTodayLabel() {
  const now = new Date();
  const options = { month: 'long', day: 'numeric', weekday: 'long' };
  const intlDate = new Intl.DateTimeFormat('zh-CN', options).format(now);
  return `今天 · ${intlDate}`;
}

function getIntensityLabel(level) {
  const value = Number(level);
  switch (value) {
    case 1:
      return '很轻';
    case 2:
      return '偏轻';
    case 3:
      return '适中';
    case 4:
      return '偏强';
    case 5:
      return '很强';
    default:
      return '适中';
  }
}

function getSelectedMood() {
  const active = moodTags.querySelector('.chip-active');
  return active ? active.getAttribute('data-mood') : '愉悦';
}

function setSelectedMood(mood) {
  const buttons = moodTags.querySelectorAll('button[data-mood]');
  buttons.forEach((btn) => {
    if (btn.getAttribute('data-mood') === mood) {
      btn.classList.add('chip-active');
    } else {
      btn.classList.remove('chip-active');
    }
  });
  updateRecommendation();
}

function sampleFrom(array, count) {
  const copy = [...array];
  const result = [];
  const finalCount = Math.min(count, copy.length);
  for (let i = 0; i < finalCount; i += 1) {
    const index = Math.floor(Math.random() * copy.length);
    result.push(copy[index]);
    copy.splice(index, 1);
  }
  return result;
}

function updateRecommendation() {
  const mood = getSelectedMood();
  const intensity = intensitySlider.value;
  const intensityLabel = getIntensityLabel(intensity);
  const preset = moodPresets[mood];

  currentMoodLabel.textContent = `${mood} · ${intensityLabel}`;

  if (preset) {
    const extra =
      Number(intensity) >= 4
        ? ' 情绪有点浓，可以挑几首更抓耳的歌。'
        : Number(intensity) <= 2
          ? ' 一切比较温和，就放一点不打扰的旋律。'
          : '';
    recommendationIntro.textContent = preset.intro + extra;

    const count = Number(intensity) >= 4 ? 4 : 3;
    const picks = sampleFrom(preset.songs, count);

    recommendationList.innerHTML = '';
    picks.forEach((song) => {
      const card = document.createElement('div');
      card.className = 'song-card';

      const cover = document.createElement('div');
      cover.className = 'song-cover';

      const meta = document.createElement('div');
      meta.className = 'song-meta';

      const title = document.createElement('div');
      title.className = 'song-title';
      title.textContent = song.title;

      const artist = document.createElement('div');
      artist.className = 'song-artist';
      artist.textContent = `${song.artist} · ${song.vibe}`;

      const pill = document.createElement('div');
      pill.className = 'song-pill';
      pill.textContent = preset.tag;

      meta.appendChild(title);
      meta.appendChild(artist);
      card.appendChild(cover);
      card.appendChild(meta);
      card.appendChild(pill);
      recommendationList.appendChild(card);
    });
  } else {
    recommendationIntro.textContent = '为你准备一小份随机的心情歌单。';
    recommendationList.innerHTML = '';
  }
}

function readHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch (e) {
    return [];
  }
}

function writeHistory(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    // ignore
  }
}

function renderHistory() {
  const list = readHistory();
  if (!list.length) {
    historyList.innerHTML =
      '<div class="history-empty">还没有记录。今天可以成为第一天。</div>';
    return;
  }

  const sorted = [...list].sort((a, b) => b.date.localeCompare(a.date));
  historyList.innerHTML = '';

  sorted.slice(0, 10).forEach((item) => {
    const card = document.createElement('div');
    card.className = 'history-card';

    const date = document.createElement('div');
    date.className = 'history-date';
    date.textContent = item.dateLabel;

    const mood = document.createElement('div');
    mood.className = 'history-mood';
    mood.textContent = item.mood;

    const intensity = document.createElement('div');
    intensity.className = 'history-intensity';
    intensity.textContent = `强度 · ${getIntensityLabel(item.intensity)}`;

    const note = document.createElement('div');
    note.className = 'history-note';
    note.textContent = item.note || '没有填写备注，但那天你一定也很真实。';

    card.appendChild(date);
    card.appendChild(mood);
    card.appendChild(intensity);
    card.appendChild(note);
    historyList.appendChild(card);
  });
}

function randomFill() {
  const moods = Object.keys(moodPresets);
  const mood =
    moods[Math.floor(Math.random() * moods.length)] || '愉悦';
  setSelectedMood(mood);

  const intensity = Math.floor(Math.random() * 5) + 1;
  intensitySlider.value = String(intensity);
  intensityText.textContent = getIntensityLabel(intensity);

  const samples = [
    '今天好像也没发生什么大事，但心里有一点点波澜。',
    '突然想起很久之前的一件小事，感觉有点被照亮。',
    '有点累，但想到还有音乐和喜欢的人，就没那么糟。',
    '事情有点多，不过慢慢来，应该也能一点点做完。',
  ];
  const sample =
    samples[Math.floor(Math.random() * samples.length)];
  moodNote.value = sample;

  updateRecommendation();
}

function saveTodayMood() {
  const now = new Date();
  const dateKey = now.toISOString().slice(0, 10);
  const dateLabel = new Intl.DateTimeFormat('zh-CN', {
    month: 'numeric',
    day: 'numeric',
    weekday: 'short',
  }).format(now);

  const mood = getSelectedMood();
  const intensity = Number(intensitySlider.value);
  const note = moodNote.value.trim();

  const list = readHistory();
  const existingIndex = list.findIndex((item) => item.date === dateKey);

  const entry = {
    date: dateKey,
    dateLabel,
    mood,
    intensity,
    note,
    createdAt: now.toISOString(),
  };

  if (existingIndex >= 0) {
    list[existingIndex] = entry;
  } else {
    list.push(entry);
  }

  writeHistory(list);
  renderHistory();

  saveMoodBtn.textContent = '已记录 ✓';
  saveMoodBtn.disabled = true;
  setTimeout(() => {
    saveMoodBtn.textContent = '记录今日心情';
    saveMoodBtn.disabled = false;
  }, 1200);
}

function clearHistory() {
  const confirmed = window.confirm('确定要清空所有心情记录吗？');
  if (!confirmed) return;
  writeHistory([]);
  renderHistory();
}

function restoreToday() {
  const now = new Date();
  const dateKey = now.toISOString().slice(0, 10);
  const list = readHistory();
  const today = list.find((item) => item.date === dateKey);
  if (!today) return;

  setSelectedMood(today.mood || '愉悦');
  intensitySlider.value = String(today.intensity || 3);
  intensityText.textContent = getIntensityLabel(today.intensity || 3);
  moodNote.value = today.note || '';
  updateRecommendation();
}

function main() {
  todayText.textContent = formatTodayLabel();
  intensityText.textContent = getIntensityLabel(intensitySlider.value);

  moodTags.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const mood = target.getAttribute('data-mood');
    if (!mood) return;
    setSelectedMood(mood);
  });

  intensitySlider.addEventListener('input', () => {
    intensityText.textContent = getIntensityLabel(intensitySlider.value);
    updateRecommendation();
  });

  saveMoodBtn.addEventListener('click', () => {
    saveTodayMood();
  });

  randomMoodBtn.addEventListener('click', () => {
    randomFill();
  });

  clearHistoryBtn.addEventListener('click', () => {
    clearHistory();
  });

  renderHistory();
  restoreToday();
  updateRecommendation();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', main);
} else {
  main();
}

