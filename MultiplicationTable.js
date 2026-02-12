function multiplicationTable(num, upto) {
    if (upto === void 0) { upto = 10; }
    for (var i = 1; i <= upto; i++) {
        console.log("".concat(num, " x ").concat(i, " = ").concat(num * i));
    }
}
multiplicationTable(5);
