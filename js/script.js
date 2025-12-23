const tree = document.getElementById('tree');
const btn = document.getElementById('partyBtn');
const audio = document.getElementById('xmasSound');
const snowBtn = document.getElementById('snowBtn');
const body = document.body;

let isParty = false;
let isSnowing = false;

btn.addEventListener('click', async () => {
    isParty = !isParty;

    if (isParty) {
        tree.classList.add('party');
        btn.textContent = '演出停止';

        try {
            audio.currentTime = 0;
            await audio.play();
        } catch (e) {
            console.warn('Audio play was blocked:', e);
        }

    } else {
        tree.classList.remove('party');
        btn.textContent = 'クリック演出';
        
        audio.pause();
        audio.currentTime = 0;
    }
});

snowBtn.addEventListener('click', async () => {
    isSnowing = !isSnowing;

    if (isSnowing) {
        body.classList.add('snowing');
        snowBtn.textContent = '雪を止める';
    } else {
        body.classList.remove('snowing');
        snowBtn.textContent = '雪を降らす';
    }
});