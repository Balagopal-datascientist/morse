const morseCode = {
    'A': '.-',    'B': '-...',  'C': '-.-.', 'D': '-..',
    'E': '.',     'F': '..-.',  'G': '--.',  'H': '....',
    'I': '..',    'J': '.---',  'K': '-.-',  'L': '.-..',
    'M': '--',    'N': '-.',    'O': '---',  'P': '.--.',
    'Q': '--.-',  'R': '.-.',   'S': '...',  'T': '-',
    'U': '..-',   'V': '...-',  'W': '.--',  'X': '-..-',
    'Y': '-.--',  'Z': '--..',
    '0': '-----', '1': '.----', '2': '..---','3': '...--',
    '4': '....-', '5': '.....', '6': '-....','7': '--...',
    '8': '---..', '9': '----.',
    ' ': '/'
};

// Encode text to Morse
function encodeMorse() {
    const input = document.getElementById('textInput').value.toUpperCase();
    const output = input.split('').map(char => morseCode[char] || '').join(' ');
    document.getElementById('output').value = output;
}

// Decode Morse to text
function decodeMorse() {
    const input = document.getElementById('textInput').value.trim();
    const reversed = Object.fromEntries(Object.entries(morseCode).map(([k,v]) => [v,k]));
    const output = input.split(' ').map(code => reversed[code] || '').join('');
    document.getElementById('output').value = output;
}
