
// WOORDEN EN UITLEG //
const words = [
    "Herkenning",
    "Gevoel van vriendschap",
    "Eerlijkheid",
    "Expert",
    "Uitstraling",
    "Groepsdruk",
    "Autoriteit",
    "Inspelen op gevoel",
    "Herhaling",
    "Wij-zij denken",
    "Persoonlijk voorbeeld",
    "Tijdsdruk",
    "Pakkende opening",
    "Clickbait",
    "Snelle beelden",
    "Storytelling",
    "Spanning opbouwen",
    "Direct aanspreken",
    "Cliffhanger",
    "Opvallende geluiden"
];

const explanations = {
    "Herkenning": "De influencer laat zien dat hij dezelfde interesses, ervaringen of problemen heeft als zijn volgers.\nVoorbeeld: 'Ik had vroeger ook moeite met school, net als jullie.'",

    "Gevoel van vriendschap": "De influencer deelt veel persoonlijke informatie waardoor volgers het gevoel krijgen dat ze hem persoonlijk kennen.\nVoorbeeld: Dagelijkse vlogs over school, werk, vrienden en relaties.",

    "Eerlijkheid": "De influencer komt eerlijk en oprecht over, waardoor volgers hem sneller vertrouwen.\nVoorbeeld: 'Ik gebruik dit product zelf al maanden.'",

    "Expert": "De influencer presenteert zichzelf als iemand met veel kennis over een bepaald onderwerp.\nVoorbeeld: 'Ik geef al vijf jaar fitnessadvies.'",

    "Uitstraling": "De influencer gebruikt zijn uiterlijk, succes of populariteit om geloofwaardig over te komen.\nVoorbeeld: Een influencer geeft financieel advies terwijl hij luxe auto's en vakanties laat zien.",

    "Groepsdruk": "Mensen vinden iets sneller betrouwbaar als veel anderen het ook gebruiken of geloven.\nVoorbeeld: 'Meer dan één miljoen mensen volgen deze methode.'",

    "Autoriteit": "De influencer gebruikt experts, onderzoeken of diploma's om zijn verhaal sterker te maken.\nVoorbeeld: 'Onderzoekers hebben bewezen dat dit werkt.'",

    "Inspelen op gevoel": "De influencer speelt in op gevoelens zoals angst, blijdschap of boosheid om mensen te overtuigen.\nVoorbeeld: 'Als je dit niet weet, loop je een groot risico.'",

    "Herhaling": "Dezelfde boodschap wordt vaak herhaald zodat mensen deze gaan onthouden en geloven.\nVoorbeeld: In elke video wordt hetzelfde product aanbevolen.",

    "Wij-zij denken": "De influencer creëert een tegenstelling tussen zijn groep en anderen.\nVoorbeeld: 'Wij weten hoe het echt zit, de media niet.'",

    "Persoonlijk voorbeeld": "Een persoonlijke ervaring wordt gebruikt als bewijs voor een grotere conclusie.\nVoorbeeld: 'Dit werkte voor mij, dus het werkt voor iedereen.'",

    "Tijdsdruk": "Er wordt tijdsdruk gecreëerd zodat mensen snel een beslissing nemen.\nVoorbeeld: 'Alleen vandaag beschikbaar, mis het niet!'",

    "Pakkende opening": "Direct aan het begin de aandacht trekken.\nVoorbeeld: 'Dit moet je echt weten!'",

    "Clickbait": "Een opvallende of overdreven titel of afbeelding gebruiken.\nVoorbeeld: 'Je gelooft nooit wat er daarna gebeurde!'",

    "Snelle beelden": "Veel verschillende beelden achter elkaar laten zien, zodat de video niet saai wordt.\nVoorbeeld: Elke twee seconden een ander beeld.",

    "Storytelling": "Een verhaal vertellen waarvan mensen de afloop willen weten.\nVoorbeeld: Een influencer vertelt over een ongemakkelijke date.",

    "Spanning opbouwen": "De belangrijkste informatie pas later vertellen.\nVoorbeeld: 'Wacht maar tot je het resultaat ziet.'",

    "Direct aanspreken": "De kijker het gevoel geven dat de video speciaal voor hem of haar is.\nVoorbeeld: 'Als jij dit ook doet, moet je even luisteren.'",

    "Cliffhanger": "Een verhaal niet afmaken, zodat mensen ook de volgende video bekijken.\nVoorbeeld: 'Volg mij voor deel 2.'",

    "Opvallende geluiden": "Muziek en geluidseffecten gebruiken om de aandacht vast te houden.\nVoorbeeld: Een populair TikTok-geluid gebruiken."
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