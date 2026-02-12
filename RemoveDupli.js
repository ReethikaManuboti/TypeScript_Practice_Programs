function removeDuplicates(arr) {
    var result = [];
    var len = 0;
    for (var i = 0; i < arr.length; i++) {
        var found = false;
        for (var j = 0; j < len; j++) {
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
var numbersWithDuplicates = [1, 2, 2, 3, 4, 4, 5];
console.log("No Duplicates:", removeDuplicates(numbersWithDuplicates)); // [1, 2, 3, 4, 5]
