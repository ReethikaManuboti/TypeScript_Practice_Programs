function sortArrayAsc(arr: number[]): number[] {
    const sorted = arr.slice(); // make a copy
    for (let i = 0; i < sorted.length; i++) {
        for (let j = i + 1; j < sorted.length; j++) {
            if (sorted[i] > sorted[j]) {
                // swap
                const temp = sorted[i];
                sorted[i] = sorted[j];
                sorted[j] = temp;
            }
        }
    }
    return sorted;
}

function sortArrayDesc(arr: number[]): number[] {
    const sorted = arr.slice(); // make a copy
    for (let i = 0; i < sorted.length; i++) {
        for (let j = i + 1; j < sorted.length; j++) {
            if (sorted[i] < sorted[j]) {
                // swap
                const temp = sorted[i];
                sorted[i] = sorted[j];
                sorted[j] = temp;
            }
        }
    }
    return sorted;
}

const numArray1 = [5, 3, 1, 4, 2];

console.log("Ascending:", sortArrayAsc(numArray1));   // [1, 2, 3, 4, 5]
console.log("Descending:", sortArrayDesc(numArray1)); // [5, 4, 3, 2, 1]

