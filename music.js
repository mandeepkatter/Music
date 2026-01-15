const music = [
    { songName: "25-25", url: "./Audio/25-25 - Arjan Dhillon.mp3", image: "./images/25-25.jpg" },
    { songName: "Barota", url: "./Audio/Barota.mp3", image: "./images/barota11.jpg" },
    { songName: "Fuck Em All", url: "./Audio/Fuck Em All - Sidhu Moose Wala.mp3", image: "./images/fuck-em-all.jpg" },
    { songName: "Hold on", url: "./Audio/Hold On - Arjan Dhillon.mp3", image: "./images/hold-on.webp" },
    { songName: "Malwa Block", url: "./Audio/Malwa Block - Sidhu Moose Wala.mp3", image: "./images/malwa-block.jpg" }
];

let selectedSong = 0;
let audio = new Audio();
let poster = document.querySelector("#left");
let right = document.getElementById("right");
let play = document.querySelector("#play");
let flag = 0;

let progressCointainer = document.getElementById("progressCointainer");
let progress = document.getElementById("progress");
let currentTimeE1 = document.getElementById("currentTime");
let durationE1 = document.getElementById("duration");

let backward = document.querySelector("#backward");
let forward = document.querySelector("#forward");

function main() {
    let clutter = "";
    music.forEach((element, index) => {
        clutter += `
        <div class="list" data-index="${index}">
            <img src="${element.image}" style="width:75px;height:75px;border-radius:50%;">
            <h1>${element.songName}</h1>
            <h3>03:25</h3>
        </div>`;
    });
    right.innerHTML = clutter;

    loadSong(selectedSong);
}
main();
function loadSong(index) {
    selectedSong = index;
    audio.src = music[index].url;
    poster.style.backgroundImage = `url(${music[index].image})`;
}
right.addEventListener("click", (e) => {
    const songDiv = e.target.closest(".list");
    if (!songDiv) return;

    const index = Number(songDiv.dataset.index);
    loadSong(index);
    audio.play();

    play.innerHTML = `<i class="ri-pause-large-line"></i>`;
    flag = 1;
});

play.addEventListener("click", () => {
    if (flag === 0) {
        audio.play();
        play.innerHTML = `<i class="ri-pause-large-line"></i>`;
        flag = 1;
    } else {
        audio.pause();
        play.innerHTML = `<i class="ri-play-fill"></i>`;
        flag = 0;
    }
});

backward.addEventListener("click", () => {

    selectedSong--;
    if (selectedSong < 0) {
        selectedSong = music.length - 1
    }
    loadSong(selectedSong);
    audio.play();
    play.innerHTML = `<i class="ri-pause-large-line"></i>`;
    flag = 1;
})

forward.addEventListener("click", () => {
    selectedSong++;
    if (selectedSong >= music.length) {
        selectedSong = 0;
    }

    loadSong(selectedSong);
    audio.play();
    play.innerHTML = `<i class="ri-pause-large-line"></i>`;
    flag = 1;
})

audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;

    const percent = (audio.currentTime / audio.duration) * 100;
    progress.style.width = percent + "%";

    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
});

progressContainer.addEventListener("click", (e) => {
    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;
    audio.currentTime = (clickX / width) * audio.duration;
});
