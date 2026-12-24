
const questions = [
  {
    question: "Which of these describes our relationship best?",
    answers: [
      "Cute and chaotic ♡",
      "Always serious",
      "Constantly teasing each other"
    ]
  },
  {
    question: "What do I love most about us?",
    answers: [
      "Our memories",
      "Our little jokes",
      "All the little things we share"
    ]
  },
  {
    question: "What's something we'll never run out of?",
    answers: [
      "Things to laugh about",
      "Silly conversations",
      "Reasons to annoy each other ♡"
    ]
  }
];

let currentQuestion = 0;

function startQuiz() {
  currentQuestion = 0;
  showQuestion();
}

function showQuestion() {
  const q = questions[currentQuestion];

  document.getElementById("progress").textContent =
    `QUESTION ${currentQuestion + 1} OF ${questions.length}`;

  document.getElementById("question").textContent = q.question;
  document.getElementById("quiz-feedback").textContent = "";

  const answers = document.getElementById("answers");
  answers.innerHTML = "";

  q.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer;
    button.onclick = chooseAnswer;
    answers.appendChild(button);
  });
}

function chooseAnswer() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    document.getElementById("progress").textContent =
      "QUIZ COMPLETED ♡";

    document.getElementById("question").textContent =
      "That was fun, wasn't it? ♡";

    document.getElementById("answers").innerHTML =
      `<p>Thanks for playing, Jaanu! ♡</p>
       <button onclick="startQuiz()">Play again ♡</button>`;

    document.getElementById("quiz-feedback").textContent =
      "There are no wrong answers when it's about us.";
  }
}

function openGift() {
  document.getElementById("gift-message").classList.toggle("show");

  const gift = document.getElementById("gift");
  gift.querySelector(".gift-icon").textContent = "💝";
  gift.querySelector("span:last-child").textContent =
    "YOUR SURPRISE ♡";
}

/* CUSTOM MUSIC PLAYER */

const audio = document.getElementById("birthday-audio");
const playButton = document.getElementById("play-button");
const progressBar = document.getElementById("music-progress");
const currentTimeDisplay = document.getElementById("current-time");
const totalTimeDisplay = document.getElementById("total-time");
const musicStatus = document.getElementById("music-status");
const musicCard = document.querySelector(".music-card");

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

function toggleMusic() {
  if (audio.paused) {
    audio.play().then(() => {
      playButton.textContent = "Ⅱ";
      playButton.setAttribute("aria-label", "Pause song");
      musicCard.classList.add("playing");
      musicStatus.textContent = "Now playing ♡";
    }).catch(() => {
      musicStatus.textContent = "Couldn't play the song. Please try again.";
    });
  } else {
    audio.pause();
  }
}

audio.addEventListener("loadedmetadata", () => {
  totalTimeDisplay.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  if (!Number.isFinite(audio.duration)) return;

  const progress = (audio.currentTime / audio.duration) * 100;

  progressBar.value = progress;
  progressBar.style.background =
    `linear-gradient(to right, #c77d91 ${progress}%, #e5c5ce ${progress}%)`;

  currentTimeDisplay.textContent = formatTime(audio.currentTime);
});

function seekMusic(value) {
  if (!Number.isFinite(audio.duration)) return;

  audio.currentTime = (value / 100) * audio.duration;
}

audio.addEventListener("pause", () => {
  playButton.textContent = "▶";
  playButton.setAttribute("aria-label", "Play song");
  musicCard.classList.remove("playing");
  musicStatus.textContent = "Paused ♡";
});

audio.addEventListener("play", () => {
  playButton.textContent = "Ⅱ";
  playButton.setAttribute("aria-label", "Pause song");
  musicCard.classList.add("playing");
});

audio.addEventListener("ended", () => {
  playButton.textContent = "▶";
  playButton.setAttribute("aria-label", "Play song");
  musicCard.classList.remove("playing");
  musicStatus.textContent = "Hope you enjoyed that ♡";
  progressBar.value = 0;
  currentTimeDisplay.textContent = "0:00";
});
