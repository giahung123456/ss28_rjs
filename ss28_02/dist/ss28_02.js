function delayedCallback(delayTime, a) {
    setTimeout(() => {
        delayTime(a);
    }, a);
}
function delayTime(a) {
    console.log(a);
}
delayedCallback(delayTime, 1000);
// export {};
//# sourceMappingURL=ss28_02.js.map