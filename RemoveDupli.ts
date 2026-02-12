function removeDuplicates(arr: number[]): number[] {
    const result: number[] = [];
    let len = 0;

    for (let i = 0; i < arr.length; i++) {
        let found = false;
        for (let j = 0; j < len; j++) {
            if (arr[i] === result[j]) {
                found = true;
                break;
            }
        }
        if (!found) {
            result[len] = arr[i]; // assign directly instead of push
            len++;
        }
    }

    return result.slice(0, len); // return only the filled part
}

const numbersWithDuplicates = [1, 2, 2, 3, 4, 4, 5];
console.log("No Duplicates:", removeDuplicates(numbersWithDuplicates)); // [1, 2, 3, 4, 5]

