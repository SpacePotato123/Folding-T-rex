javascript
const form = document.getElementById('goal-form');
const goalsList = document.getElementById('goals-list');

// Load saved goals from the browser, or start with an empty list
let goals = JSON.parse(localStorage.getItem('yearGoals')) || [];

function saveAndRender() {
  localStorage.setItem('yearGoals', JSON.stringify(goals));
  goalsList.innerHTML = '';

  goals.forEach((goal, index) => {
    const card = document.createElement('div');
    card.className = 'goal-card';

    card.innerHTML = `
      <div class="goal-header">
        <strong>${goal.title}: ${goal.current} / ${goal.target}</strong>
        <button onclick="incrementGoal(${index})">+1</button>
      </div>
      <progress value="${goal.current}" max="${goal.target}"></progress>
    `;

    goalsList.appendChild(card);
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('goal-title').value.trim();
  const target = Number(document.getElementById('goal-target').value);

  goals.push({ title, current: 0, target });
  form.reset();
  saveAndRender();
});

window.incrementGoal = function(index) {
  goals[index].current += 1;
  saveAndRender();
};

saveAndRender();