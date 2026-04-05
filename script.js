// ========== العناصر المتطايرة ==========
const floatingContainer = document.createElement('div');
floatingContainer.className = 'floating-container';
floatingContainer.style.position = 'fixed';
floatingContainer.style.top = '0';
floatingContainer.style.left = '0';
floatingContainer.style.width = '100%';
floatingContainer.style.height = '100%';
floatingContainer.style.pointerEvents = 'none';
floatingContainer.style.zIndex = '1000';
document.body.appendChild(floatingContainer);

function createFloatingEmoji(side) {
    const emojis = ['❤️', '🍓', '❤️', '🍓', '❤️', '🍓', '💖', '🍓'];
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    const item = document.createElement('div');
    item.className = 'floating-item';
    item.textContent = emoji;
    let startX, startY, endX, endY;
    if (side === 'right') {
        startX = window.innerWidth - 30;
        startY = window.innerHeight - 50;
        endX = startX - 100 - Math.random() * 100;
        endY = startY - 150 - Math.random() * 100;
    } else {
        startX = 20;
        startY = 20;
        endX = startX + 80 + Math.random() * 100;
        endY = startY + 120 + Math.random() * 100;
    }
    item.style.left = startX + 'px';
    item.style.top = startY + 'px';
    item.style.setProperty('--x-end', (endX - startX) + 'px');
    item.style.setProperty('--y-end', (endY - startY) + 'px');
    floatingContainer.appendChild(item);
    setTimeout(() => item.remove(), 1200);
}

// ========== المتغيرات العامة ==========
const lockScreen = document.getElementById('lockScreen');
const gameScreen = document.getElementById('gameScreen');
const songsScreen = document.getElementById('songsScreen');
const storyScreen = document.getElementById('storyScreen');
const loveCounterScreenNew = document.getElementById('loveCounterScreenNew');
const cardsScreen = document.getElementById('cardsScreen');
const finalLoveScreen = document.getElementById('finalLoveScreen');
const backButton = document.getElementById('backButton');

let currentStage = 'lock';
let heartsCollected = 0;
let activeHearts = [];
let heartFallInterval = null;
let selectedSong = false;
let storyTypingStarted = false;
let currentCardIndex = 0;
let totalCardsCount = 8;
let cardsData = [];
let counterInterval = null;
let floatingBgInterval = null;

const stagesOrder = ['lock', 'game', 'songs', 'story', 'loveCounter', 'cards', 'final'];

function showStage(stageName) {
    lockScreen.style.display = 'none';
    gameScreen.style.display = 'none';
    songsScreen.style.display = 'none';
    storyScreen.style.display = 'none';
    loveCounterScreenNew.style.display = 'none';
    cardsScreen.style.display = 'none';
    finalLoveScreen.style.display = 'none';
    
    switch(stageName) {
        case 'lock':
            lockScreen.style.display = 'flex';
            backButton.style.display = 'none';
            break;
        case 'game':
            gameScreen.style.display = 'block';
            backButton.style.display = 'flex';
            break;
        case 'songs':
            songsScreen.style.display = 'flex';
            backButton.style.display = 'flex';
            break;
        case 'story':
            storyScreen.style.display = 'flex';
            backButton.style.display = 'flex';
            break;
        case 'loveCounter':
            loveCounterScreenNew.style.display = 'flex';
            backButton.style.display = 'flex';
            startLoveCounter();
            startFloatingHeartsBackground();
            break;
        case 'cards':
            cardsScreen.style.display = 'flex';
            backButton.style.display = 'flex';
            startCardsPhase();
            break;
        case 'final':
            finalLoveScreen.style.display = 'flex';
            backButton.style.display = 'flex';
            stopLoveCounter();
            stopFloatingHeartsBackground();
            break;
    }
    currentStage = stageName;
}

// زر الرجوع
if (backButton) {
    backButton.addEventListener('click', () => {
        const currentIndex = stagesOrder.indexOf(currentStage);
        if (currentIndex > 0) {
            const prevStage = stagesOrder[currentIndex - 1];
            
            if (currentStage === 'game') {
                if (heartFallInterval) clearInterval(heartFallInterval);
                activeHearts.forEach(h => { if(h && h.remove) h.remove(); });
                activeHearts = [];
            }
            if (currentStage === 'songs') {
                selectedSong = false;
                const continueDiv = document.getElementById('continueToStoryBtn');
                if (continueDiv) continueDiv.style.display = 'none';
            }
            if (currentStage === 'story') {
                storyTypingStarted = false;
                const textSide = document.querySelector('.story-text-side');
                const imageSide = document.querySelector('.story-image-side');
                if (textSide) textSide.classList.remove('show');
                if (imageSide) imageSide.classList.remove('show');
                const afterMsg = document.getElementById('storyAfterMessage');
                if (afterMsg) afterMsg.style.display = 'none';
                const cursor = document.getElementById('blinkingCursor');
                if (cursor) cursor.style.display = 'inline-block';
            }
            if (currentStage === 'loveCounter') {
                stopLoveCounter();
                stopFloatingHeartsBackground();
            }
            if (currentStage === 'cards') {
                currentCardIndex = 0;
            }
            
            showStage(prevStage);
            
            if (prevStage === 'game') {
                startGamePhase();
            }
            if (prevStage === 'story') {
                storyTypingStarted = false;
                setTimeout(() => startStoryTypewriter(), 100);
            }
        }
    });
}

// ========== المرحلة الأولى ==========
const passwordInput = document.getElementById('passwordInput');
const unlockBtn = document.getElementById('unlockBtn');
const errorMsg = document.getElementById('errorMsg');

if (passwordInput) {
    passwordInput.addEventListener('input', (e) => {
        if (e.target.value.length > 0) {
            for (let i = 0; i < 8; i++) {
                setTimeout(() => {
                    createFloatingEmoji('right');
                    createFloatingEmoji('left');
                }, i * 60);
            }
        }
    });
}

function checkPassword() {
    const enteredPassword = passwordInput.value.trim();
    if (enteredPassword.toLowerCase() === "doaa") {
        errorMsg.style.display = 'none';
        const heartBg = document.getElementById('heartBg');
        if (heartBg) {
            heartBg.style.transition = 'all 0.8s ease-out';
            heartBg.style.transform = 'translateY(-100vh) rotate(360deg)';
            heartBg.style.opacity = '0';
        }
        setTimeout(() => {
            showStage('game');
            startGamePhase();
        }, 800);
    } else {
        errorMsg.style.display = 'block';
        errorMsg.textContent = '🔐 الباسورد غلط ياحببتي 😂❤️';
        passwordInput.value = '';
        passwordInput.focus();
        for (let i = 0; i < 12; i++) {
            setTimeout(() => {
                createFloatingEmoji('right');
                createFloatingEmoji('left');
            }, i * 70);
        }
        setTimeout(() => errorMsg.style.display = 'none', 2500);
    }
}

if (unlockBtn) unlockBtn.addEventListener('click', checkPassword);
if (passwordInput) {
    passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkPassword();
    });
}

// ========== المرحلة الثانية ==========
function playPopSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.frequency.value = 880;
        gainNode.gain.value = 0.08;
        oscillator.start();
        gainNode.gain.exponentialRampToValueAtTime(0.00001, audioContext.currentTime + 0.2);
        oscillator.stop(audioContext.currentTime + 0.2);
    } catch(e) { console.log("Sound error"); }
}

const loveMessages = ['❤️ بحبك', '💖 يا روحي', '🍓 قلبي', '💕 حياتي', '✨ حبيبي', '🌟 عمري'];

function createFallingHeart() {
    const container = document.getElementById('fallingHeartsContainer');
    if (!container) return;
    const heart = document.createElement('div');
    heart.classList.add('falling-heart');
    heart.innerHTML = '❤️';
    heart.style.left = (Math.random() * (window.innerWidth - 80)) + 'px';
    const duration = 3 + Math.random() * 3;
    heart.style.animation = `fallRandom ${duration}s ease-in forwards`;
    heart.style.animationDelay = Math.random() + 's';
    heart.addEventListener('click', () => {
        playPopSound();
        const rect = heart.getBoundingClientRect();
        const randomMsg = loveMessages[Math.floor(Math.random() * loveMessages.length)];
        heart.innerHTML = randomMsg;
        heart.style.fontSize = '0.9rem';
        heart.style.whiteSpace = 'nowrap';
        heart.style.background = 'rgba(0,0,0,0.7)';
        heart.style.padding = '5px 12px';
        heart.style.borderRadius = '30px';
        heart.style.border = '1px solid #ff6680';
        heart.style.pointerEvents = 'none';
        heart.style.animation = 'none';
        heart.style.top = rect.top + 'px';
        heart.style.left = rect.left + 'px';
        heart.style.position = 'fixed';
        heartsCollected++;
        const counter = document.getElementById('heartCounter');
        if (counter) counter.innerHTML = `❤️ ${heartsCollected} / 5`;
        if (heartsCollected === 5) {
            clearInterval(heartFallInterval);
            const bigMsg = document.getElementById('bigMessage');
            if (bigMsg) {
                bigMsg.innerHTML = '🎉 كسبتي قلبي كله ❤️🎉';
                bigMsg.style.display = 'block';
            }
            setTimeout(() => {
                if (bigMsg) bigMsg.style.display = 'none';
                const finalMsg = document.getElementById('finalMessage');
                if (finalMsg) finalMsg.style.display = 'flex';
                activeHearts.forEach(h => { if(h && h.remove) h.remove(); });
            }, 2500);
        }
        setTimeout(() => { if(heart && heart.remove) heart.remove(); }, 600);
    });
    container.appendChild(heart);
    activeHearts.push(heart);
    setTimeout(() => {
        if (heart && heart.parentNode) heart.remove();
        activeHearts = activeHearts.filter(h => h !== heart);
    }, duration * 1000);
}

function startGamePhase() {
    heartsCollected = 0;
    const counter = document.getElementById('heartCounter');
    if (counter) counter.innerHTML = '❤️ 0 / 5';
    const textEl = document.getElementById('typewriterText');
    if (!textEl) return;
    const fullText = "امسكي القلوب دي 😉";
    textEl.innerHTML = '';
    let i = 0;
    const tw = setInterval(() => {
        if (i < fullText.length) {
            textEl.innerHTML += fullText[i];
            i++;
        } else {
            clearInterval(tw);
            if (heartFallInterval) clearInterval(heartFallInterval);
            heartFallInterval = setInterval(() => {
                if (heartsCollected < 5) createFallingHeart();
            }, 700);
        }
    }, 120);
    const goBtn = document.getElementById('goToSongsBtn');
    if (goBtn) {
        goBtn.removeEventListener('click', goBtn._listener);
        goBtn._listener = () => {
            if (heartFallInterval) clearInterval(heartFallInterval);
            showStage('songs');
        };
        goBtn.addEventListener('click', goBtn._listener);
    }
}

// ========== المرحلة الثالثة ==========
const songCards = document.querySelectorAll('.song-card');
const continueDiv = document.getElementById('continueToStoryBtn');
if (songCards.length > 0) {
    songCards.forEach(card => {
        const selectBtn = card.querySelector('.select-song-btn');
        const audio = card.querySelector('.song-audio');
        if (selectBtn) {
            selectBtn.addEventListener('click', () => {
                songCards.forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                selectedSong = true;
                if (audio && audio.src) {
                    document.querySelectorAll('.song-audio').forEach(a => a.pause());
                    audio.play();
                    setTimeout(() => audio.pause(), 5000);
                }
                if (continueDiv) continueDiv.style.display = 'block';
            });
        }
    });
}

const nextToStoryBtn = document.querySelector('#continueToStoryBtn .next-btn');
if (nextToStoryBtn) {
    nextToStoryBtn.addEventListener('click', () => {
        if (selectedSong) {
            showStage('story');
            startStoryTypewriter();
        } else {
            alert('💕 اختاري أغنية أولاً يا حبيبتي 💕');
        }
    });
}

// ========== المرحلة الرابعة ==========
function playTypingSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.frequency.value = 800;
        gainNode.gain.value = 0.03;
        oscillator.start();
        gainNode.gain.exponentialRampToValueAtTime(0.00001, audioContext.currentTime + 0.05);
        oscillator.stop(audioContext.currentTime + 0.05);
    } catch(e) {}
}

function startStoryTypewriter() {
    if (storyTypingStarted) return;
    storyTypingStarted = true;
    const textSide = document.querySelector('.story-text-side');
    const imageSide = document.querySelector('.story-image-side');
    if (textSide) textSide.classList.add('show');
    if (imageSide) imageSide.classList.add('show');
    const storyText = "في اليوم ده... كان كل حاجة مختلفة. 💕\n\nكنت واقف قدامك، وقلبي بينبض زي المجنون. 🌟\n\nوفجأة... قربت منك، وقلتلك الكلمة اللي غيرت حياتي.\n\nمن يومها وإنتي نور حياتي وبهجتي. ❤️\n\nكل لحظة معاكي بتخليني أحبك أكتر.\n\nأنتي أجمل هدية جاتلي في الدنيا. 💖";
    const typewriterEl = document.getElementById('storyTypewriter');
    const cursor = document.getElementById('blinkingCursor');
    if (!typewriterEl) return;
    typewriterEl.innerHTML = '';
    let i = 0;
    function typeNext() {
        if (i < storyText.length) {
            if (storyText[i] === '\n') {
                typewriterEl.innerHTML += '<br>';
            } else {
                typewriterEl.innerHTML += storyText[i];
            }
            playTypingSound();
            i++;
            setTimeout(typeNext, 45);
        } else {
            if (cursor) cursor.style.display = 'none';
            setTimeout(() => {
                const afterMsg = document.getElementById('storyAfterMessage');
                if (afterMsg) afterMsg.style.display = 'block';
            }, 1500);
        }
    }
    typeNext();
}

const storyYesBtn = document.getElementById('storyYesButton');
if (storyYesBtn) {
    storyYesBtn.addEventListener('click', () => {
        showStage('loveCounter');
    });
}

// ========== المرحلة الخامسة: عداد الحب المتطور ==========
function updateLoveCounter() {
    const startDate = new Date(2024, 0, 1);
    const now = new Date();
    let diff = now - startDate;
    if (diff < 0) diff = 0;
    
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const months = Math.floor(days / 30.44);
    const years = Math.floor(months / 12);
    
    const remainingDays = Math.floor(days % 30.44);
    const remainingMonths = Math.floor(months % 12);
    const remainingHours = hours % 24;
    const remainingMinutes = minutes % 60;
    const remainingSeconds = seconds % 60;
    
    updateNumberWithAnimation('yearsCount', years);
    updateNumberWithAnimation('monthsCount', remainingMonths);
    updateNumberWithAnimation('daysCount', remainingDays);
    updateNumberWithAnimation('hoursCount', remainingHours);
    updateNumberWithAnimation('minutesCount', remainingMinutes);
    updateNumberWithAnimation('secondsCount', remainingSeconds);
    
    createTinyHeart();
}

function updateNumberWithAnimation(elementId, newValue) {
    const element = document.getElementById(elementId);
    if (!element) return;
    const oldValue = parseInt(element.innerText);
    if (oldValue !== newValue) {
        element.classList.add('number-pulse');
        setTimeout(() => element.classList.remove('number-pulse'), 300);
    }
    element.innerText = newValue;
}

function createTinyHeart() {
    const heart = document.createElement('div');
    heart.className = 'tiny-heart';
    heart.innerHTML = ['❤️', '💖', '💗', '💕', '🍓'][Math.floor(Math.random() * 5)];
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.bottom = '20px';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
}

function startLoveCounter() {
    if (counterInterval) clearInterval(counterInterval);
    updateLoveCounter();
    counterInterval = setInterval(updateLoveCounter, 1000);
}

function stopLoveCounter() {
    if (counterInterval) {
        clearInterval(counterInterval);
        counterInterval = null;
    }
}

function startFloatingHeartsBackground() {
    const container = document.getElementById('floatingHeartsBg');
    if (!container) return;
    if (floatingBgInterval) clearInterval(floatingBgInterval);
    
    function addFloatingHeart() {
        const heart = document.createElement('div');
        heart.className = 'floating-heart-bg';
        heart.innerHTML = ['❤️', '💖', '💗', '🍓'][Math.floor(Math.random() * 4)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (0.8 + Math.random() * 1.5) + 'rem';
        heart.style.animationDuration = (5 + Math.random() * 8) + 's';
        heart.style.animationDelay = Math.random() * 5 + 's';
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 13000);
    }
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => addFloatingHeart(), i * 300);
    }
    floatingBgInterval = setInterval(addFloatingHeart, 2000);
}

function stopFloatingHeartsBackground() {
    if (floatingBgInterval) {
        clearInterval(floatingBgInterval);
        floatingBgInterval = null;
    }
}

// زر الانتقال من العداد للكروت
const nextToCardsBtn = document.getElementById('nextToCardsBtn');
if (nextToCardsBtn) {
    nextToCardsBtn.addEventListener('click', () => {
        stopLoveCounter();
        stopFloatingHeartsBackground();
        showStage('cards');
    });
}

// ========== المرحلة السادسة: كروت الذكريات ==========
function initCardsData() {
    cardsData = [
        { img: "https://placehold.co/600x400/ff3366/white?text=ذكرى+1", message: "أول مرة شفتك فيها... كانت أجمل لحظة في حياتي 💕" },
        { img: "https://placehold.co/600x400/ff4466/white?text=ذكرى+2", message: "أول خروج بينا... ضحكتي لسة في وداني 😍" },
        { img: "https://placehold.co/600x400/ff5588/white?text=ذكرى+3", message: "أول هدية جبتلك... فرحتك كانت أهم حاجة عندي 🎁" },
        { img: "https://placehold.co/600x400/ff6699/white?text=ذكرى+4", message: "أول مرة قولتلك بحبك... قلبي كان هينطق من الفرحة ❤️" },
        { img: "https://placehold.co/600x400/ff77aa/white?text=ذكرى+5", message: "أجمل يوم في حياتي... يوم ما قبلتيني 💋" },
        { img: "https://placehold.co/600x400/ff88bb/white?text=ذكرى+6", message: "ضحكتك دي... بتخليني أنسى الدنيا كلها 😊" },
        { img: "https://placehold.co/600x400/ff99cc/white?text=ذكرى+7", message: "كل لحظة معاكي بتبقى ذكرى... بس دي كانت خاصة جدًا ✨" },
        { img: "https://placehold.co/600x400/ffaadd/white?text=ذكرى+8", message: "وآخر ذكرى... مش آخر حب... ده بداية لكل حب ❤️🔥" }
    ];
}

function playFlipSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.frequency.value = 440;
        gainNode.gain.value = 0.06;
        oscillator.start();
        gainNode.gain.exponentialRampToValueAtTime(0.00001, audioContext.currentTime + 0.15);
        oscillator.stop(audioContext.currentTime + 0.15);
    } catch(e) {}
}

function playWhooshSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.frequency.value = 220;
        gainNode.gain.value = 0.05;
        oscillator.start();
        gainNode.gain.exponentialRampToValueAtTime(0.00001, audioContext.currentTime + 0.12);
        oscillator.stop(audioContext.currentTime + 0.12);
    } catch(e) {}
}

function createBurstHearts(x, y) {
    for (let i = 0; i < 12; i++) {
        const heart = document.createElement('div');
        heart.classList.add('burst-heart');
        heart.innerHTML = ['❤️', '💖', '💗', '💕'][Math.floor(Math.random() * 4)];
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        const angle = Math.random() * Math.PI * 2;
        const distance = 40 + Math.random() * 80;
        const xMove = Math.cos(angle) * distance;
        const yMove = Math.sin(angle) * distance;
        heart.style.setProperty('--x', xMove + 'px');
        heart.style.setProperty('--y', yMove + 'px');
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 700);
    }
}

function updateHeartMeter() {
    const meterIcons = document.getElementById('heartMeterIcons');
    if (!meterIcons) return;
    let html = '';
    for (let i = 0; i < totalCardsCount; i++) {
        if (i <= currentCardIndex) {
            html += '<span class="lit">❤️</span> ';
        } else {
            html += '<span class="dim">❤️</span> ';
        }
    }
    meterIcons.innerHTML = html;
}

function loadCard(index) {
    const card = cardsData[index];
    if (!card) return;
    const frontImage = document.getElementById('cardFrontImage');
    const backMessage = document.getElementById('cardBackMessage');
    const currentNum = document.getElementById('currentCardNum');
    if (frontImage) frontImage.src = card.img;
    if (backMessage) backMessage.innerHTML = card.message;
    if (currentNum) currentNum.innerText = index + 1;
    updateHeartMeter();
    const flipCard = document.getElementById('flipCard');
    if (flipCard) flipCard.classList.remove('flipped');
}

function setupFlipCardEvents() {
    const flipCard = document.getElementById('flipCard');
    const nextBtn = document.getElementById('nextCardBtn');
    
    if (!flipCard) return;
    
    const newFlipCard = flipCard.cloneNode(true);
    flipCard.parentNode.replaceChild(newFlipCard, flipCard);
    
    newFlipCard.addEventListener('click', (e) => {
        if (e.target === nextBtn || (nextBtn && nextBtn.contains(e.target))) return;
        if (!newFlipCard.classList.contains('flipped')) {
            newFlipCard.classList.add('flipped');
            playFlipSound();
            const rect = newFlipCard.getBoundingClientRect();
            createBurstHearts(rect.left + rect.width / 2, rect.top + rect.height / 2);
        }
    });
    
    if (nextBtn) {
        const newNextBtn = nextBtn.cloneNode(true);
        nextBtn.parentNode.replaceChild(newNextBtn, nextBtn);
        newNextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (currentCardIndex + 1 < totalCardsCount) {
                playWhooshSound();
                currentCardIndex++;
                loadCard(currentCardIndex);
                updateHeartMeter();
                const flipCardEl = document.getElementById('flipCard');
                if (flipCardEl) flipCardEl.classList.remove('flipped');
            } else {
                showStage('final');
            }
        });
    }
}

function startCardsPhase() {
    initCardsData();
    currentCardIndex = 0;
    loadCard(0);
    setupFlipCardEvents();
}

// ========== المرحلة السابعة: زر الإعادة ==========
const restartBtn = document.getElementById('restartBtn');
if (restartBtn) {
    restartBtn.addEventListener('click', () => {
        stopLoveCounter();
        stopFloatingHeartsBackground();
        lockScreen.style.display = 'flex';
        finalLoveScreen.style.display = 'none';
        if (passwordInput) passwordInput.value = '';
        heartsCollected = 0;
        currentCardIndex = 0;
        storyTypingStarted = false;
        selectedSong = false;
        currentStage = 'lock';
        backButton.style.display = 'none';
        const heartBg = document.getElementById('heartBg');
        if (heartBg) {
            heartBg.style.transform = 'translateY(0) rotate(0deg)';
            heartBg.style.opacity = '1';
        }
    });
}

console.log("✅ كل المراحل جاهزة - موقع الحب شغال 100%");