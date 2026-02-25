// Song Data
const playlist = [
    {
        title: "Lost in the City",
        artist: "Neon Nights",
        cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2070&auto=format&fit=crop",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        title: "Summer Breeze",
        artist: "Island Vibes",
        cover: "https://images.unsplash.com/photo-1459749411177-042180ce6742?q=80&w=2070&auto=format&fit=crop",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        title: "Midnight Drive",
        artist: "Synth Runner",
        cover: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=2040&auto=format&fit=crop",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    {
        title: "Mountain Path",
        artist: "Acoustic Dreams",
        cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
    },
    {
        title: "Deep Focus",
        artist: "Lo-Fi Master",
        cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2070&auto=format&fit=crop",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
    }
];

// State
let currentSongIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;

// Elements
const audio = document.getElementById('audio-element');
const playPauseBtn = document.getElementById('play-pause-btn');
const playIcon = document.getElementById('play-icon');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const shuffleBtn = document.getElementById('shuffle-btn');
const repeatBtn = document.getElementById('repeat-btn');

const songTitle = document.getElementById('song-title');
const artistName = document.getElementById('artist-name');
const albumArt = document.getElementById('album-art');
const albumWrapper = document.getElementById('album-wrapper');

const progressWrapper = document.getElementById('progress-wrapper');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');

const volumeWrapper = document.getElementById('volume-wrapper');
const volumeSlider = document.getElementById('volume-slider');

const playlistToggle = document.getElementById('playlist-toggle');
const playlistPanel = document.getElementById('playlist-panel');
const closePlaylist = document.getElementById('close-playlist');
const songList = document.getElementById('song-list');

// Initialize
function init() {
    loadSong(playlist[currentSongIndex]);
    renderPlaylist();
    updateVolumeUI();
}

// Load Song
function loadSong(song) {
    songTitle.innerText = song.title;
    artistName.innerText = song.artist;
    albumArt.src = song.cover;
    audio.src = song.src;

    // Add active class in playlist
    updateActivePlaylist();
}

// Play/Pause
function togglePlay() {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
}

function playSong() {
    isPlaying = true;
    audio.play();
    albumWrapper.classList.add('playing');
    // Update Lucide Icon
    playPauseBtn.innerHTML = '<i data-lucide="pause"></i>';
    lucide.createIcons();
}

function pauseSong() {
    isPlaying = false;
    audio.pause();
    albumWrapper.classList.remove('playing');
    playPauseBtn.innerHTML = '<i data-lucide="play"></i>';
    lucide.createIcons();
}

// Next/Prev
function nextSong() {
    if (isShuffle) {
        currentSongIndex = Math.floor(Math.random() * playlist.length);
    } else {
        currentSongIndex = (currentSongIndex + 1) % playlist.length;
    }
    loadSong(playlist[currentSongIndex]);
    if (isPlaying) playSong();
}

function prevSong() {
    currentSongIndex--;
    if (currentSongIndex < 0) {
        currentSongIndex = playlist.length - 1;
    }
    loadSong(playlist[currentSongIndex]);
    if (isPlaying) playSong();
}

// Progress Updates
function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    if (isNaN(duration)) return;

    const progressPercent = (currentTime / duration) * 100;
    progressBar.style.width = `${progressPercent}%`;

    // Time update
    currentTimeEl.innerText = formatTime(currentTime);
    durationEl.innerText = formatTime(duration);
}

function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    if (isNaN(duration)) return;

    audio.currentTime = (clickX / width) * duration;
}

function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
}

// Volume
function setVolume(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const vol = clickX / width;
    audio.volume = Math.max(0, Math.min(1, vol));
    updateVolumeUI();
}

function updateVolumeUI() {
    volumeSlider.style.width = `${audio.volume * 100}%`;
}

// Playlist UI
function renderPlaylist() {
    songList.innerHTML = '';
    playlist.forEach((song, index) => {
        const li = document.createElement('li');
        li.className = `song-item ${index === currentSongIndex ? 'active' : ''}`;
        li.innerHTML = `
            <img src="${song.cover}" class="song-item-img">
            <div class="song-item-info">
                <div class="song-name">${song.title}</div>
                <div class="song-artist">${song.artist}</div>
            </div>
        `;
        li.addEventListener('click', () => {
            currentSongIndex = index;
            loadSong(playlist[currentSongIndex]);
            playSong();
        });
        songList.appendChild(li);
    });
}

function updateActivePlaylist() {
    const items = songList.querySelectorAll('.song-item');
    items.forEach((item, index) => {
        if (index === currentSongIndex) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Event Listeners
playPauseBtn.addEventListener('click', togglePlay);
prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);

audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('ended', () => {
    if (isRepeat) {
        audio.currentTime = 0;
        playSong();
    } else {
        nextSong();
    }
});

progressWrapper.addEventListener('click', setProgress);
volumeWrapper.addEventListener('click', setVolume);

playlistToggle.addEventListener('click', () => {
    playlistPanel.classList.add('open');
});

closePlaylist.addEventListener('click', () => {
    playlistPanel.classList.remove('open');
});

shuffleBtn.addEventListener('click', () => {
    isShuffle = !isShuffle;
    shuffleBtn.style.color = isShuffle ? 'var(--primary-color)' : 'var(--text-main)';
});

repeatBtn.addEventListener('click', () => {
    isRepeat = !isRepeat;
    repeatBtn.style.color = isRepeat ? 'var(--primary-color)' : 'var(--text-main)';
});

// Run Init
init();
