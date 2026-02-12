function multiplicationTable(num: number, upto: number = 10): void {
    for (let i = 1; i <= upto; i++) {
        console.log(`${num} x ${i} = ${num * i}`);
    }
}
multiplicationTable(5);
