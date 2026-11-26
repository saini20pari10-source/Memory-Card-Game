
const emojis = [
    "🍎", "🍌", "🍇", "🍉",
    "🍓", "🍒", "🥝", "🍍"
];

const grid = document.getElementById("grid");
const movesDisplay = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");
const matchesDisplay = document.getElementById("matches");
const message = document.getElementById("message");

let cards = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matches = 0;
let seconds = 0;
let timer = null;
let started = false;

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function startTimer() {
    if (started) return;

    started = true;

    timer = setInterval(() => {
        seconds++;
        timerDisplay.textContent = seconds;
    }, 1000);
}

function createGame() {
    clearInterval(timer);

    moves = 0;
    matches = 0;
    seconds = 0;
    started = false;

    firstCard = null;
    secondCard = null;
    lockBoard = false;

    movesDisplay.textContent = "0";
    timerDisplay.textContent = "0";
    matchesDisplay.textContent = "0";
    message.textContent = "Find all matching pairs!";

    cards = shuffle([...emojis, ...emojis]);

    grid.innerHTML = "";

    cards.forEach((emoji, index) => {
        const card = document.createElement("button");

        card.className = "card";
        card.textContent = "❓";
        card.dataset.emoji = emoji;
        card.dataset.index = index;
        card.setAttribute("aria-label", "Hidden card");

        card.addEventListener("click", () => flipCard(card));

        grid.appendChild(card);
    });
}

function flipCard(card) {
    if (
        lockBoard ||
        card.classList.contains("flipped") ||
        card.classList.contains("matched")
    ) return;

    startTimer();

    card.classList.add("flipped");
    card.textContent = card.dataset.emoji;
    card.setAttribute("aria-label", card.dataset.emoji);

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    moves++;

    movesDisplay.textContent = moves;

    if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matches++;
        matchesDisplay.textContent = matches;

        message.textContent = "🎉 Great! Pair matched!";

        firstCard = null;
        secondCard = null;

        if (matches === 8) {
            clearInterval(timer);
            message.textContent =
                `🏆 You Won! ${moves} moves in ${seconds} seconds!`;
        }

    } else {
        lockBoard = true;
        message.textContent = "Not a match! Try again.";

        setTimeout(() => {
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            firstCard.textContent = "❓";
            secondCard.textContent = "❓";

            firstCard.setAttribute("aria-label", "Hidden card");
            secondCard.setAttribute("aria-label", "Hidden card");

            firstCard = null;
            secondCard = null;
            lockBoard = false;
        }, 900);
    }
}

document.getElementById("restart")
    .addEventListener("click", createGame);

createGame();
