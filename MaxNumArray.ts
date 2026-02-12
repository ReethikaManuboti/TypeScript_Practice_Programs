const numArray = [1, 2, 3, 4, 5];

function maxArray(arr: number[]): number {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

console.log("Maximum:", maxArray(numArray)); // 5
