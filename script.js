const reelLeft = document.getElementById('reelLeft');
const reelRight = document.getElementById('reelRight');
const playBtn = document.getElementById('playBtn');
const stopBtn = document.getElementById('stopBtn');
const audio = document.getElementById('audioPlayer');

let isPlaying = false;

playBtn.addEventListener('click', () => {
    if (!isPlaying) {
        // Запуск аудио
        audio.play().catch(error => console.error("Playback failed:", error));
        
        // Запуск анимации катушек
        reelLeft.classList.add('spinning');
        reelRight.classList.add('spinning');
        
        playBtn.textContent = '❚❚ Pause';
        isPlaying = true;
    } else {
        // Пауза
        audio.pause();
        
        // Остановка анимации
        reelLeft.classList.remove('spinning');
        reelRight.classList.remove('spinning');
        
        playBtn.textContent = '▶ Play';
        isPlaying = false;
    }
});

stopBtn.addEventListener('click', () => {
    audio.pause();
    audio.currentTime = 0;
    
    reelLeft.classList.remove('spinning');
    reelRight.classList.remove('spinning');
    
    playBtn.textContent = '▶ Play';
    isPlaying = false;
});

audio.addEventListener('ended', () => {
    reelLeft.classList.remove('spinning');
    reelRight.classList.remove('spinning');
    playBtn.textContent = '▶ Play';
    isPlaying = false;
});