type taskType = (a: () => void) => void;

function display(task1: taskType, task2: taskType, task3: taskType): void {
    task1(() => {
        task2(() => {
            task3(() => {});
        });
    });
}

function task1(next: () => void): void {
    setTimeout(() => {
        console.log("task 1");
        next();
    }, 1000);
}

function task2(next: () => void): void {
    setTimeout(() => {
        console.log("task 2");
        next();
    }, 1500);
}

function task3(next: () => void): void {
    setTimeout(() => {
        console.log("task 3");
        next();
    }, 2000);
}

display(task1, task2, task3);


