// ── State ────────────────────────────────────────────────────────
const DEFAULT_STATE = {
  completedDays: [],
  quizScores: {},
  badges: [],
  streak: 0,
  bestStreak: 0,
  lastActiveDate: null,
  completionTimes: {},
  perfectQuizCount: 0,
  lessonStartTime: null,
};

let state = {};
let currentView = 'home';
let activeLesson = null;
let quizAnswers = [];
let quizSubmitted = false;

function loadState() {
  try {
    const saved = localStorage.getItem('claudeLMS');
    state = saved ? { ...DEFAULT_STATE, ...JSON.parse(saved) } : { ...DEFAULT_STATE };
  } catch (e) {
    state = { ...DEFAULT_STATE };
  }
  updateStreak();
}

function saveState() {
  localStorage.setItem('claudeLMS', JSON.stringify(state));
}

// ── Streak Logic ─────────────────────────────────────────────────
function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function updateStreak() {
  const today = todayStr();
  if (!state.lastActiveDate) return;
  const last = new Date(state.lastActiveDate);
  const now = new Date(today);
  const diffDays = Math.round((now - last) / 86400000);
  if (diffDays > 1) {
    // missed a day — reset streak
    state.streak = 0;
    saveState();
  }
}

function recordActivity() {
  const today = todayStr();
  if (state.lastActiveDate !== today) {
    const last = state.lastActiveDate ? new Date(state.lastActiveDate) : null;
    const now = new Date(today);
    if (last) {
      const diffDays = Math.round((now - last) / 86400000);
      if (diffDays === 1) {
        state.streak += 1;
      } else {
        state.streak = 1;
      }
    } else {
      state.streak = 1;
    }
    state.bestStreak = Math.max(state.streak, state.bestStreak || 0);
    state.lastActiveDate = today;
    saveState();
  }
}

// ── Badge Logic ──────────────────────────────────────────────────
function checkBadges(justCompletedDay, minutesTaken, quizScore, totalQuestions) {
  const newBadges = [];

  function award(id) {
    if (!state.badges.includes(id)) {
      state.badges.push(id);
      newBadges.push(id);
    }
  }

  if (state.completedDays.length >= 1) award('first_step');
  if (state.completedDays.length >= 3) award('trio');
  if (state.completedDays.length >= 7) award('halfway');
  if (state.completedDays.length >= LESSONS.length) award('claude_expert');
  if (state.streak >= 7) award('week_warrior');
  if (quizScore === totalQuestions) {
    award('quiz_ace');
    if (state.perfectQuizCount >= 3) award('triple_ace');
  }
  if (minutesTaken && minutesTaken <= 12) award('speedster');

  saveState();
  return newBadges;
}

// ── Next Lesson ──────────────────────────────────────────────────
function nextLesson() {
  for (const lesson of LESSONS) {
    if (!state.completedDays.includes(lesson.id)) return lesson;
  }
  return null; // all done
}

// ── Router ───────────────────────────────────────────────────────
function navigate(view, data = {}) {
  currentView = view;
  activeLesson = data.lesson || null;
  quizAnswers = [];
  quizSubmitted = false;
  render();
  window.scrollTo(0, 0);
}

// ── Render ───────────────────────────────────────────────────────
function render() {
  const app = document.getElementById('app');
  switch (currentView) {
    case 'home':     app.innerHTML = renderHome(); break;
    case 'lesson':   app.innerHTML = renderLesson(activeLesson); break;
    case 'quiz':     app.innerHTML = renderQuiz(activeLesson); break;
    case 'results':  app.innerHTML = renderResults(activeLesson); break;
    case 'progress': app.innerHTML = renderProgress(); break;
    default:         app.innerHTML = renderHome();
  }
  attachHandlers();
}

// ── Home Screen ──────────────────────────────────────────────────
function renderHome() {
  const next = nextLesson();
  const done = state.completedDays.length;
  const total = LESSONS.length;
  const pct = Math.round((done / total) * 100);

  const streakHtml = `
    <div class="stat-card flame">
      <div class="stat-number">${state.streak}</div>
      <div class="stat-label">Day Streak 🔥</div>
    </div>`;

  const progressHtml = `
    <div class="stat-card">
      <div class="stat-number">${done}/${total}</div>
      <div class="stat-label">Lessons Done</div>
    </div>`;

  const badgeHtml = `
    <div class="stat-card">
      <div class="stat-number">${state.badges.length}/${BADGES.length}</div>
      <div class="stat-label">Badges Earned</div>
    </div>`;

  let mainCard = '';
  if (next) {
    const isResume = false;
    mainCard = `
      <div class="lesson-card today-card" data-action="go-lesson" data-id="${next.id}">
        <div class="lesson-card-tag">TODAY'S LESSON</div>
        <div class="lesson-emoji">${next.emoji}</div>
        <div class="lesson-module">${next.module}</div>
        <h2 class="lesson-title">${next.title}</h2>
        <div class="lesson-meta">~${next.estimatedMinutes} min &nbsp;·&nbsp; Day ${next.id} of ${total}</div>
        <button class="btn btn-primary">Start Learning →</button>
      </div>`;
  } else {
    mainCard = `
      <div class="lesson-card today-card complete-all">
        <div class="lesson-emoji">🏆</div>
        <h2 class="lesson-title">Course Complete!</h2>
        <p>You've finished all ${total} lessons. You're a Claude expert!</p>
        <button class="btn btn-primary" data-action="go-progress">View Your Achievements</button>
      </div>`;
  }

  const recentBadges = state.badges.slice(-3).map(id => {
    const b = BADGES.find(x => x.id === id);
    return b ? `<span class="badge-pill">${b.emoji} ${b.name}</span>` : '';
  }).join('');

  return `
    <div class="screen home-screen">
      <header class="app-header">
        <div class="header-inner">
          <div class="app-logo">Learn Claude</div>
          <div class="header-streak">${state.streak > 0 ? `🔥 ${state.streak}` : '🌱 Start your streak'}</div>
        </div>
        <div class="progress-bar-wrap">
          <div class="progress-bar-fill" style="width:${pct}%"></div>
        </div>
      </header>

      <div class="content">
        <div class="stats-row">
          ${streakHtml}${progressHtml}${badgeHtml}
        </div>

        ${mainCard}

        ${recentBadges ? `<div class="recent-badges"><div class="section-label">Recent Badges</div>${recentBadges}</div>` : ''}

        ${done > 0 ? `<button class="btn btn-ghost full-width" data-action="go-progress">View All Progress & Badges</button>` : ''}
      </div>

      ${renderNav('home')}
    </div>`;
}

// ── Lesson Screen ────────────────────────────────────────────────
function renderLesson(lesson) {
  if (!lesson) return renderHome();
  const isDone = state.completedDays.includes(lesson.id);

  const resourcesHtml = lesson.resources.map(r => {
    const icon = r.type === 'docs' ? '📄' : r.type === 'hands-on' ? '🖐️' : '🔗';
    return `<a href="${r.url}" target="_blank" rel="noopener" class="resource-link">
      <span class="resource-icon">${icon}</span>
      <span class="resource-text"><strong>${r.title}</strong><br><small>${r.duration}</small></span>
      <span class="resource-arrow">↗</span>
    </a>`;
  }).join('');

  return `
    <div class="screen lesson-screen">
      <div class="lesson-topbar">
        <button class="back-btn" data-action="go-home">← Home</button>
        <span class="lesson-topbar-title">Day ${lesson.id}</span>
        <span class="lesson-topbar-module">${lesson.emoji}</span>
      </div>

      <div class="content">
        <div class="lesson-header">
          <div class="lesson-module-tag">${lesson.module}</div>
          <h1>${lesson.emoji} ${lesson.title}</h1>
          <div class="lesson-meta">~${lesson.estimatedMinutes} minutes</div>
        </div>

        <div class="lesson-body">
          ${lesson.content}
        </div>

        <div class="resources-section">
          <div class="section-label">📚 Explore Further</div>
          ${resourcesHtml}
        </div>

        <div class="quiz-cta">
          ${isDone
            ? `<div class="done-notice">✅ Lesson completed!</div>
               <button class="btn btn-secondary" data-action="go-quiz" data-id="${lesson.id}">Retake Quiz</button>`
            : `<p class="quiz-prompt">Ready to test your knowledge?</p>
               <button class="btn btn-primary" data-action="go-quiz" data-id="${lesson.id}">Take the Quiz →</button>`
          }
        </div>
      </div>

      ${renderNav('lesson')}
    </div>`;
}

// ── Quiz Screen ──────────────────────────────────────────────────
function renderQuiz(lesson) {
  if (!lesson) return renderHome();

  const questionsHtml = lesson.quiz.map((q, qi) => {
    const optionsHtml = q.options.map((opt, oi) => {
      let cls = 'quiz-option';
      if (quizSubmitted) {
        if (oi === q.answer) cls += ' correct';
        else if (quizAnswers[qi] === oi && oi !== q.answer) cls += ' wrong';
      } else if (quizAnswers[qi] === oi) {
        cls += ' selected';
      }
      return `<button class="${cls}" data-action="answer" data-q="${qi}" data-o="${oi}" ${quizSubmitted ? 'disabled' : ''}>${opt}</button>`;
    }).join('');

    const explanationHtml = quizSubmitted
      ? `<div class="explanation ${quizAnswers[qi] === q.answer ? 'explanation-correct' : 'explanation-wrong'}">
           ${quizAnswers[qi] === q.answer ? '✅' : '❌'} ${q.explanation}
         </div>`
      : '';

    return `
      <div class="quiz-question" id="q${qi}">
        <div class="question-num">Question ${qi + 1} of ${lesson.quiz.length}</div>
        <p class="question-text">${q.q}</p>
        <div class="quiz-options">${optionsHtml}</div>
        ${explanationHtml}
      </div>`;
  }).join('');

  const answered = quizAnswers.filter(a => a !== undefined).length;
  const canSubmit = answered === lesson.quiz.length && !quizSubmitted;

  let score = 0;
  if (quizSubmitted) {
    lesson.quiz.forEach((q, i) => { if (quizAnswers[i] === q.answer) score++; });
  }

  const footerHtml = quizSubmitted
    ? `<div class="quiz-score-banner ${score === lesson.quiz.length ? 'perfect' : score >= 3 ? 'good' : 'ok'}">
         ${score === lesson.quiz.length ? '🌟 Perfect score!' : score >= 3 ? '👍 Well done!' : '📖 Keep studying!'} &nbsp; ${score}/${lesson.quiz.length}
       </div>
       <button class="btn btn-primary" data-action="finish-quiz" data-id="${lesson.id}" data-score="${score}">
         ${state.completedDays.includes(lesson.id) ? 'Back to Home' : 'Complete Lesson →'}
       </button>`
    : `<button class="btn btn-primary ${canSubmit ? '' : 'disabled'}" data-action="submit-quiz" data-id="${lesson.id}" ${canSubmit ? '' : 'disabled'}>
         Submit Answers (${answered}/${lesson.quiz.length} answered)
       </button>`;

  return `
    <div class="screen quiz-screen">
      <div class="lesson-topbar">
        <button class="back-btn" data-action="go-lesson" data-id="${lesson.id}">← Lesson</button>
        <span class="lesson-topbar-title">Quiz · Day ${lesson.id}</span>
        <span>${lesson.emoji}</span>
      </div>

      <div class="content">
        <div class="quiz-header">
          <h2>📋 ${lesson.title}</h2>
          <p class="quiz-subtitle">Answer all questions, then submit.</p>
        </div>

        <div class="quiz-questions">
          ${questionsHtml}
        </div>

        <div class="quiz-footer">
          ${footerHtml}
        </div>
      </div>
    </div>`;
}

// ── Results / Badge Screen ────────────────────────────────────────
function renderResults(lesson) {
  if (!lesson) return renderHome();

  const score = lesson.quiz.reduce((acc, q, i) => acc + (quizAnswers[i] === q.answer ? 1 : 0), 0);
  const earned = state._lastNewBadges || [];

  const badgesHtml = earned.map(id => {
    const b = BADGES.find(x => x.id === id);
    return b ? `<div class="badge-earned"><div class="badge-big">${b.emoji}</div><div class="badge-name">${b.name}</div><div class="badge-desc">${b.desc}</div></div>` : '';
  }).join('');

  return `
    <div class="screen results-screen">
      <div class="content">
        <div class="results-hero">
          <div class="results-score-circle ${score === lesson.quiz.length ? 'perfect' : ''}">
            <div class="results-score-num">${score}/${lesson.quiz.length}</div>
            <div class="results-score-label">Score</div>
          </div>
          <h2>${score === lesson.quiz.length ? '🌟 Perfect!' : score >= 3 ? '👍 Great job!' : '📖 Keep going!'}</h2>
          <p>${score === lesson.quiz.length ? "You nailed it! Full marks." : score >= 3 ? "Solid understanding. Review the explanations to fill any gaps." : "Review today's lesson and try again — you've got this!"}</p>
        </div>

        ${badgesHtml ? `<div class="badges-section"><div class="section-label">🏅 New Badge${earned.length > 1 ? 's' : ''} Unlocked!</div>${badgesHtml}</div>` : ''}

        <div class="results-actions">
          <button class="btn btn-primary" data-action="go-home">Back to Home</button>
          <button class="btn btn-ghost" data-action="go-lesson" data-id="${lesson.id}">Review Lesson</button>
        </div>
      </div>
    </div>`;
}

// ── Progress Screen ───────────────────────────────────────────────
function renderProgress() {
  const done = state.completedDays.length;
  const total = LESSONS.length;
  const pct = Math.round((done / total) * 100);

  const lessonsHtml = LESSONS.map(lesson => {
    const isDone = state.completedDays.includes(lesson.id);
    const score = state.quizScores[lesson.id];
    const isNext = !isDone && nextLesson()?.id === lesson.id;
    return `
      <div class="progress-lesson ${isDone ? 'done' : isNext ? 'next' : 'locked'}"
           data-action="${isDone || isNext ? 'go-lesson' : ''}" data-id="${lesson.id}">
        <div class="pl-emoji">${isDone ? '✅' : isNext ? lesson.emoji : '🔒'}</div>
        <div class="pl-info">
          <div class="pl-title">Day ${lesson.id} · ${lesson.title}</div>
          <div class="pl-meta">${lesson.module}</div>
        </div>
        ${isDone && score !== undefined ? `<div class="pl-score">${score}/${lesson.quiz.length}</div>` : ''}
        ${isNext ? `<div class="pl-next-tag">Next</div>` : ''}
      </div>`;
  }).join('');

  const allBadgesHtml = BADGES.map(b => {
    const earned = state.badges.includes(b.id);
    return `
      <div class="badge-item ${earned ? 'earned' : 'locked'}">
        <div class="badge-emoji">${earned ? b.emoji : '🔒'}</div>
        <div class="badge-info">
          <div class="badge-item-name">${b.name}</div>
          <div class="badge-item-desc">${b.desc}</div>
        </div>
      </div>`;
  }).join('');

  return `
    <div class="screen progress-screen">
      <div class="progress-topbar">
        <button class="back-btn" data-action="go-home">← Home</button>
        <span>My Progress</span>
      </div>

      <div class="content">
        <div class="progress-summary">
          <div class="summary-row">
            <div class="summary-stat"><span>${state.streak}</span><small>Current Streak 🔥</small></div>
            <div class="summary-stat"><span>${state.bestStreak || state.streak}</span><small>Best Streak 🏆</small></div>
            <div class="summary-stat"><span>${done}/${total}</span><small>Lessons Done</small></div>
          </div>
          <div class="overall-progress">
            <div class="section-label">Overall Progress — ${pct}%</div>
            <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
          </div>
        </div>

        <div class="section-label" style="margin-top:1.5rem">📚 Lessons</div>
        <div class="progress-lessons">${lessonsHtml}</div>

        <div class="section-label" style="margin-top:1.5rem">🏅 Badges</div>
        <div class="badges-grid">${allBadgesHtml}</div>
      </div>

      ${renderNav('progress')}
    </div>`;
}

// ── Nav ──────────────────────────────────────────────────────────
function renderNav(active) {
  const next = nextLesson();
  return `
    <nav class="bottom-nav">
      <button class="nav-btn ${active === 'home' ? 'active' : ''}" data-action="go-home">
        <span>🏠</span><small>Home</small>
      </button>
      <button class="nav-btn ${active === 'lesson' ? 'active' : ''}" data-action="go-lesson" data-id="${next ? next.id : (LESSONS[LESSONS.length-1].id)}">
        <span>📖</span><small>Today</small>
      </button>
      <button class="nav-btn ${active === 'progress' ? 'active' : ''}" data-action="go-progress">
        <span>🏆</span><small>Progress</small>
      </button>
    </nav>`;
}

// ── Event Handling ────────────────────────────────────────────────
function attachHandlers() {
  document.querySelectorAll('[data-action]').forEach(el => {
    el.addEventListener('click', handleAction);
  });
}

function handleAction(e) {
  const el = e.currentTarget;
  const action = el.dataset.action;
  const id = parseInt(el.dataset.id);
  const qi = parseInt(el.dataset.q);
  const oi = parseInt(el.dataset.o);

  if (!action) return;

  switch (action) {
    case 'go-home':
      navigate('home');
      break;

    case 'go-lesson': {
      const lesson = LESSONS.find(l => l.id === id) || nextLesson();
      if (lesson) {
        state.lessonStartTime = Date.now();
        saveState();
        navigate('lesson', { lesson });
      }
      break;
    }

    case 'go-quiz': {
      const lesson = LESSONS.find(l => l.id === id);
      if (lesson) {
        navigate('quiz', { lesson });
      }
      break;
    }

    case 'answer': {
      if (quizSubmitted) return;
      quizAnswers[qi] = oi;
      // Update just the options for this question without full re-render
      const questionEl = document.getElementById(`q${qi}`);
      if (questionEl) {
        questionEl.querySelectorAll('.quiz-option').forEach((btn, i) => {
          btn.classList.toggle('selected', i === oi);
        });
      }
      // Update submit button
      const answered = quizAnswers.filter(a => a !== undefined).length;
      const submitBtn = document.querySelector('[data-action="submit-quiz"]');
      if (submitBtn) {
        const total = activeLesson?.quiz.length || 5;
        submitBtn.textContent = `Submit Answers (${answered}/${total} answered)`;
        if (answered === total) {
          submitBtn.classList.remove('disabled');
          submitBtn.disabled = false;
        }
      }
      break;
    }

    case 'submit-quiz': {
      if (!activeLesson) return;
      const answered = quizAnswers.filter(a => a !== undefined).length;
      if (answered < activeLesson.quiz.length) return;
      quizSubmitted = true;
      render();
      break;
    }

    case 'finish-quiz': {
      if (!activeLesson) return;
      const lesson = activeLesson;
      const score = lesson.quiz.reduce((acc, q, i) => acc + (quizAnswers[i] === q.answer ? 1 : 0), 0);
      const wasAlreadyDone = state.completedDays.includes(lesson.id);

      if (!wasAlreadyDone) {
        state.completedDays.push(lesson.id);
        state.quizScores[lesson.id] = score;
        if (score === lesson.quiz.length) state.perfectQuizCount = (state.perfectQuizCount || 0) + 1;

        const minutesTaken = state.lessonStartTime
          ? Math.round((Date.now() - state.lessonStartTime) / 60000)
          : null;
        if (minutesTaken) state.completionTimes[lesson.id] = minutesTaken;

        recordActivity();
        saveState();

        const newBadges = checkBadges(lesson.id, minutesTaken, score, lesson.quiz.length);
        state._lastNewBadges = newBadges;
        saveState();

        navigate('results', { lesson });
      } else {
        state.quizScores[lesson.id] = score;
        saveState();
        navigate('home');
      }
      break;
    }

    case 'go-progress':
      navigate('progress');
      break;
  }
}

// ── Init ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  render();

  // Register service worker for offline/PWA
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
});
