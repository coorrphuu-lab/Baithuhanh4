let sum = 0;
let sochan = 0;
for (let i = 0; i < 6; i++) {
    sum += i;
    if (i % 2 === 0) {
        sochan = sochan + i;
    }
}
console.log(sum);
console.log(sochan);