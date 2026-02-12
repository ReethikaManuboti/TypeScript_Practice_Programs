function cToF(c: number): number {
    return (c * 9/5) + 32;
}
function fToC(f: number): number {
    return (f - 32) * 5/9;
}
console.log(cToF(0)); 
console.log(fToC(32)); 
