const state = {
  workoutRange: '7d',
  metricRange: '30d',
  insightIndex: 0,
  insights: [
    'Your recovery score is strongest after Wednesday runs. Maintain sleep consistency to improve muscle synthesis.',
    'Hydration drops on rest days — aim for 2.8L even during recovery.',
    'Macro balance is excellent; add 8g protein after workouts to support lean mass gains.',
    'Predicted fatigue is higher after back-to-back lower-body days; schedule active recovery tomorrow.',
  ],
};

const workoutData = [
  { day: 'Mon', value: 65 },
  { day: 'Tue', value: 72 },
  { day: 'Wed', value: 80 },
  { day: 'Thu', value: 76 },
  { day: 'Fri', value: 88 },
  { day: 'Sat', value: 73 },
  { day: 'Sun', value: 69 },
];

const bodyTrend = [
  { label: 'Week 1', value: 71.8 },
  { label: 'Week 2', value: 72.4 },
  { label: 'Week 3', value: 72.9 },
  { label: 'Week 4', value: 72.8 },
];

const exerciseList = [
  { name: 'Jump Rope', duration: 45, file: 'Jump_Rope_Rassi_koodna.mp4', description: 'Cardio warm-up to raise heart rate and coordination.' },
  { name: 'Running', duration: 45, file: 'Running_Jogging_Daudna_ya_h.mp4', description: 'Interval run for stamina and leg power.' },
  { name: 'Cycling', duration: 45, file: 'Cycling_Cycle_chalana_outdoo.mp4', description: 'Low-impact endurance work for recovery and pace.' },
  { name: 'Swimming', duration: 45, file: 'Swimming_Tairaki_karna_jo_fu.mp4', description: 'Full-body cardio with minimal joint stress.' },
  { name: 'Deadlifts', duration: 45, file: 'Deadlifts_Barbell_ya_dumbbell.mp4', description: 'Strength builder for posterior chain and power.' },
  { name: 'Squats', duration: 45, file: '', description: 'Leg and glute strength with a focus on form.' },
  { name: 'Bench Press', duration: 45, file: '', description: 'Chest and upper body strength movement.' },
  { name: 'Push-ups', duration: 45, file: '', description: 'Bodyweight push strength for chest and shoulders.' },
  { name: 'Pull-ups', duration: 45, file: '', description: 'Back and arm pull strength exercise.' },
  { name: 'Planks', duration: 45, file: '', description: 'Core stabilization and posture training.' },
  { name: 'Lunges', duration: 45, file: '', description: 'Single-leg strength and balance work.' },
  { name: 'Burpees', duration: 45, file: '', description: 'HIIT full-body fat-burning movement.' },
  { name: 'Mountain Climbers', duration: 45, file: '', description: 'Core and cardio interval exercise.' },
  { name: 'Jumping Jacks', duration: 45, file: '', description: 'Dynamic warm-up for heart rate and mobility.' },
  { name: 'Yoga Flow', duration: 45, file: '', description: 'Flexibility and breathing with yoga sequences.' },
  { name: 'Pilates Core', duration: 45, file: '', description: 'Core and posture work using controlled movement.' },
  { name: 'Stretch Routine', duration: 45, file: '', description: 'Full-body recovery and mobility stretching.' },
];

const routineState = {
  currentIndex: 0,
  timeRemaining: 0,
  isRest: false,
  active: false,
  intervalId: null,
};

function renderStrengthChart() {
  const container = document.getElementById('strengthChart');
  container.innerHTML = '';
  workoutData.forEach((item) => {
    const row = document.createElement('div');
    const label = document.createElement('span');
    label.textContent = item.day;
    label.style.width = '45px';
    const bar = document.createElement('span');
    bar.style.width = `${item.value}%`;
    bar.textContent = `${item.value}%`;
    row.appendChild(label);
    row.appendChild(bar);
    container.appendChild(row);
  });
}

function renderBodyTrend() {
  const container = document.getElementById('bodyTrendChart');
  container.innerHTML = '';
  bodyTrend.forEach((item) => {
    const row = document.createElement('div');
    row.innerHTML = `<small>${item.label}</small><span style="width: ${Math.max(20, (item.value - 70) * 12)}%"></span>`;
    container.appendChild(row);
  });
}

function renderExerciseList() {
  const container = document.getElementById('exerciseList');
  container.innerHTML = '';
  exerciseList.forEach((exercise, index) => {
    const card = document.createElement('div');
    card.className = 'exercise-card' + (index === routineState.currentIndex && routineState.active ? ' active' : '');
    const hasVideo = exercise.file && exercise.file.length > 0;
    card.innerHTML = `
      ${hasVideo ? `<video muted loop playsinline src="${exercise.file}"></video>` : `<div class="video-splash">Video preview unavailable for this exercise, use the AI coach for technique guidance.</div>`}
      <div class="exercise-info">
        <h4>${exercise.name}</h4>
        <p>${exercise.description}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

const aiVideoList = [
  { title: 'Running Form Analysis', description: 'AI coach breaks down cadence, posture and breathing.', file: 'Running_Jogging_Daudna_ya_h.mp4' },
  { title: 'Strength Technique Demo', description: 'Video guidance for deadlifts, squats and bench press form.', file: 'Deadlifts_Barbell_ya_dumbbell.mp4' },
  { title: 'Recovery Flow', description: 'AI-led yoga and stretch routine for better recovery.', file: '' },
  { title: 'Cardio Warm-up', description: 'Jump rope and mobility drills to prep your heart for training.', file: 'Jump_Rope_Rassi_koodna.mp4' },
];

function renderAiVideos() {
  const container = document.getElementById('aiVideoList');
  container.innerHTML = '';
  aiVideoList.forEach((video) => {
    const card = document.createElement('div');
    card.className = 'ai-video-card';
    const hasVideo = video.file && video.file.length > 0;
    card.innerHTML = `
      ${hasVideo ? `<video muted loop playsinline src="${video.file}"></video>` : `<div class="video-splash">AI video preview for ${video.title} coming soon.</div>`}
      <div class="video-info">
        <h4>${video.title}</h4>
        <p>${video.description}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

function shuffleAiVideo() {
  aiVideoList.sort(() => Math.random() - 0.5);
  renderAiVideos();
}

function updateRoutineDisplay() {
  const phase = routineState.active ? (routineState.isRest ? 'Rest' : 'Exercise') : 'Ready';
  const current = exerciseList[routineState.currentIndex] || exerciseList[0];
  const next = exerciseList[routineState.currentIndex + 1];
  document.getElementById('routinePhase').textContent = phase;
  document.getElementById('currentExercise').textContent = routineState.active ? current.name : 'Jump Rope';
  document.getElementById('routineTimer').textContent = routineState.active ? formatTime(routineState.timeRemaining) : '00:00';
  document.getElementById('nextExercise').textContent = next ? next.name : 'Finish';
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function startRoutine() {
  if (routineState.active) {
    showToast('Workout routine is already running.');
    return;
  }
  routineState.active = true;
  routineState.currentIndex = 0;
  routineState.isRest = false;
  routineState.timeRemaining = exerciseList[0].duration;
  renderExerciseList();
  updateRoutineDisplay();
  startTimer();
}

function startTimer() {
  routineState.intervalId = setInterval(tickRoutine, 1000);
}

function tickRoutine() {
  if (routineState.timeRemaining > 0) {
    routineState.timeRemaining -= 1;
    updateRoutineDisplay();
    return;
  }

  if (routineState.isRest) {
    advanceExercise();
  } else {
    if (routineState.currentIndex < exerciseList.length - 1) {
      routineState.isRest = true;
      routineState.timeRemaining = 30;
      showToast('Rest 30 seconds before the next exercise.');
      updateRoutineDisplay();
    } else {
      completeRoutine();
    }
  }
}

function advanceExercise() {
  if (routineState.currentIndex < exerciseList.length - 1) {
    routineState.currentIndex += 1;
    routineState.isRest = false;
    routineState.timeRemaining = exerciseList[routineState.currentIndex].duration;
    renderExerciseList();
    updateRoutineDisplay();
  } else {
    completeRoutine();
  }
}

function skipExercise() {
  if (!routineState.active) {
    showToast('Start the routine first to skip an exercise.');
    return;
  }
  if (routineState.isRest) {
    advanceExercise();
  } else {
    routineState.timeRemaining = 0;
    updateRoutineDisplay();
  }
}

function resetRoutine() {
  clearInterval(routineState.intervalId);
  routineState.active = false;
  routineState.isRest = false;
  routineState.currentIndex = 0;
  routineState.timeRemaining = 0;
  renderExerciseList();
  updateRoutineDisplay();
  showToast('Workout routine reset successfully.');
}

function completeRoutine() {
  clearInterval(routineState.intervalId);
  routineState.active = false;
  routineState.isRest = false;
  routineState.timeRemaining = 0;
  updateRoutineDisplay();
  showToast('Congratulations! Routine complete.');
}

function toggleWorkoutRange() {
  state.workoutRange = state.workoutRange === '7d' ? '30d' : '7d';
  const button = document.querySelector('.workout-panel .ghost-btn');
  button.textContent = state.workoutRange === '7d' ? 'Last 7 Days' : 'Last 30 Days';
  document.getElementById('workoutSessions').textContent = state.workoutRange === '7d' ? '8' : '24';
  document.getElementById('burnedCalories').textContent = state.workoutRange === '7d' ? '1,820' : '5,720';
  workoutData.forEach((item, index) => {
    item.value = Math.min(100, item.value + (state.workoutRange === '30d' ? 8 : -8 * (index % 2)));
  });
  renderStrengthChart();
}

function toggleMetricRange() {
  state.metricRange = state.metricRange === '30d' ? '90d' : '30d';
  const button = document.querySelector('.body-panel .ghost-btn');
  button.textContent = state.metricRange === '30d' ? '30 Days' : '90 Days';
  document.getElementById('fatMetric').textContent = state.metricRange === '30d' ? '17.5%' : '17.2%';
  document.getElementById('sleepDebt').textContent = state.metricRange === '30d' ? '1.4 hrs' : '0.9 hrs';
  document.getElementById('sleepDebtCard').textContent = state.metricRange === '30d' ? '1.4 hrs' : '0.9 hrs';
  document.getElementById('predictedGoal').textContent = state.metricRange === '30d' ? 'Target in 4 weeks' : 'Target in 3 weeks';
  renderBodyTrend();
}

function logMeal() {
  const calories = document.getElementById('caloriesCount');
  calories.textContent = '1,880 / 2,200';
  document.getElementById('aiInsight').textContent = 'Good job! Add a vegetable-rich snack to balance carbs and sustain energy through the evening.';
  showToast('Smart food log added and AI recommendations updated.');
}

function showSleepTip() {
  showToast('Pro tip: Keep room temperature steady and avoid screens 45 minutes before sleep.');
}

function simulateSync() {
  document.getElementById('summarySteps').textContent = '12,750';
  document.getElementById('summaryHydration').textContent = '2.4L';
  document.getElementById('syncScore').textContent = '100';
  document.getElementById('readinessScore').textContent = '82';
  document.getElementById('oneRmEstimate').textContent = '240 lb';
  document.getElementById('predictedGoal').textContent = 'Target in 3.5 weeks';
  showToast('Wearable data synced successfully from Strava and Fitbit.');
}

function unlockBadge() {
  showToast('Badge unlocked: 8-day hydration streak! Share it with your trainer.');
}

function exportReport(format) {
  showToast(`Exported your health summary as ${format}.`);
}

function shareReport() {
  showToast('Your progress report is ready to share with your trainer and doctor.');
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('visible'), 20);
  setTimeout(() => toast.classList.remove('visible'), 3400);
  setTimeout(() => document.body.removeChild(toast), 3800);
}

window.addEventListener('DOMContentLoaded', () => {
  renderStrengthChart();
  renderBodyTrend();
  renderExerciseList();
  renderAiVideos();
  updateRoutineDisplay();
  document.getElementById('readinessScore').textContent = '78';
  document.getElementById('sleepDebt').textContent = '1.4 hrs';
  document.getElementById('sleepDebtCard').textContent = '1.4 hrs';
  document.getElementById('oneRmEstimate').textContent = '235 lb';
  document.getElementById('predictedGoal').textContent = 'Target in 4 weeks';
  setInterval(() => {
    state.insightIndex = (state.insightIndex + 1) % state.insights.length;
    document.getElementById('aiInsight').textContent = state.insights[state.insightIndex];
  }, 12000);
});
