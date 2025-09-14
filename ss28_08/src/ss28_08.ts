const numbers: number[] = [1, 2, 2, 3, 4, 5, 6];
type dplType=(a:number[])=>void
function myFilter(numbers:number[],value:number,dislay:dplType){
    let result=numbers.filter((el)=>el===value)
    dislay(result)
}
function dislay(result:number[]){
    console.log(result);
    
}
myFilter(numbers,10,dislay)
