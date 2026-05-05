const namaKamu = "Diki";
const namaPacar = "Shafa";

const pesan = `
Hai ${namaPacar} 😆💕

Ini ${namaKamu} loh...
yang kadang nyebelin, kadang ngeselin,
tapi tetep kamu sayang (kan? 😜)

Aku cuma mau bilang...
Terima kasih ya udah tahan sama aku 🤣❤️

Walaupun aku suka random,
tapi perasaanku ke kamu nggak pernah random 💖

Intinya...
Aku sayang banget sama kamu 🥺💕
jangan bosen ya sama aku 🐒❤️
`;

function tampilPesan() {
    document.getElementById("text").innerHTML = pesan;
}

// efek love jatuh
function buatLove() {
    const hearts = document.querySelector('.hearts');
    const love = document.createElement('span');

    love.innerHTML = "💖";
    love.style.left = Math.random() * window.innerWidth + "px";
    love.style.fontSize = (Math.random() * 20 + 10) + "px";
    
    hearts.appendChild(love);

    setTimeout(() => {
        love.remove();
    }, 5000);
}

setInterval(buatLove, 300);