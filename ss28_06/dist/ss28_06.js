// type taskType=(a:void)=>void
// function display(tasks1:taskType,tasks2:taskType,tasks3:taskType):void{
//     tasks1(
//       tasks2(
//         tasks3()
//       )
//     )
function display(task1, task2, task3) {
    task1(() => {
        task2(() => {
            task3(() => { });
        });
    });
}
function task1(next) {
    setTimeout(() => {
        console.log("task 1");
        next();
    }, 1000);
}
function task2(next) {
    setTimeout(() => {
        console.log("task 2");
        next();
    }, 1500);
}
function task3(next) {
    setTimeout(() => {
        console.log("task 3");
        next();
    }, 2000);
}
display(task1, task2, task3);

//# sourceMappingURL=ss28_06.js.map