function countVowels(str: string): number {
    const vowels = "aeiouAEIOU";
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (vowels.indexOf(str[i]) !== -1) { 
            count++;
        }
    }
    return count;
}

console.log(countVowels("Hello World")); 

