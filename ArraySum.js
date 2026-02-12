function sumArray(arr) {
    var sum = 0;
    for (var i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}
var numbers = [1, 2, 3, 4, 5];
console.log("Sum:", sumArray(numbers)); // 15
