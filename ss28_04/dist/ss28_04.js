let j = 1000;
function displayNumbers(i, dislay) {
    let k = 1;
    console.log("Start displayNumbers");
    setInterval(() => {
        dislay(k);
        k++;
    }, i);
}
function dislay(a) {
    console.log(a);
}
displayNumbers(1000, dislay);

//# sourceMappingURL=ss28_04.js.map