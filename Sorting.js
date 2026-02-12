function sortArrayAsc(arr) {
    var sorted = arr.slice(); // make a copy
    for (var i = 0; i < sorted.length; i++) {
        for (var j = i + 1; j < sorted.length; j++) {
            if (sorted[i] > sorted[j]) {
                // swap
                var temp = sorted[i];
                sorted[i] = sorted[j];
                sorted[j] = temp;
            }
        }
    }
    return sorted;
}
function sortArrayDesc(arr) {
    var sorted = arr.slice(); // make a copy
    for (var i = 0; i < sorted.length; i++) {
        for (var j = i + 1; j < sorted.length; j++) {
            if (sorted[i] < sorted[j]) {
                // swap
                var temp = sorted[i];
                sorted[i] = sorted[j];
                sorted[j] = temp;
            }
        }
    }
    return sorted;
}
var numArray1 = [5, 3, 1, 4, 2];
console.log("Ascending:", sortArrayAsc(numArray1)); // [1, 2, 3, 4, 5]
console.log("Descending:", sortArrayDesc(numArray1)); // [5, 4, 3, 2, 1]
