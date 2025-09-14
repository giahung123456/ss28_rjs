let arr = [1, 2, 3, 4, 5];
function processArray(arr, arrCb) {
    for (let i = 0; i < arr.length; i++) {
        console.log(`c`);
        setTimeout(() => {
            arrCb(arr[i]);
        }, i * 1000);
    }
}
function printArr(a) {
    console.log(a);
}
console.log('a');
processArray(arr, printArr);
console.log('b');

//# sourceMappingURL=ss28_03.js.map