
// WOORDEN EN UITLEG //
const words = [
    "Schaarste",
    "Urgentie",
    "Social proof",
    "Autoriteit",
    "Sympathie",
    "Storytelling",
    "FOMO",
    "Herhaling",
    "Wederkerigheid",
    "Native advertising"
];

const explanations = {
    "Schaarste": "Het gevoel creëren dat een product bijna niet meer beschikbaar is.\nVoorbeeld: ‘Er zijn nog maar 10 exemplaren beschikbaar!’",

    "Urgentie": "Volgers onder druk zetten om snel iets te kopen.\nVoorbeeld: ‘Mijn kortingscode is alleen vandaag geldig.’",

    "Social proof": "Laten zien dat veel andere mensen het product gebruiken.\nVoorbeeld: ‘Iedereen op TikTok gebruikt dit product.’",

    "Autoriteit": "Zichzelf presenteren als deskundige, terwijl ze dat niet altijd zijn.\nVoorbeeld: Een influencer die voedingssupplementen aanbeveelt.",

    "Sympathie": "Inspelen op de persoonlijke band met volgers.\nVoorbeeld: ‘Omdat jullie zoveel voor mij betekenen, heb ik een kortingscode geregeld.’",

    "Storytelling": "Een persoonlijk verhaal vertellen om een product te verkopen.\nVoorbeeld: ‘Sinds ik deze crème gebruik, is mijn huid zoveel beter geworden.’",

    "FOMO": "Inspelen op de angst om iets te missen.\nVoorbeeld: ‘Deze trend wil je echt niet missen!’",

    "Herhaling": "Een product regelmatig laten terugkomen in content.\nVoorbeeld: Iedere ochtend hetzelfde product gebruiken in een video.",

    "Wederkerigheid": "Volgers het gevoel geven dat ze iets terug moeten doen.\nVoorbeeld: Gratis tips geven en vervolgens een betaalde cursus aanbieden.",

    "Native advertising": "Reclame verwerken in gewone content, waardoor het minder op reclame lijkt.\nVoorbeeld: Een gesponsord product verwerken in een ‘Get Ready With Me’-video."
};

const board = document.querySelector("#board");
const qr = document.querySelector("#qr");
const glossary = document.querySelector("#glossary");

let card = JSON.parse(localStorage.getItem("card")) || [];
let checked = JSON.parse(localStorage.getItem("checked")) || [];

function save() {
    localStorage.setItem("card", JSON.stringify(card));
    localStorage.setItem("checked", JSON.stringify(checked));
}

function render() {
    board.innerHTML = card.map((word, i) =>
        `<button aria-pressed="${checked[i]}" onclick="toggle(${i})">${word}</button>`
    ).join("");
}

function toggle(i) {
    checked[i] = !checked[i];
    save();
    render();
    checkBingo();
}

function newCard() {
    card = [...words].sort(() => Math.random() - 0.5).slice(0, 9);
    checked = Array(9).fill(false);
    save();
    render();
}

function openQR() {
    qr.showModal();
    if (!document.querySelector("#qrcode canvas")) {
        new QRCode(document.querySelector("#qrcode"), {
            text: location.href,
            width: 340,
            height: 340
        });
    }
}

function openGlossary() {
    document.querySelector("#definitions").innerHTML = words.map(word =>
        `<p><strong>${word}</strong><br>${explanations[word] || ""}</p>`
    ).join("");
    glossary.showModal();
}

if (card.length !== 9 || card.some(word => !words.includes(word))) {
    newCard();
} else {
    render();
}

function checkBingo() {
    const lines = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8],
        [0,4,8], [2,4,6]
    ];

    if (lines.some(line => line.every(i => checked[i]))) {
        alert("BINGO!");
    }
}

function printCards() {
    const amount = Number(prompt("Hoeveel kaarten wil je printen?"));

    if (!Number.isInteger(amount) || amount < 1) return;

    const originalHTML = board.innerHTML;
    const originalClass = board.className;

    board.innerHTML = Array.from({ length: amount }, () => {
        const cardWords = [...words]
            .sort(() => Math.random() - 0.5)
            .slice(0, 9);

        return `
            <div class="print-page">
                <div class="print-board">
                    ${cardWords.map(word => `<div>${word}</div>`).join("")}
                </div>
            </div>
        `;
    }).join("");

    board.classList.add("printing");

    window.print();

    board.innerHTML = originalHTML;
    board.className = originalClass;
}