// Splash screen
setTimeout(() => {
  document.getElementById('splash-screen').style.display = 'none';
  document.getElementById('game-container').style.display = 'block';
}, 3000);

// Player data
let player = {
  username: '',
  cash: 0,
  energy: 100,
  respect: 0
};

let leaderboard = [];

// Login function
function login() {
  const username = document.getElementById('username').value.trim();
  if(!username) return alert("Enter a username");
  player.username = username;
  document.getElementById('player-name').innerText = player.username;
  document.getElementById('login-container').style.display = 'none';
  document.getElementById('dashboard').style.display = 'block';
  updateStats();
}

// Update dashboard stats
function updateStats() {
  document.getElementById('cash').innerText = player.cash;
  document.getElementById('energy').innerText = player.energy;
  document.getElementById('respect').innerText = player.respect;
  updateLeaderboard();
}

// Crime system
function commitCrime() {
  if(player.energy < 10) return alert("Not enough energy!");
  let earnings = Math.floor(Math.random() * 100) + 50;
  player.cash += earnings;
  player.energy -= 10;
  player.respect += 5;
  alert(`Crime successful! You earned $${earnings}`);
  updateStats();
}

// Shooting system
function shoot() {
  if(player.energy < 15) return alert("Not enough energy to shoot!");
  let earnings = Math.floor(Math.random() * 150) + 50;
  player.cash += earnings;
  player.energy -= 15;
  player.respect += 10;
  alert(`You attacked an enemy! Earned $${earnings}`);
  updateStats();
}

// Bank deposit
function bankDeposit() {
  let deposit = Math.floor(player.cash / 2);
  player.cash -= deposit;
  alert(`Deposited $${deposit} in bank`);
  updateStats();
}

// Demo in-game purchase
function buyCredits() {
  let credits = 100;
  player.cash += credits;
  alert(`Purchased ${credits} credits!`);
  updateStats();
}

// Leaderboard
function updateLeaderboard() {
  leaderboard.push({username: player.username, respect: player.respect});
  leaderboard.sort((a,b) => b.respect - a.respect);
  let list = document.getElementById('leaderboard');
  list.innerHTML = '';
  leaderboard.slice(0,5).forEach(p => {
    let li = document.createElement('li');
    li.innerText = `${p.username}: ${p.respect} Respect`;
    list.appendChild(li);
  });
}
