
const counter = document.querySelector("#counter");
const btnincr = document.querySelector("#btnincr");
const btnDecr = document.querySelector("#btnDecr");
const btnReset = document.querySelector("#btnReset");
const sticker = document.querySelector("#sticker");

let currentvalue = 0;

// stickers for milestones
const stickers = {
    10: "🎉👌",
    20: "🥳🔥",
    30: "🌟👏",
    40: "🏅💯",
    50: "🎊🙌",
    100:"🏆🎉🎉"
};

function updateDisplay() {
    counter.innerHTML = currentvalue;

    if (stickers[currentvalue]) {
        counter.style.color = "red";
        sticker.innerHTML = stickers[currentvalue];
    } else {
        counter.style.color = "black";
        sticker.innerHTML = "";
    }
}

btnincr.addEventListener("click", () => {
    currentvalue++;
    updateDisplay();
});

btnDecr.addEventListener("click", () => {
    if (currentvalue > 0) {
        currentvalue--;
        updateDisplay();
    }
});

btnReset.addEventListener("click", () => {
    currentvalue = 0;
    updateDisplay();
});