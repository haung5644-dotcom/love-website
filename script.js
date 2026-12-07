function nextStage(stageId) {
    document.querySelectorAll('.box').forEach(box => {
        box.classList.remove('active');
    });

    document.getElementById(stageId).classList.add('active');
}

function showError(id) {
    document.getElementById(id).classList.add('show');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('show');
}

// Floating hearts animation
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '❤️';

    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (15 + Math.random() * 20) + 'px';
    heart.style.animationDuration = (4 + Math.random() * 4) + 's';

    document.getElementById('hearts').appendChild(heart);

    setTimeout(() => heart.remove(), 8000);
}

setInterval(createHeart, 500);
const API_URL = "https://script.google.com/macros/s/AKfycbw8HVyaD80aYrzLtgYWrFFLA9lEBZgZjLq6JxqgtZAIcGFttcFyoj5a6SLPobRTTZh51A/exec";

function sendAnswer(answer) {

    const buttons = document.querySelectorAll(
        "#final-stage .btn"
    );

    buttons.forEach(btn => btn.disabled = true);

    document.getElementById("answer-message").innerHTML =
        "မင်းရဲ့အဖြေကို ပို့နေပါတယ်... ❤️";

    fetch(API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
            "Content-Type": "text/plain"
        },
        body: JSON.stringify({
            answer: answer
        })
    });

    document.getElementById("answer-message").innerHTML =
        "အဖြေပေးလို့ ကျေးဇူးတင်ပါတယ် ❤️";
}