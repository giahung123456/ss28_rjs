const numbers = [1, 2, 2, 3, 4, 5, 6];
function myFilter(numbers, value, dislay) {
    let result = numbers.filter((el) => el === value);
    dislay(result);
}
function dislay(result) {
    console.log(result);
}
myFilter(numbers, 10, dislay);

//# sourceMappingURL=ss28_08.js.map