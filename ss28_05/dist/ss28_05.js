function checkCondition(condition, callback) {
    setTimeout(() => {
        callback(condition);
    }, 1000);
}
function display(result) {
    console.log("Dieu kien tra ve:", result);
}
checkCondition(true, display);
checkCondition(false, display);
export {};
//# sourceMappingURL=ss28_05.js.map