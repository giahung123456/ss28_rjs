const numbers = [1, 2, 3, 4, 5, 6];
function myForEach(numbers, dislay) {
    numbers.forEach((el, index) => {
        setTimeout(() => {
            dislay(index, el, numbers);
        }, index * 1000);
    });
}
function dislay(a, b, numbers) {
    console.log(`${a}:${b},${numbers}`);
}
myForEach(numbers, dislay);

//# sourceMappingURL=ss28_07.js.map