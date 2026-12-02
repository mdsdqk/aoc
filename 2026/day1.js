import { readFile } from 'node:fs/promises';

async function readInput() {
    try {
        const data = await readFile('./inputs/day1.txt', 'utf-8');
        
        return data;
    }
    catch(e) {
        console.error("Error reading file", e);
    } 
}

// readInput();

async function countFrequencies(numbers) {
    const freqMap = new Map();

    numbers.split(/\r?\n/).forEach(n => {
        if(freqMap.get(n)) {
            freqMap.set(n, freqMap.get(n) + 1);
        }

        else {
            freqMap.set(n, 1);
        }
    });

    return freqMap;
}

function topN(map, count){
    return [...map].sort((a, b) => b[1] - a[1]).slice(0, count);
}

function bottomK(map, count) {
    return [...map].sort((a, b) => a[1] - b[1]).slice(0, count);
}

const freqs = await countFrequencies(await readInput());
const top3 = topN(freqs, 3);
const bottom3 = bottomK(freqs, 3);

const topRes = top3.reduce((p, c) => {
    return (p[0] ?? p) * c[0];
});

const bottomRes = bottom3.reduce((p, c) => {
    return (p[0] ?? p) * c[0];
});

console.log(topRes, bottomRes);
