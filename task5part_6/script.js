
function generateArray() {
    // Random array of 5-10 numbers between 1 and 100
    let arr = Array.from({length: Math.floor(Math.random() * 6) + 5}, () => Math.floor(Math.random() * 100) + 1);
    
    let first = arr[0];
    let last = arr[arr.length - 1];

    document.getElementById("arrayOutput").innerHTML = `<b>Array:</b> [${arr.join(", ")}]`;
    document.getElementById("result").innerHTML = `<b>First:</b> ${first} <br> <b>Last:</b> ${last}`;
}
