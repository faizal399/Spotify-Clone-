console.log("lets write java Script"); 

let playpause = document.querySelector(".play-pause-btn")
let songtime = document.querySelector(".songtime")
let songtitle = document.querySelector(".songtitle");

let volumeSlider = document.querySelector("#volume-slider")

let mutebutton = document.querySelector(".mutebutton")
let unmute = document.querySelector(".unmute")
let mute = document.querySelector(".mute")

let randombtn = document.querySelector(".randombtn");
let previousbtn = document.querySelector(".previousbtn");
let nextbtn = document.querySelector(".nextbtn");

let right=document.querySelector(".right")

let temptext = document.querySelector(".temporary-text")

let artistContainer = document.querySelector(".Artists-Container");

let audio = new Audio();

let currentPlaylist = []
let currentSongIndex = 0;

let left = document.querySelector(".left")
let menu = document.querySelector(".menu");

menu.addEventListener("click", () => {
    left.classList.toggle("show")
});



console.log(Playlists);

let playlistContainer = document.querySelector(".playlist");

Playlists.forEach((pl, index) => {
    let card = document.createElement("div");
    card.classList.add("cardContainer");
    card.innerHTML = `
        <div class="card" data-index="${index}">
            <div class="playbtn">
                <img src="/images/play-svgrepo-com.svg" alt="Play">
            </div>
            <img src="${pl.cover}" alt="Playlist Cover">
            <h2>${pl.title}</h2>
            <p>${pl.songs.length} Songs</p>
        </div>
    `;
    playlistContainer.appendChild(card);
    card.addEventListener("click", () => {
        loadplaylist(index);
    })
});


function loadplaylist(index) {
    let selectedplaylist = Playlists[index];
    currentPlaylist = selectedplaylist.songs;
    let songul = document.querySelector(".leftplaylist ul");
    songul.innerHTML = "";

    selectedplaylist.songs.forEach((song, i) => {
        let li = document.createElement("li");
        li.innerHTML = `<img src="/images/musice-note.svg" alt="music note">
                            <div class="info">
                                <div>${song.title}</div>
                            </div>
                            <div class="playnow">play now
                                <span><img class="invert" src="/images/play.svg" alt=""></span>
                            </div>`;

        li.addEventListener("click", () => {
            currentSongIndex = i;
            playsong(song.filePath, song.title);
        });

        temptext.remove();

        songul.appendChild(li);

    });

    currentSongIndex = 0;
    playsong(selectedplaylist.songs[0].filePath, selectedplaylist.songs[0].title);
}


function playsong(songURL, songTitle) {
    audio.src = songURL;
    audio.play().then(() => {
        console.log("playing ", songURL)
    }).catch((err) => {
        console.log("not playing", err)
    });
    songtitle.textContent = songTitle;
    playpause.src = "images/pause.svg"

    document.querySelectorAll(".leftplaylist ul li").forEach((li, index) => {
        if (index === currentSongIndex) {
            li.classList.add("playing");
        }
        else {
            li.classList.remove("playing");

        }
    })
}



function randomsong() {
    if (currentPlaylist.length > 0) {
        currentSongIndex = Math.floor(Math.random() * currentPlaylist.length)
        let song = currentPlaylist[currentSongIndex];
        playsong(song.filePath, song.title);
    }
}
function nextSong() {
    if (currentPlaylist.length > 0) {
        currentSongIndex = (currentSongIndex + 1) % currentPlaylist.length;
        let song = currentPlaylist[currentSongIndex];
        playsong(song.filePath, song.title);
    }

}
function previousSong() {
    if (currentPlaylist.length > 0) {
        currentSongIndex = (currentSongIndex - 1 + currentPlaylist.length) % currentPlaylist.length;
        let song = currentPlaylist[currentSongIndex];
        playsong(song.filePath, song.title);
    }

}

function playpausesong() {
    if (audio.paused) {
        audio.play();

        playpause.src = "images/pause.svg"
    }
    else {
        audio.pause();

        playpause.src = "images/play.svg"
    }
}
function updatevolumebg() {

    let volumeProgress = volumeSlider.value * 100;

    volumeSlider.style.background = `linear-gradient(to right, #1db954 0%, #1db954 ${volumeProgress}%, #444 ${volumeProgress}%, #444 100%)`;

}

function volumemute() {
    if (audio.volume <= 0) {
        unmute.style.display = "none"
        mute.style.display = "inline"
    }
    else {
        unmute.style.display = "inline"
        mute.style.display = "none"
    }
}

function volumeUP() {

    // event.preventDefault();
    audio.volume = Math.max(audio.volume + 0.1, 0);
    volumeSlider.value = audio.volume;
    updatevolumebg();
    volumemute()

}

function volumeDown() {


    audio.volume = Math.min(audio.volume - 0.1, 1);
    volumeSlider.value = audio.volume;
    updatevolumebg();
    volumemute()

}

async function main() {


    audio.addEventListener("ended", () => {
        console.log("song ended next song playing")
        nextSong();
    })

    nextbtn.addEventListener("click", () => {
        nextSong();
    })
    previousbtn.addEventListener("click", () => {
        previousSong()
    })
    randombtn.addEventListener("click", () => {
        randomsong()
    })


    artists.forEach((artist) => {
        let ArtistCard = document.createElement("div");
        ArtistCard.classList.add("Artists-Card");

        let Acard = document.createElement("div");
        Acard.classList.add("card");

        ArtistCard.innerHTML = `<div class="playbtn">
                                <img src="/images/play-svgrepo-com.svg" alt="">
                            </div>
                            <img src="${artist.img}" alt="">
                            <h2>${artist.name}</h2>`

        artistContainer.appendChild(Acard);
        Acard.appendChild(ArtistCard);

    })


    let seekbar = document.querySelector("#seekbar");

    console.log(audio.currentTime);
    audio.addEventListener("loadedmetadata", () => {
        seekbar.max = audio.duration;
        let totalTime = formatTime(audio.duration);

        audio.addEventListener("timeupdate", () => {
            seekbar.value = audio.currentTime;


            let currentTime = formatTime(audio.currentTime);
            songtime.textContent = `${currentTime}/${totalTime}`

            let progress = (audio.currentTime / audio.duration) * 100;
            seekbar.style.background = `linear-gradient(to right, #1db954 0%, #1db954 ${progress}%, #444 ${progress}%, #444 100%)`;
        })
        setInterval(() => {
            let ctime = audio.currentTime;
            let time = Math.floor(ctime);
            console.log(time)
        }, 500)


        function formatTime(seconds) {
            let minute = Math.floor(seconds / 60).toString().padStart(2, "0");
            let second = Math.floor(seconds % 60).toString().padStart(2, "0");
            return `${minute}:${second}`
        }

    })




    audio.addEventListener("timeupdate", () => {
        seekbar.value = audio.currentTime;
    })

    seekbar.addEventListener("input", () => {
        audio.currentTime = seekbar.value;
    })


    volumeSlider.value = audio.volume;

    let initialvolume = audio.volume * 100;

    volumeSlider.style.background = `linear-gradient(to right, #1db954 0%, #1db954 ${initialvolume}%, #444 ${initialvolume}%, #444 100%)`;

    volumeSlider.addEventListener("input", (e) => {
        audio.volume = e.target.value;
        updatevolumebg()

        volumemute()
    });





    mutebutton.addEventListener("click", () => {
        let previousVolume = audio.volume
        audio.muted = !audio.muted;
        if (audio.muted) {
            unmute.style.display = "none"
            mute.style.display = "inline"
            volumeSlider.value = 0
            volumeSlider.style.background = "#000"
        } else {
            unmute.style.display = "inline"
            mute.style.display = "none"
            volumeSlider.value = previousVolume;

            updatevolumebg()

        }
    })
    // updatevolumebg();

    console.log(audio.played)


    playpause.addEventListener("click", () => {
        playpausesong();
    })

    window.addEventListener("keydown", (event) => {
        switch (event.code) {
            case "Space":
                event.preventDefault();
                playpausesong();
                break;
            case "ArrowRight":
                event.preventDefault();
                nextSong();
                break;
            case "ArrowLeft":
                event.preventDefault();
                previousSong();
                break;
            case "ArrowUp":
                event.preventDefault();
                volumeUP();
                break;
            case "ArrowDown":
                event.preventDefault();
                volumeDown();
                break;
        }
    });

}

main();

