const faktaIndonesia = [
    "Kucing tidur selama 12–16 jam setiap hari.",
    "Laut Mati adalah salah satu tempat dengan kadar garam tertinggi di dunia.",
    "Burung unta memiliki mata yang lebih besar daripada otaknya.",
    "Madu adalah satu-satunya makanan yang tidak pernah basi.",
    "Gajah tidak bisa melompat.",
    "Pisang adalah buah beri, sedangkan stroberi bukan.",
    "Koala tidur hingga 20 jam sehari.",
    "Air panas bisa membeku lebih cepat daripada air dingin (Efek Mpemba).",
    "Otak manusia terdiri dari sekitar 75% air.",
    "Ostrich dapat berlari lebih cepat daripada kuda."
];

function fetchRandomFact() {
    const factBox = document.getElementById("random-fact");

    
    const randomIndex = Math.floor(Math.random() * faktaIndonesia.length);

    
    factBox.innerText = faktaIndonesia[randomIndex];
}
