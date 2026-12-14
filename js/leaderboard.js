const rankingList = document.getElementById("rankingList");
const totalPlayers = document.getElementById("totalPlayers");
const highestScore = document.getElementById("highestScore");
const filterButtons = document.querySelectorAll(".filter");

let activeFilter = "all";

function getResults() {
  const saved = localStorage.getItem("results");
  if (saved === null) {
    return [];
  }
  return JSON.parse(saved);
}

function updateStats(results) {
  const uniqueEmails = [];
  let maxScore = 0;

  for (let i = 0; i < results.length; i++) {
    if (uniqueEmails.indexOf(results[i].email) === -1) {
      uniqueEmails.push(results[i].email);
    }
    if (results[i].score > maxScore) {
      maxScore = results[i].score;
    }
  }

  totalPlayers.textContent = uniqueEmails.length;
  highestScore.textContent = maxScore;
}

function showLeaderboard() {
  const results = getResults();
  const currentUser = getActiveUser();

  updateStats(results);

  const filtered = [];
  for (let i = 0; i < results.length; i++) {
    if (activeFilter === "all" || results[i].quiz === activeFilter) {
      filtered.push(results[i]);
    }
  }

  filtered.sort(function (a, b) {
    return b.score - a.score;
  });

  rankingList.textContent = "";

  if (filtered.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "empty";
    emptyItem.textContent = "Ende nuk ka rezultate. Luaj nje kuiz!";
    rankingList.appendChild(emptyItem);
    return;
  }

  let limit = filtered.length;
  if (limit > 10) {
    limit = 10;
  }

  for (let i = 0; i < limit; i++) {
    const item = filtered[i];
    const li = document.createElement("li");

    if (currentUser !== null && item.email === currentUser.email) {
      li.className = "me";
    }

    const rank = document.createElement("span");
    rank.className = "rank";
    if (i < 3) {
      rank.className = "rank top";
    }
    rank.textContent = "#" + (i + 1);

    const playerName = document.createElement("span");
    playerName.className = "player-name";
    playerName.textContent = item.name;

    const quizName = document.createElement("span");
    quizName.className = "quiz-name";
    quizName.textContent = item.quiz.toUpperCase();

    const rowScore = document.createElement("span");
    rowScore.className = "row-score";
    rowScore.textContent = item.score + " / 10";

    li.appendChild(rank);
    li.appendChild(playerName);
    li.appendChild(quizName);
    li.appendChild(rowScore);
    rankingList.appendChild(li);
  }
}

for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    for (let j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove("active");
    }
    this.classList.add("active");
    activeFilter = this.getAttribute("data-filter");
    showLeaderboard();
  });
}

showLeaderboard();
