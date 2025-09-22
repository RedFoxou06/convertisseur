// Lettre et équivalent en code
const textToCode = {
    'A': '*6aX80', 'B': 'naBS#f', 'C': 'FL]MyW', 'D': '9]&A4à', 'E': '[NN0#G', 'F': 'ZKxt$Z',
    'G': 'ck5KgU', 'H': 'gdPgIO', 'I': '@é95Xh', 'J': '9hJ(qè', 'K': 'é$Tznè', 'L': 'Dèb0!A',
    'M': 'q6OG%W', 'N': '(&KxNé', 'O': 'jspnsm', 'P': ')0d#aS', 'Q': 'vlFXmF', 'R': 'MeSwk^',
    'S': '![GuEJ', 'T': 'yXZyKB@', 'U': '26bQWc', 'V': '7u]5ga', 'W': 'pc@v29', 'X': 'wMGSgY',
    'Y': 'PGzB6K', 'Z': '^lQ[7L', '1': 'q9è0So', '2': 'zquqD*', '3': 'ucYn@O',
    '4': 'kAJ$kv', '5': '1o#ybO', '6': '7uhUS)', '7': '3ùoHl3', '8': '&aZGga',
    '9': '[IMkSn', '0': 'qE9àmS', ' ': '/'
};

//code en texte
const codeToCode = Object.fromEntries(
    Object.entries(textToCode).map(([key, value]) => [value, key])
);

//texte en code
function convertToCode() {
    const input = document.getElementById('inputText').value.toUpperCase();
    const output = input.split('').map(char => textToCode[char] || '').join(' ');
    document.getElementById('output').textContent = output || "Aucun texte valide.";
}

//affiche le résultat
function convertToText() {
    const input = document.getElementById('inputText').value.trim();
    const output = input.split(' ').map(code => codeToCode[code] || '?').join('');
    document.getElementById('output').textContent = output || "Aucun code valide.";
}