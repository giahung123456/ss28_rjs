type fsType=(a:number,b:number,c:number[])=>void
const numbers: number[] = [1, 2, 3, 4, 5, 6];
function myForEach(numbers:number[], dislay:fsType) {

 
    numbers.forEach((el:number, index:number) => {
       setTimeout(() => {
            dislay(index, el,numbers);
        }, index * 1000);
    });
    

}
function dislay(a:number,b:number,numbers:number[]){
    console.log(`${a}:${b},${numbers}`);
    
}
myForEach(numbers,dislay)