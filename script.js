const buttons = document.querySelectorAll("button");

const messages = {
    life: [
        "Hayatın değişti. Artık daha boktan bir hayatın var abla 🥀"
    ],

    diva: [
        "Orospu Beyonce konseyi dağıttı gitti. Şimdilik konsey yok maalesef."
    ],

    drama: [
        "MADİLİK BAŞLATILDI. 5 dk içinde WhatsApp'a bak. 😈"
    ]
};

function showMessage(message) {
    let box = document.getElementById("funny-message");

    if (!box) {
        box = document.createElement("div");
        box.id = "funny-message";
        document.body.appendChild(box);
    }

    box.textContent = message;
}

function randomMessage(list) {
    const index = Math.floor(Math.random() * list.length);
    return list[index];
}

buttons[0].addEventListener("click", () => {
    showMessage(randomMessage(messages.life));
});

buttons[1].addEventListener("click", () => {
    showMessage(randomMessage(messages.diva));
});

buttons[2].addEventListener("click", () => {
    showMessage(randomMessage(messages.drama));
});